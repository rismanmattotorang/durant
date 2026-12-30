"""Records the narration for a book.

Usage: python narrate.py <kokoro.onnx> <folder of voice .bin files> <text.json> <out folder> [chapter ...]

text.json comes from text.mjs. The voice model is Kokoro-82M (Apache 2.0), run on this machine.
Needs: misaki, spacy with en_core_web_sm, espeak-ng, num2words, onnxruntime, soundfile, numpy.
"""
import json, re, sys
import numpy as np, onnxruntime as ort, soundfile as sf
from misaki import en, espeak
from num2words import num2words

RATE = 24000
# Names a dictionary gets wrong, written in the voice model's own phonetic letters.
SAY = {
    'Durant': 'dəɹˈænt', 'Durant’s': 'dəɹˈænts', 'Göbekli': 'ɡObˈɛkli', 'Tepe': 'tˈɛpˌA', 'Türkiye': 'tˈʊɹkijˌɛ',
    'Lagash': 'lˈAɡæʃ', 'Gudea': 'ɡudˈAə', 'Enheduanna': 'ɛnhˌɛduˈɑnə', 'Aton': 'ˈɑtᵊn', 'Nebuchadrezzar': 'nˌɛbjəkədɹˈɛzəɹ',
    'Nebuchadrezzar’s': 'nˌɛbjəkədɹˈɛzəɹz', 'Darius': 'dəɹˈIəs', 'Macaulay': 'məkˈɔli', 'Mohenjo-daro': 'mOhˌɛnʤOdˈɑɹO',
    'Ajanta': 'əʤˈʌntə', 'Kalinga': 'kəlˈɪŋɡə', 'Müller': 'mˈʌləɹ', 'Dhammapada': 'dˌʌməpˈʌdə', 'Brahmagupta': 'bɹˌɑməɡˈʊptə',
    'Hsün-tze': 'ʃˌundzˈʌ', 'Xunzi': 'ʃˌundzˈʌ', 'Lao-tze': 'lˌWdzˈʌ', 'Laozi': 'lˌWdzˈʌ', 'T’ang': 'tˈɑŋ', 'Zhuangzi': 'ʤwˌɑŋdzˈʌ',
    'Mengzi': 'mˌʌŋdzˈʌ', 'Mozi': 'mˌOdzˈʌ', 'Gutenberg': 'ɡˈutᵊnbˌɜɹɡ', 'Genji': 'ɡˈɛnʤi', 'Murasaki': 'mˌʊɹəsˈɑki',
    'Shotoku': 'ʃˈOtOkˌu', 'Shikibu': 'ʃˈikibˌu', 'Hokusai': 'hˈOksI', 'Kofun': 'kˈOfun', 'Novum': 'nˈOvəm', 'Cai': 'tsˈI', 'Lun': 'lˈun',
    'Haber': 'hˈɑbəɹ', 'al-Shatir': 'ˌælʃˈɑtɪɹ', 'Lemaître': 'ləmˈɛtɹə', 'Al-Khwarizmi': 'ˌælkwˈɑɹɪzmi', 'Jocelyn': 'ʤˈɑslɪn',
    'Einstein': 'ˈInstˌIn', 'Copernicus': 'kəpˈɜɹnɪkəs', 'Engels’': 'ˈɛŋɡᵊlz', 'Ur-Nammu': 'ˈʊɹ nˈɑmu', 'Ur': 'ˈʊɹ',
    # Book 2
    'Knossos': 'nˈɑsəs', 'Phaistos': 'fˈIstɑs', 'Mycenae': 'mIsˈini', 'Mycenaeans': 'mˌIsənˈiənz', 'Minoans': 'mənˈOənz', 'Thales': 'θˈAlˌiz', 'Ventris': 'vˈɛntɹɪs', 'Hisarlik': 'hˌɪsɑɹlˈɪk',
    'Schliemann': 'ʃlˈimɑn', 'Heinrich': 'hˈInɹɪk', 'Demodocus': 'dəmˈɑdəkəs', 'Sybaris': 'sˈɪbəɹɪs', 'Samos': 'sˈAmɑs', 'Croton': 'kɹˈOtᵊn', 'Miletus': 'mIlˈitəs', 'Heraclitus': 'hˌɛɹəklˈItəs',
    'Anaximander': 'ənˌæksəmˈændəɹ', 'Anaximenes': 'ˌænəksˈɪməniz', 'Theano': 'θiˈAnO', 'Exekias': 'ɛɡzˈikiəs', 'Artemisia': 'ˌɑɹtəmˈɪziə', 'Halicarnassus': 'hˌæləkɑɹnˈæsəs', 'Plataea': 'plətˈiə',
    'Mycale': 'mˈɪkəli', 'Laurium': 'lˈɔɹiəm', 'Leonidas': 'liˈɑnədəs', 'Cleisthenes': 'klˈIsθənˌiz', 'Peisistratus': 'pIsˈɪstɹətəs', 'Brasidas': 'bɹˈæsədəs', 'Tyrtaeus': 'tɜɹtˈiəs', 'Leuctra': 'lˈuktɹə',
    'Messenia': 'məsˈiniə', 'Taygetus': 'tAˈɪʤətəs', 'Aspasia': 'æspˈAʒə', 'Nicarete': 'nˌɪkəɹˈiti', 'Thratta': 'θɹˈætə', 'Pheidias': 'fˈɪdiəs', 'Ictinus': 'ɪktˈInəs', 'Zeuxis': 'zˈuksɪs', 'Zeuxis’': 'zˈuksɪs',
    'Polygnotus': 'pˌɑlɪɡnˈOtəs', 'Goriely': 'ɡˌɔɹiˈɛli', 'Alain': 'əlˈæn', 'Oresteia': 'ˌɔɹəstˈIə', 'Epidaurus': 'ˌɛpədˈɔɹəs', 'Leucippus': 'lusˈɪpəs', 'Protagoras': 'pɹOtˈæɡəɹəs', 'Hippocratic': 'hˌɪpəkɹˈætɪk',
    'Mytilene': 'mˌɪtəlˈini', 'Nicias': 'nˈɪʃiəs', 'Alcibiades': 'ˌælsəbˈIədˌiz', 'Macedon': 'mˈæsədˌɑn', 'Olympias': 'əlˈɪmpiəs', 'Hephaestion': 'həfˈɛstiən', 'Calanus': 'kˈælənəs', 'Gaugamela': 'ɡˌɔɡəmˈilə',
    'Granicus': 'ɡɹənˈIkəs', 'Gandhara': 'ɡəndˈɑɹə', 'Khanoum': 'xɑnˈum', 'Ai Khanoum': 'ˈI kɑnˈum', 'Vergina': 'vɛɹɡˈinə', 'Arrian': 'ˈæɹiən', 'Chinnock': 'ʧˈɪnək', 'Aristarchus': 'ˌæɹəstˈɑɹkəs', 'Hipparchus': 'hɪpˈɑɹkəs',
    'Syene': 'sIˈini', 'Antikythera': 'ˌæntikɪθˈɪɹə', 'Gelon': 'ʤˈilɑn', 'Callimachus': 'kəlˈɪməkəs', 'Citium': 'sˈɪʃiəm', 'Polybius': 'pəlˈɪbiəs', 'Talos': 'tˈAlɑs', 'Metrodorus': 'mˌɛtɹədˈɔɹəs', 'Chios': 'kˈIɑs',
    'Toledo': 'təlˈidO', 'Milman': 'mˈɪlmən', 'Jowett': 'ʤˈWət', 'Frederic': 'fɹˈɛdɹɪk', 'Superintelligence': 'sˌupəɹɪntˈɛləʤəns', 'superintelligence': 'sˌupəɹɪntˈɛləʤəns', 'Thera': 'θˈɪɹə', 'Melos': 'mˈilɑs',
    'hoplite': 'hˈɑplˌIt', 'ephors': 'ˈɛfɔɹz', 'metics': 'mˈɛtɪks', 'minae': 'mˈIni', 'Phemius': 'fˈimiəs', 'Pegasi': 'pˈɛɡəsˌI', 'Giordano': 'ʤɔɹdˈɑnO', 'Metis': 'mˈitɪs', 'Eleusis': 'ɪlˈusɪs', 'Kober': 'kˈObəɹ',
    'Gorgo': 'ɡˈɔɹɡO', 'Epictetus': 'ˌɛpɪktˈitəs', 'Stoics': 'stˈOɪks', 'automata': 'ɔtˈɑmətə', 'Automata': 'ɔtˈɑmətə', 'Aristocreon': 'ˌæɹɪstˈɑkɹiən',
    # Book 3
    'Cannae': 'kˈæni', 'Tages': 'tˈAʤiz', 'Tanaquil': 'tˈænəkwɪl', 'Africanus': 'ˌæfɹɪkˈAnəs', 'Agrippina': 'ˌæɡɹɪpˈInə', 'Alésia': 'əlˈiʒə', 'Alesia': 'əlˈiʒə', 'An-hsi': 'ˌɑnʃˈi', 'An-tun': 'ˌɑntˈun', 'Antinous': 'æntˈɪnOəs',
    'Antoninus': 'ˌæntənˈInəs', 'Apollodorus': 'əpˌɑlədˈɔɹəs', 'Appian': 'ˈæpiən', 'Appius': 'ˈæpiəs', 'Arius': 'ˈæɹiəs', 'Berenice': 'bˌɛɹənˈIsi', 'Brodribb': 'bɹˈɑdɹɪb', 'Caesarea': 'sˌɛzəɹˈiə',
    'Capri': 'kˈɑpɹi', 'Cato': 'kˈAtO', 'Catullus': 'kətˈʌləs', 'Cincinnatus': 'sˌɪnsənˈætəs', 'Conington': 'kˈɑnɪŋtən', 'Cumont': 'kumˈɑn', 'Decius': 'dˈiʃəs', 'Ellery': 'ˈɛləɹi', 'Epirus': 'ɪpˈIɹəs',
    'Eurysaces': 'jʊɹˈɪsəsˌiz', 'Friedrich': 'fɹˈidɹɪk', 'Frontinus': 'fɹɑntˈInəs', 'Gan': 'ɡˈɑn', 'Ying': 'jˈɪŋ', 'Gard': 'ɡˈɑɹ', 'Hou Hanshu': 'hˈO hˈɑnʃˌu', 'Maharbal': 'məhˈɑɹbᵊl', 'Maecenas': 'misˈinəs', 'Mithras': 'mˈɪθɹəs',
    'Muziris': 'muzˈɪɹɪs', 'Nag': 'nˈɑɡ', 'Hammadi': 'hɑmˈɑdi', 'Pattanam': 'pˈʌtənəm', 'Perpetua': 'pəɹpˈɛʧuə', 'Pilate': 'pˈIlət', 'Pontius': 'pˈɑnʧəs', 'Papinian': 'pəpˈɪniən', 'Plotinus': 'plOtˈInəs',
    'Scipio': 'sˈɪpiˌO', 'Severa': 'səvˈɪɹə', 'Severus': 'səvˈɪɹəs', 'Spartacus': 'spˈɑɹtəkəs', 'Suetonius': 'switˈOniəs', 'Tertullian': 'təɹtˈʌliən', 'Trajan': 'tɹˈAʤən', 'Zama': 'zˈAmə', 'Lucian': 'lˈuʃən', 'Samosata': 'səmˈɑsətə',
    'Marius': 'mˈæɹiəs', 'Octavian': 'ɑktˈAviən', 'Ulpian': 'ˈʌlpiən', 'Palmyra': 'pælmˈIɹə', 'Stoicism': 'stˈOɪsˌɪzəm', 'Shuckburgh': 'ʃˈʌkbɹə', 'Nerva': 'nˈɜɹvə', 'Kerala': 'kˈɛɹələ',
    # Book 4
    'Aachen': 'ˈɑkən', 'Abbasid': 'əbˈæsɪd', 'Abelard': 'ˈæbəlˌɑɹd', 'Abul-Abbas': 'ˌɑbul ɑbˈɑs', 'Acre': 'ˈɑkəɹ', 'Aisha': 'ɑˈiʃə', 'Al-Biruni': 'ˌælbɪɹˈuni', 'Al-Razi': 'ˌælɹˈɑzi', 'Al-Zahrawi': 'ˌælzɑɹˈɑwi', 'Alamut': 'ˈæləmˌut', 'Alexiad': 'əlˈɛksiˌæd',
    'Alighieri': 'ˌɑliɡˈjɛɹi', 'Althing': 'ˈɑlθɪŋ', 'Anthemius': 'ænθˈimiəs', 'Anushirvan': 'ˌɑnuʃˌɪɹvˈɑn', 'Aquinas': 'əkwˈInəs', 'Asturlabi': 'ˌæstəɹlˈɑbi', 'al-Asturlabi': 'ˌælˌæstəɹlˈɑbi', 'Balkh': 'bˈɑlk', 'Beauvais': 'bOvˈA', 'Bedale': 'bˈidᵊl', 'Bilal': 'bɪlˈɑl', 'Bingen': 'bˈɪŋən', 'Béziers': 'bˌAziˈA',
    'Borzuya': 'bɔɹzˈujə', 'Béatrice': 'bˌAɑtɹˈis', 'Planisolles': 'plˌɑnisˈɔl', 'Callinicus': 'kəlˈɪnɪkəs', 'Canossa': 'kənˈɑsə', 'Cathars': 'kˈæθˌɑɹz', 'Chartres': 'ʃˈɑɹtɹə', 'Chevaliers': 'ʃəvˈælijˌA', 'Krak': 'kɹˈɑk', 'Chrétien': 'kɹˌAtiˈæn', 'Clairvaux': 'klɛɹvˈO', 'Clermont': 'klɛɹmˈɔn', 'Cîteaux': 'sitˈO',
    'Columba': 'kəlˈʌmbə', 'Columbanus': 'kˌɑləmbˈAnəs', 'Comnena': 'kɑmnˈinə', 'Ctesiphon': 'tˈɛsəfˌɑn', 'Cyrillic': 'səɹˈɪlɪk', 'Dhuoda': 'duˈOdə', 'Domesday': 'dˈumzdˌA', 'Einhard': 'ˈInhˌɑɹt', 'Fadlan': 'fɑdlˈɑn', 'Firdausi': 'fɜɹdˈWsi', 'FitzGerald': 'fˌɪtsʤˈɛɹəld', 'FitzStephen': 'fˌɪtstˈivən', 
    'Gallichan': 'ɡˈælɪkən', 'Gervase': 'ʤˈɜɹvəs', 'Giotto': 'ʤˈɑtO', 'Glagolitic': 'ɡlˌæɡəlˈɪtɪk', 'Greccio': 'ɡɹˈɛʧO', 'Grosseteste': 'ɡɹˈOstɛst', 'Gudrid': 'ɡˈudɹɪd', 'Gundeshapur': 'ɡˌundəʃəpˈʊɹ', 'Hagia Sophia': 'hˈɑjə sOfˈiə', 'Halevi': 'hɑlˈAvi', 'Harun': 'hɑɹˈun', 'Hasdai': 'hˈæzdI', 'Hazm': 'hˈɑzᵊm', 'Heloise': 'ˈɛlOˌiz',
    'Honnecourt': 'ˌɔnkˈʊɹ', 'Villard': 'vilˈɑɹ', 'Hulagu': 'hˈuləɡˌu', 'Hunayn': 'hunˈIn', 'Husayn': 'husˈAn', 'Hávamál': 'hˈWvəmˌWl', 'Ishaq': 'ɪshˈɑk', 'Isidore': 'ˈɪzədˌɔɹ', 'Jarrow': 'ʤˈæɹO', 'Jerash': 'ʤˈɛɹɑʃ', 'Kassia': 'kˈæsiə', 'Kells': 'kˈɛlz', 'Khadija': 'kɑdˈiʤə', 'Khayyam': 'kIjˈɑm', 'Khayzuran': 'kˌIzʊɹˈɑn', 'Khosrow': 'kɑsɹˈO',
    'Konya': 'kˈOnjə', 'Ladurie': 'lˌɑdʊɹˈi', 'Laon': 'lˈɑn', 'Le Roy': 'lə ɹwˈɑ', 'Lethaby': 'lˈɛθəbi', 'Licoricia': 'lˌɪkəɹˈɪʃə', 'Lübeck': 'lˈubɛk', 'Lyon': 'liˈOn', 'Magdeburg': 'mˈæɡdəbˌɜɹɡ', 'Mani': 'mˈɑni', 'Maragha': 'mˌɑɹəɡˈɑ', 'Mechthild': 'mˈɛktɪld', 'MiDRASH': 'mˈɪdɹɑʃ', 'Munqidh': 'mˈunkɪð', 'Mutazila': 'mutˈɑzɪlə',
    'Nizam al-Mulk': 'nɪzˈɑm ælmˈʊlk', 'Notre-Dame': 'nˌOtɹə dˈɑm', 'Parzival': 'pˈɑɹtsɪfˌɑl', 'Placidia': 'pləsˈɪdiə', 'Pérotin': 'pˌAɹOtˈæn', 'Procopius': 'pɹəkˈOpiəs', 'Quran': 'kəɹˈɑn', 'Rabia': 'ɹɑbˈiə', 'Rashi': 'ɹˈɑʃi', 'Roncesvalles': 'ɹˈɑnsəvˌælz', 'Rus': 'ɹˈus', 'Rushd': 'ɹˈʊʃt', 'Saladin': 'sˈælədˌɪn', 'Samarkand': 'sˈæməɹkˌænd',
    'Sasanian': 'səsˈAniən', 'Shahrazad': 'ʃəhˈɛɹəzˌɑd', 'Shajar': 'ʃˈæʤəɹ', 'Sina': 'sˈinə', 'Slav': 'slˈɑv', 'Suger': 'suʒˈA', 'Thessalonica': 'θˌɛsələnˈIkə', 'Tralles': 'tɹˈæliz', 'Tristan': 'tɹˈɪstən', 'Trota': 'tɹˈOtə', 'Troyes': 'tɹwˈɑ', 'Umar': 'ˈumɑɹ', 'Usamah': 'usˈɑmə', 'Verdun': 'vɛɹdˈʌn', 'Volga': 'vˈɑlɡə',
    'Wuhsha': 'wˈuʃə', 'Yersinia pestis': 'jɜɹsˈɪniə pˈɛstɪs', 'Zanj': 'zˈænʤ', 'Zohar': 'zˈOhɑɹ', 'al-Din': 'ældˈin', 'al-Durr': 'ældˈʊɹ', 'al-Farisi': 'ˌælfɑɹɪsˈi', 'al-Ghazali': 'ˌælɡəzˈɑli', 'Al-Ghazali': 'ˌælɡəzˈɑli', 'al-Hakam': 'ælhˈɑkəm', 'al-Haytham': 'ælhˈIθəm', 'al-Kamil': 'ælkˈɑmɪl', 'al-Khwarizmi': 'ˌælkwˈɑɹɪzmi',
    'al-Mamun': 'ˌælməmˈun', 'al-Mansur': 'ˌælmænsˈʊɹ', 'al-Rahman': 'ˌælɹəmˈɑn', 'al-Rashid': 'ˌælɹəʃˈid', 'al-jabr': 'ælʤˈɑbəɹ', 'sakk': 'sˈɑk', 'viriditas': 'vəɹˈɪdɪtˌɑs', 'beguines': 'bəɡˈinz', 'Isfahan': 'ˌɪsfəhˈɑn', 'Hildegard': 'hˈɪldəɡˌɑɹd', 'Seljuk': 'sˈɛlʤuk', 'troubadour': 'tɹˈubədˌɔɹ', 'Talas': 'təlˈɑs',
    'Kamal': 'kəmˈɑl', 'Francesca': 'fɹænʧˈɛskə', 'Rimini': 'ɹˈɪmɪni', 'Bakr': 'bˈɑkəɹ', 'Kamil': 'kˈɑmɪl', 'Algoritmi': 'ˌælɡəɹˈɪtmi', 'Avars': 'ˈævˌɑɹz', 'Galla': 'ɡˈælə', 'Nonantola': 'nOnˈɑntələ', 'Anna Comnena': 'ˈænə kɑmnˈinə', 'Bray': 'bɹˈA', 'metre-long': 'mˈiɾəɹ lˈɔŋ', 'tenth-century': 'tˈɛnθ sˈɛnʧəɹi',
    # Book 5
    'Agnolo': 'ˈɑnjəlˌO', 'Agostino': 'ˌɑɡOstˈinO', 'Alberti': 'ælbˈɛɹɾi', 'Aldus': 'ˈɔldəs', 'Alfonso': 'ælfˈɑnsO', 'Ambrogio': 'ɑmbɹˈOʤO', 'Andrea': 'ɑndɹˈAə', 'Angelico': 'ænʤˈɛlɪkˌO', 'Anguissola': 'ˌɑŋɡwisˈOlə',
    'Aretino': 'ˌɑɹətˈinO', 'Ariosto': 'ˌɑɹiˈɔstO', 'Arquà': 'ɑɹkwˈɑ', 'Astolfo': 'æstˈɑlfO', 'Avignon': 'ˈævinjˌɔn', 'Baglioni': 'bɑljˈOni', 'Bauch': 'bˈWk', 'Beccaria': 'bˌɛkəɹˈiə', 'Bembo': 'bˈɛmbO',
    'Benvenuto': 'bˌɛnvənˈutO', 'Bessarion': 'bəsˈɛɹiən', 'Bianca': 'biˈɑŋkə', 'Boccaccio': 'bOkˈɑʧiˌO', 'Bracciolini': 'bɹˌɑʧOlˈini', 'Bramante': 'bɹəmˈɑntA', 'Buti': 'bˈuti', 'Büntgen': 'bˈuntɡən', 'Cambrai': 'kɑmbɹˈA',
    'Cardano': 'kɑɹdˈɑnO', 'Castel': 'kɑstˈɛl', 'Castiglione': 'kˌɑstɪljˈOnA', 'Caterina': 'kˌɑtəɹˈinə', 'Cattanei': 'kˌɑtənˈAi', 'Cavalieri': 'kˌɑvəljˈɛɹi', 'Cellini': 'ʧəlˈini', 'Cereta': 'ʧəɹˈAtə', 'Cesare': 'ʧˈAzəɹˌA',
    'Chigi': 'kˈiʤi', 'Chioggia': 'kiˈɔʤə', 'Christie’s': 'kɹˈɪstiz', 'Cimabue': 'ʧˌiməbˈuA', 'Ciompi': 'ʧˈɔmpi', 'Clumsy': 'klˈʌmzi', 'Colonna': 'kəlˈOnə', 'Commynes': 'kəmˈin', 'Contessina': 'kˌɑntɛsˈinə', 'Cosimo': 'kˈOzimˌO',
    'Croce': 'kɹˈOʧA', 'Alagno': 'əlˈɑnjO', 'd’Alagno': 'dəlˈɑnjO', 'd’Este': 'dˈɛstA', 'Este': 'ˈɛstA', 'Domenico': 'dOmˈAnikˌO', 'Donatello': 'dˌɑnətˈɛlO', 'Duccio': 'dˈuʧO', 'Eleonora': 'ˌɛliənˈɔɹə',
    'Elisabetta': 'ɪlˌizəbˈɛtə', 'Fedele': 'fAdˈAlA', 'Federico': 'fˌAdəɹˈikO', 'Felice': 'fəlˈiʧA', 'Feltre': 'fˈɛltɹA', 'Ficino': 'fiʧˈinO', 'Fiesole': 'fiˈAzOlˌA', 'Filelfo': 'filˈɛlfO', 'Filippo': 'filˈipO',
    'Filippino': 'fˌilipˈinO', 'Fiori': 'fiˈɔɹi', 'Fra': 'fɹˈɑ', 'Fracastoro': 'fɹˌɑkəstˈɔɹO', 'Galateo': 'ɡˌɑlətˈAO', 'Galeazzo': 'ɡˌɑliˈɑtsO', 'Gaspara': 'ɡˈɑspəɹə', 'Gherardo': 'ɡAɹˈɑɹdO', 'Ghiberti': 'ɡibˈɛɹti',
    'Gian': 'ʤˈɑn', 'Giorgio': 'ʤˈɔɹʤO', 'Giorgione': 'ʤɔɹʤˈOnA', 'Giovanni': 'ʤOvˈɑni', 'Girolamo': 'ʤiɹˈOləmˌO', 'Giuliano': 'ʤuljˈɑnO', 'Gonzaga': 'ɡɑnzˈɑɡə', 'Griselda': 'ɡɹɪzˈɛldə', 'Guicciardini': 'ɡwˌiʧɑɹdˈini',
    'Hus': 'hˈʊs', 'Imperia': 'ɪmpˈɛɹiə', 'Joachim': 'ʤˈOəkˌɪm', 'Josquin': 'ʒɑskˈæn', 'des Prez': 'dA pɹˈA', 'Lando': 'lˈɑndO', 'Lazise': 'lɑdzˈizA', 'Leon Battista': 'lAˈOn bɑtˈistə', 'Leonardo': 'lˌAənˈɑɹdO', 'Lippi': 'lˈipi',
    'Lorenzetti': 'lˌɔɹəntsˈɛti', 'Lorenzo': 'ləɹˈɛnzO', 'Lucrezia': 'lukɹˈɛtsiə', 'Ludovico': 'lˌudəvˈikO', 'Maggiore': 'məʤˈɔɹA', 'Magnifico': 'mɑnjˈifikˌO', 'Mantegna': 'mɑntˈAnjə', 'Mantua': 'mˈænʧuə', 'Manutius': 'mənˈuʃəs',
    'Marietta': 'mˌɑɹiˈɛtə', 'Marsilio': 'mɑɹsˈiljO', 'Masaccio': 'məzˈɑʧO', 'Medici': 'mˈɛdɪʧi', 'Melzi': 'mˈɛltsi', 'Michele': 'mikˈAlA', 'Mirandola': 'miɹˈɑndələ', 'Mondino': 'mOndˈinO', 'Mont': 'mˈɔn', 'Ventoux': 'vɑntˈu',
    'Montorio': 'mOntˈɔɹiO', 'Niccolò': 'nˌikOlˈO', 'Opdycke': 'ˈɑpdIk', 'Orvieto': 'ˌɔɹviˈAtO', 'Ottaviano': 'ˌOtəvjˈɑnO', 'Pacioli': 'pɑʧˈOli', 'Pazzi': 'pˈɑtsi', 'Perseus': 'pˈɜɹsiəs', 'Perugia': 'pəɹˈuʤə',
    'Perugino': 'pˌɛɹuʤˈinO', 'Petrarca': 'pAtɹˈɑɹkə', 'Petrarch': 'pˈɛtɹɑɹk', 'Petrucci': 'pAtɹˈuʧi', 'Piero': 'pjˈɛɹO', 'Pietà': 'pjAtˈɑ', 'Pietro': 'pjˈAtɹO', 'Poggio': 'pˈɔʤO', 'Poliziano': 'pOlˌitsiˈɑnO',
    'Pomponazzi': 'pˌOmpOnˈɑtsi', 'Pontano': 'pOntˈɑnO', 'Ragusa': 'ɹəɡˈuzə', 'Raphael': 'ɹˈɑfiˌɛl', 'Rienzo': 'ɹiˈɛnzO', 'Robbia': 'ɹˈObiə', 'Robusti': 'ɹObˈusti', 'Rovere': 'ɹˈOvəɹˌA', 'Rilke': 'ɹˈɪlkə',
    'Sansepolcro': 'sˌɑnsəpˈOlkɹO', 'Sepolcro': 'səpˈOlkɹO', 'Santo': 'sˈɑntO', 'Sant’Angelo': 'sɑntˈɑnʤəlˌO', 'Savonarola': 'sˌævənəɹˈOlə', 'Scrovegni': 'skɹOvˈAnji', 'Senigallia': 'sˌAniɡˈɑljə', 'Sforza': 'sfˈɔɹtsə',
    'Signorelli': 'sˌinjəɹˈɛli', 'Simone': 'simˈOnA', 'Simonetta': 'sˌimənˈɛtə', 'Sistine': 'sˈɪstin', 'Soderini': 'sˌOdəɹˈini', 'Sofonisba': 'sˌOfənˈizbə', 'Spirito': 'spˈiɹitˌO', 'Subiaco': 'sˌubiˈɑkO',
    'Tartaglia': 'tɑɹtˈɑljə', 'Tintoretto': 'tˌɪntəɹˈɛtO', 'Titian': 'tˈɪʃən', 'Tornabuoni': 'tˌɔɹnəbwˈOni', 'Tura': 'tˈuɹə', 'Uccello': 'uʧˈɛlO', 'Uffizi': 'ufˈitsi', 'Ulf': 'ˈʊlf', 'Valla': 'vˈɑlə', 'Vannozza': 'vənˈOtsə',
    'Vasari': 'vəzˈɑɹi', 'Veronese': 'vˌɛɹənˈAzA', 'Verrocchio': 'vəɹˈOkiO', 'Vesalius': 'vəsˈAliəs', 'Vettori': 'vAtˈɔɹi', 'Vida': 'vˈidə', 'Visconti': 'viskˈOnti', 'Vittoria': 'vitˈɔɹiə', 'Vittorino': 'vˌitəɹˈinO',
    'Urbino': 'uɹbˈinO', 'Agnolo di Tura': 'ˈɑnjəlˌO di tˈuɹə', 'rinascita': 'ɹinˈɑʃitə', 'sprezzatura': 'spɹˌɛtsətˈuɹə', 'Sprezzatura': 'spɹˌɛtsətˈuɹə', 'virtù': 'viɹtˈu', 'quaranta giorni': 'kwɑɹˈɑntə ʤˈɔɹni',
    'condottiere': 'kˌɑndətjˈɛɹA', 'catasto': 'kətˈɑstO', 'giornata': 'ʤɔɹnˈɑtə', 'uppon': 'əpˈɑn', 'yu': 'ðˌW', 'handkercheif': 'hˈæŋkəɹʧɪf', 'braynes': 'bɹˈAnz', 'pearles': 'pˈɜɹlz', 'K2-18b': 'kˈA tˈu ˌAtˈin bˈi',
    'Gattamelata': 'ɡˌɑtəməlˈɑtə', 'Marignano': 'mˌɑɹinjˈɑnO', 'Cassandra': 'kəsˈændɹə', 'ghetto': 'ɡˈɛtO', 'reflectography': 'ɹˌiflɛktˈɑɡɹəfi', 'triptych': 'tɹˈɪptɪk',
    # Book 6
    'Abravanel': 'ˌɑbɹəvənˈɛl', 'Afonso': 'əfˈɑnsu', 'Afrasiab': 'ˌæfɹɑsiˈɑb', 'Alsace': 'ˌælsˈæs', 'Ambroise': 'ɑmbɹwˈɑz', 'Andreas': 'ɑndɹˈAəs', 'Anjirō': 'ˈɑnʤiɹˌO', 'Arason': 'ˈɑɹəsən',
    'Jón': 'jˈOn', 'Askew': 'ˈæskju', 'Bartolomeu': 'bˌɑɹtuluˈmAu', 'Bartolomé': 'bˌɑɹtOlOmˈA', 'Battuta': 'bətˈutə', 'Bayezid': 'bˈIəzˌɪd', 'Beatriz': 'bˌAətɹˈis', 'Beg': 'bˈɛɡ',
    'Bi': 'bˈi', 'Boabdil': 'bˌOəbdˈil', 'Bojador': 'bˌOʒədˈɔɹ', 'Boleyn': 'bˈʊlɪn', 'Bosch': 'bˈɔʃ', 'Bure': 'bjˈʊɹ', 'Bureau': 'bjʊɹˈO', 'Böckingen': 'bˈɜɹkɪŋən',
    'Casas': 'kˈɑsəs', 'Castellio': 'kæstˈɛliO', 'Castillon': 'kˌɑstijˈOn', 'Cauchon': 'kOʃˈOn', 'Champel': 'ʃɑmpˈɛl', 'Collège': 'kOlˈɛʒ', 'Contarini': 'kˌOntəɹˈini', 'Cranach': 'kɹˈɑnɑk',
    'Cusa': 'kjˈuzə', 'Dalarna': 'dˈɑlɑɹnə', 'Domrémy': 'dˌOmɹAmˈi', 'Dürer': 'dˈʊɹəɹ', 'Eanes': 'iˈɑnɪʃ', 'Eyck': 'ˈIk', 'Farel': 'fəɹˈɛl', 'François': 'fɹɑnswˈɑ',
    'Rabelais': 'ɹˈæbəlˌA', 'Frankenhausen': 'fɹˈɑŋkənhˌWzən', 'Froben': 'fɹˈObən', 'Froschauer': 'fɹˈOʃWəɹ', 'Fugger': 'fˈʊɡəɹ', 'Fuggers': 'fˈʊɡəɹz', 'Fust': 'fˈust', 'Galindo': 'ɡəlˈindO',
    'Gennadius': 'ʤənˈAdiəs', 'Georg': 'ɡAˈɔɹɡ', 'Ghent': 'ɡˈɛnt', 'Gil': 'ʒˈil', 'Giustiniani': 'ʤˌustɪnjˈɑni', 'Grünewald': 'ɡɹˈunəvˌɑlt', 'Shen Gua': 'ʃˈʌn ɡwˈɑ', 'Gustavus': 'ɡʊstˈɑvəs',
    'Hafiz': 'hɑfˈɪz', 'Hans': 'hˈɑns', 'Hernán': 'ɛɹnˈɑn', 'Hieronymus': 'hˌIəɹˈɑnəməs', 'Hofmännin': 'hˈOfmˌɛnɪn', 'Holbein': 'hˈOlbIn', 'Huldrych': 'hˈʊldɹɪk', 'Hürrem': 'huɹˈɛm',
    'Ibn': 'ˈɪbən', 'Idelette': 'ˌidəlˈɛt', 'Ignatius': 'ɪɡnˈAʃəs', 'Isenheim': 'ˈizənhˌIm', 'Jacquerie': 'ʒˌɑkəɹˈi', 'Jakob': 'jˈɑkɔp', 'Jan Žižka': 'jˈɑn ʒˈɪʃkɑ', 'Žižka': 'ʒˈɪʃkɑ',
    'Žižka’s': 'ʒˈɪʃkɑz', 'Jan Hus': 'jˈɑn hˈʊs', 'Jan van': 'jˈɑn væn', 'Jean': 'ʒˈɑn', 'Johann': 'jˈOhɑn', 'Johannes': 'jOhˈɑnəs', 'Kaltenborn': 'kˈɑltənbˌɔɹn', 'Katharina': 'kˌɑtəɹˈinə',
    'Khaldun': 'kɑldˈun', 'Kraków': 'kɹˈɑkˌuf', 'La Latina': 'lɑ lətˈinə', 'Leipzig': 'lˈIpsɪɡ', 'Lotzer': 'lˈOtsəɹ', 'Lucas': 'lˈukəs', 'Malintzin': 'məlˈɪntsɪn', 'Mansa': 'mˈɑnsə',
    'Manz': 'mˈɑnts', 'Margarete': 'mˌɑɹɡəɹˈAtə', 'Markham': 'mˈɑɹkəm', 'Matthias': 'mətˈiəs', 'Mehmed': 'mɛmˈɛt', 'Memmingen': 'mˈɛmɪŋən', 'Mikael': 'mˈikIl', 'Moctezuma': 'mˌɑktəzˈumə',
    'Mohács': 'mˈOhɑʧ', 'Montesinos': 'mˌOntəsˈinOs', 'Musa': 'mˈusɑ', 'Müntzer': 'mˈʊntsəɹ', 'Münster': 'mˈʊnstəɹ', 'Nebrija': 'nAbɹˈihɑ', 'Nicolaus': 'nˌɪkəlˈAəs', 'Nicopolis': 'nɪkˈɑpəlɪs',
    'Novgorod': 'nˈɑvɡəɹˌɑd', 'Olaus': 'Olˈɑus', 'Onfim': 'ɑnfˈim', 'Orléans': 'ˌɔɹlAˈɑn', 'Osman': 'ˈɑzmən', 'Paré': 'pɑɹˈA', 'Pernštejn': 'pˈɛɹnʃtIn', 'Philotheus': 'fɪlˈOθiəs',
    'Pierre': 'pjˈɛɹ', 'Pirckheimer': 'pˈɪɹkhImɹ', 'Pizan': 'pizˈɑn', 'Poitiers': 'pwˌɑtjˈA', 'Prez': 'pɹˈA', 'Reims': 'ɹˈimz', 'Reuchlin': 'ɹˈYklɪn', 'Rheticus': 'ɹˈɛtɪkəs',
    'Riemenschneider': 'ɹˈimənʃnˌIdəɹ', 'Rogier': 'ɹOʒjˈA', 'Rublev': 'ɹublˈɔf', 'Sachs': 'zˈɑks', 'Sagres': 'sˈɑɡɹɪʃ', 'Scholarius': 'skəlˈɛɹiəs', 'Schöffer': 'ʃˈɜɹfəɹ', 'Servetus': 'sɜɹvˈitəs',
    'Sharjah': 'ʃˈɑɹʤə', 'Sheng': 'ʃˈʌŋ', 'Shiraz': 'ʃɪɹˈɑz', 'Sinan': 'sɪnˈɑn', 'Sorsky': 'sˈɔɹski', 'Suleiman': 'sˈulAmˌɑn', 'Tábor': 'tˈɑbɔɹ', 'Tenochtitlan': 'tAnˌOʧtitlˈɑn',
    'Teresa': 'təɹˈAsə', 'Tilman': 'tˈɪlmɑn', 'Timur': 'timˈʊɹ', 'Trychay': 'tɹˈɪki', 'Tyndale': 'tˈɪndᵊl', 'Ulugh': 'ˈulʊɡ', 'Urquhart': 'ˈɜɹkəɹt', 'Valladolid': 'vˌæləɾəlˈɪd',
    'Villon': 'vijˈOn', 'Wat Tyler': 'wˈɑt tˈIləɹ', 'Weinsberg': 'vˈInsbɜɹɡ', 'Weyden': 'vˈIdən', 'Wishart': 'wˈɪʃəɹt', 'Wittenberg': 'vˈɪtᵊnbəɹɡ', 'Wolsey': 'wˈʊlzi', 'Xavier': 'zˈAviəɹ',
    'Ximenes': 'hɪmˈAnəs', 'Zurara': 'zuɹˈɑɹə', 'Zurich': 'zˈʊɹɪk', 'Zwingli': 'zwˈɪŋɡli', 'Ávila': 'ˈɑvɪlə', 'asabiyya': 'ˌɑsəbˈijə', 'wolde': 'wˈOldə', 'lerne': 'lˈɛɹnə',
    'teche': 'tˈAʧə', 'driveth': 'dɹˈIvəθ', 'yester-year': 'jˈɛstəɹjˌɪɹ', 'volta do mar': 'vˈɔltə du mˈɑɹ', 'von Bora': 'fɔn bˈOɹɑ', 'à Kempis': 'ɑ kˈɛmpɪs', 'Hever': 'hˈivəɹ', 'Falk': 'fˈɔk',
    'Lagos': 'lˈɑɡʊʃ', 'Gua': 'ɡwˈɑ', 'Anna': 'ˈænə', 'Marguerite': 'mˌɑɹɡəɹˈit', 'Navarre': 'nəvˈɑɹ', 'Marfa': 'mˈɑɹfə', 'Boretskaya': 'bˌɔɹɪtskˈIə', 'Khan': 'kˈɑn',
    'Thélème': 'tAlˈɛm', 'Uppsala': 'ˈʊpsɑlə', 'Loyola': 'lYˈOlə', 'Loyola’s': 'lYˈOləz', 'Hesse': 'hˈɛs', 'Ein feste Burg': 'In fˈɛstə bˈʊɹk', 'Pskov': 'pskˈɔf', 'Basel': 'bˈɑzᵊl',
    'Malinda': 'məlˈɪndə', 'Malindi': 'məlˈɪndi', 'Kagoshima': 'kˌɑɡəʃˈimə', 'Nil': 'nˈil', 'Ugra': 'ˈuɡɹɑ', 'Dias': 'dˈiəs', 'Cortés': 'kɔɹtˈɛz', 'Las Casas': 'lɑs kˈɑsəs',
    'Agricola': 'əɡɹˈɪkələ', 'Lemuel': 'lˈɛmjuəl',
    # Book 7
    'Abbas': 'əbˈɑs', 'Alba': 'ˈɑlbə', 'Amati': 'ɑmˈɑti', 'Arbaleste': 'ˌɑɹbəlˈɛst', 'Aubrey': 'ˈɔbɹi', 'Ayako': 'ˈɑjɑkO', 'Axel': 'ˈæksᵊl', 'Bárbola': 'bˈɑɹbOlə', 'Béthune':
    'bAtˈun', 'Biermann': 'bˈiɹmən', 'Blois': 'blwˈɑ', 'Boétie': 'bOAsˈi', 'Bourbon': 'bˈʊɹbən', 'Brahe': 'bɹˈɑhə', 'Breitenfeld': 'bɹˈItənfˌɛlt', 'Briare': 'bɹiˈɑɹ', 'Byrd':
    'bˈɜɹd', 'Calderón': 'kˌɑldəɹˈOn', 'Cervantes': 'səɹvˈæntiz', 'Champlain': 'ʃæmplˈAn', 'Chehel': 'ʧəhˈɛl', 'Sotoun': 'sutˈun', 'Christoph': 'kɹˈɪstɔf', 'Clément':
    'klAmˈɑn', 'Coen': 'kˈun', 'Coligny': 'kˌOlinjˈi', 'Constantijn': 'kˈɑnstəntˌIn', 'Descartes': 'dAkˈɑɹt', 'Diego': 'diˈAɡO', 'Domenikos': 'dəmˈɛnɪkOs', 'Dowland':
    'dˈWlənd', 'Dyck': 'dˈIk', 'Elisabeth': 'ᵻlˈɪzəbəθ', 'Erik-Jan': 'ˈɛɹɪk jˈɑn', 'Essais': 'ɛsˈA', 'Fermat': 'fɛɹmˈɑ', 'Foa': 'fOˈɑ', 'Fotheringhay': 'fˈɑðəɹɪŋhˌA',
    'Galilei': 'ɡˌælɪlˈA', 'Gaspard': 'ɡæspˈɑɹ', 'Gentileschi': 'ʤˌɛntilˈɛski', 'Giulio': 'ʤˈuljO', 'Godunov': 'ɡˈʊdnɔf', 'Boris': 'bəɹˈis', 'Goldgar': 'ɡˈOldɡɑɹ', 'Góngora':
    'ɡˈɔŋɡəɹə', 'Gournay': 'ɡʊɹnˈA', 'Gravelines': 'ɡɹˌævəlˈin', 'Gryphius': 'ɡɹˈɪfiəs', 'Guglielmo': 'ɡuljˈɛlmO', 'Guise': 'ɡˈiz', 'Guises': 'ɡˈizᵻz', 'Guiton': 'ɡitˈOn',
    'Hagendorf': 'hˈɑɡəndˌɔɹf', 'Hals': 'hˈɑls', 'Hardouin': 'ɑɹdwˈæn', 'Hasselaer': 'hˈɑsəlˌɑɹ', 'Heminges': 'hˈɛmɪŋz', 'Hendrickje': 'hˈɛndɹɪkjə', 'Huygens': 'hˈIɡənz',
    'Inés': 'inˈɛs', 'Isserles': 'ˈɪsəɹləs', 'Istanbul': 'ˌɪstɑnbˈʊl', 'Ivan': 'ˈIvən', 'Ivry': 'ivɹˈi', 'Jan': 'jˈɑn', 'Jérémie': 'ʒˌAɹAmˈi', 'John-Mark': 'ʤˌɑnmˈɑɹk',
    'Juana': 'hwˈɑnə', 'Kaare': 'kˈɔɹə', 'Kenau': 'kˈAnW', 'Lasry': 'lˈæzɹi', 'Laud': 'lˈɔd', 'Leyster': 'lˈIstəɹ', 'Libri': 'lˈibɹi', 'Loire': 'lwˈɑɹ', 'Lope': 'lˈOpA',
    'Lucy': 'lˈusi', 'Lützen': 'lˈʊtsən', 'Magdalena': 'mˌæɡdəlˈAnə', 'Malara': 'məlˈɑɹə', 'Mari': 'mˈɑɹi', 'Marin': 'mɑɹˈæn', 'Marina': 'məɹˈinə', 'Marie': 'məɹˈi', 'María':
    'məɹˈiə', 'Mayenne': 'mIˈɛn', 'Maximilien': 'mˌæksimiljˈæn', 'Meninas': 'mənˈinəs', 'Merisi': 'məɹˈizi', 'Mersenne': 'mɛɹsˈɛn', 'Métezeau': 'mAtəzˈO', 'Michel': 'miʃˈɛl',
    'Mniszech': 'mənˈiʃɛk', 'Montaigne': 'mɑntˈAn', 'Monteverdi': 'mˌɑntəvˈɛɹdi', 'Mulla': 'mˈʊlə', 'Murillo': 'mjʊɹˈɪlO', 'Olivares': 'ˌOlivˈɑɹəs', 'Olivier': 'ˌOlivjˈA',
    'Orfeo': 'ɔɹfˈAO', 'Orgaz': 'ɔɹɡˈɑs', 'Osnabrück': 'ˈɑznəbɹˌʊk', 'Oxenstierna': 'ˈʊksənʃˌɛɹnɑ', 'Pacheco': 'pɑʧˈAkO', 'Pareja': 'pɑɹˈAhɑ', 'Pascal': 'pæskˈæl', 'Péréfixe':
    'pˌAɹAfˈiks', 'Phelippes': 'fˈɛlɪps', 'Pieterszoon': 'pˈitəɹsən', 'Plessis': 'plɛsˈi', 'Potosí': 'pˌOtOsˈi', 'Qapu': 'ɡɑpˈu', 'Quevedo': 'kAvˈAdO', 'Quixote': 'kihˈOtA',
    'Ramée': 'ɹɑmˈA', 'Renaudot': 'ɹˌɛnOdˈO', 'Richelieu': 'ɹˈiʃəljˌu', 'Rijn': 'ɹˈIn', 'Riza': 'ɹɪzˈɑ', 'Rizzio': 'ɹˈɪtsiO', 'Rochelle': 'ɹOʃˈɛl', 'Rohingya': 'ɹOhˈɪnʤə',
    'Ruiz': 'ɹuˈis', 'Saint-Affrique': 'sˌæntɑfɹˈik', 'Salort-Pons': 'səlˈɔɹt pˈɔns', 'Santorio': 'sɑntˈɔɹiO', 'Sadra': 'sˈɑdɹɑ', 'Scheiner': 'ʃˈInəɹ', 'Serres': 'sˈɛɹ',
    'Sokollu': 'sˈOkOlˌu', 'Spee': 'ʃpˈA', 'Swabia': 'swˈAbiə', 'Tambonneau': 'tˌɑmbOnˈO', 'Tasso': 'tˈɑsO', 'Théophraste': 'tAOfɹˈɑst', 'Tomokiyo': 'tˌOmOkˈijO', 'Torquato':
    'tɔɹkwˈɑtO', 'Valois': 'vælwˈɑ', 'Vassy': 'vɑsˈi', 'Vega': 'vˈAɡə', 'Veitch': 'vˈiʧ', 'Velázquez': 'vəlˈæskəs', 'Wallenstein': 'wˈɑlənstˌIn', 'Würzburg': 'vˈʊɹtsbɜɹɡ',
    'Zayas': 'zˈIəs', 'Zurbarán': 'zˌʊɹbəɹˈɑn', 'Äpplet': 'ˈɛplət', 'Étienne': 'Atjˈɛn', 'Caccini': 'kɑʧˈini', 'Caravaggio': 'kˌæɹəvˈɑʤiO', 'jahan': 'ʤəhˈɑn', 'nesf-e':
    'nˈɛsfə', 'changeth': 'ʧˈAnʤəθ', 'Rainsborough': 'ɹˈAnzbəɹO', 'saltpetre': 'sˈɔltpˌitəɹ', 'Whitechapel': 'wˈItʧˌæpᵊl', 'Corneille': 'kɔɹnˈA', 'Salomon': 'sˈæləmən',
    'Saskia': 'sˈɑskiə', 'Qom': 'kˈOm', 'Theotokopoulos': 'θˌiətəkˈɑpələs', 'Amalia': 'əmˈɑljə', 'Powhatan': 'pˌWətˈæn', 'Colonels': 'kˈɜɹnᵊlz', 'Hisanaka': 'hˌisɑnˈɑkɑ',
    'Prague': 'pɹˈɑɡ', 'La Mancha': 'lɑ mˈɑnʧə', 'Bos': 'bˈɔs', 'Le Cid': 'lə sˈid', 'Pont Neuf': 'pˈɔn nˈʌf',
    # Book 8
    'Adriaan': 'ˈɑdɹiˌɑn', 'Alessandro': 'ˌælɪsˈɑndɹO', 'Alpöge': 'ˈɑlpɜɡə', 'Andrej': 'ˈɑndɹA', 'Svorenčík': 'svˈɔɹɛnʧˌik', 'Angélique': 'ˌɑnʒAlˈik', 'Aphra': 'ˈæfɹə', 'Arcangelo': 'ɑɹkˈɑnʤəlˌO', 'Areopagitica': 'ˌæɹiˌɑpəʤˈɪtɪkə', 'Armande': 'ɑɹmˈɑnd', 'Arnauld': 'ɑɹnˈO', 'Astell': 'æstˈɛl', 'Athénaïs': 'ˌætAnɑˈis', 'Balthasar': 'bˈæltəzˌɑɹ',
    'Barbon': 'bˈɑɹbən', 'Baruch': 'bɑɹˈuk', 'Bastille': 'bæstˈil', 'Behn': 'bˈAn', 'Bernabei': 'bˌɛɹnɑbˈA', 'Bergerac': 'bˌɛɹʒəɹˈæk', 'Blaise': 'blˈɛz', 'Bohdan': 'bˈOdɑn', 'Khmelnytsky': 'kmɛlnˈɪtski', 'Bossuet': 'bˌOswˈA', 'Bouvet': 'buvˈA', 'Bruyère': 'bɹujˈɛɹ', 'Béjart': 'bAʒˈɑɹ', 'Böttger': 'bˈɜtɡəɹ', 'Carnavalet': 'kˌɑɹnɑvɑlˈA', 'Catharina': 'kˌætəɹˈinə', 'Charlier': 'ʃˌɑɹliˈA', 'Chava': 'hˈɑvə', 'Cocquyt': 'kˈɑkIt',
    'Colbert': 'kOlbˈɛɹ', 'Comédie-Française': 'kˌɑmAdˈi fɹˌɑnsˈɛz', 'Courant': 'kəɹˈɑnt', 'Cristofori': 'kɹˌɪstOfˈɔɹi', 'Cyrano': 'sˈɪɹənˌO', 'Cévennes': 'sAvˈɛn', 'Damaris': 'dˈæməɹɪs', 'Denis': 'dənˈi', 'Deptford': 'dˈɛtfəɹd', 'Drogheda': 'dɹˈɔɪdə', 'Drury': 'dɹˈʊɹi', 'Enden': 'ˈɛndən', 'Fayette': 'fIˈɛt', 'La Fayette': 'lə fIˈɛt', 'Feingold': 'fˈInɡOld', 'Fiemme': 'fjˈɛmA', 'Fiorilli': 'fjɔɹˈɪli', 'Fontaine': 'fɔntˈɛn', 'La Fontaine': 'lə fɔntˈɛn',
    'Fontenelle': 'fˌɑntənˈɛl', 'Fouquet': 'fukˈA', 'Franciscus': 'fɹænsˈɪskəs', 'Françoise': 'fɹɑnswˈɑz', 'Freudenthal': 'fɹˈYdᵊntˌɑl', 'Fénelon': 'fˌAnəlˈOn', 'Gilberte': 'ʒilbˈɛɹt', 'Guericke': 'ɡˈɛɹɪkə', 'Guyon': 'ɡijˈOn', 'Hameln': 'hˈɑməln', 'Hardouin-Mansart': 'ˌɑɹdwæn mɑnsˈɑɹ', 'Hooch': 'hˈOk', 'Jacqueline': 'ʒæklˈin', 'Jean-Baptiste': 'ʒˌɑn bɑtˈist', 'Jeanne': 'ʒˈɑn', 'Johan': 'jˈOhɑn', 'Kara': 'kˈɑɹə', 'Kolschitzky': 'kOlʃˈɪtski', 'Leal': 'liˈæl',
    'Leen': 'lˈAn', 'Leeuwenhoek': 'lˈAvənhˌʊk', 'Leibniz': 'lˈIbnɪts', 'Leviathan': 'ləvˈIəθən', 'Lincos': 'lˈɪnkOs', 'Livorno': 'lɪvˈɔɹnO', 'Mabillon': 'mˌɑbijˈOn', 'Madeleine': 'mˌædlˈɛn', 'Marie-Madeleine': 'məɹˌi mˌædlˈɛn', 'Marie-Catherine': 'məɹˌi kætɹˈin', 'Maintenon': 'mˌæntənˈOn', 'Malplaquet': 'mˌælplɑkˈA', 'Marly': 'mɑɹlˈi', 'Masham': 'mˈæʃəm', 'Mauro': 'mˈWɹO', 'Mazarin': 'mˌæzəɹˈæn', 'Merian': 'mˈɛɹiˌɑn', 'Messiah': 'məsˈIə', 'Michiel': 'miʃˈil',
    'Micrographia': 'mˌIkɹəɡɹˈæfiə', 'Mikhailov': 'mɪkˈIlɔf', 'Molière': 'mOljˈɛɹ', 'Molyneux': 'mˈɑlɪnˌuks', 'Montespan': 'mˌɔntəspˈɑn', 'Mordechai': 'mˈɔɹdəkˌI', 'Mukerji': 'mˈukəɹʤi', 'Nantes': 'nˈɑnt', 'Neva': 'nˈAvə', 'Nicolas': 'nˌikOlˈɑ', 'Nôtre': 'nˈOtɹə', 'Le Nôtre': 'lə nˈOtɹə', 'Le Vau': 'lə vˈO', 'Vau': 'vˈO', 'Le Brun': 'lə bɹˈʌn', 'Oudenarde': 'ˈWdənˌɑɹd', 'Oulu': 'ˈOlu', 'Papin': 'pɑpˈæn', 'Pensées': 'pɑnsˈA', 'Pepys': 'pˈips', 'Perrault': 'pəɹˈO', 'Philippe': 'filˈip', 'Pierre-Paul': 'pjˌɛɹ pˈɔl',
    'Podolia': 'pədˈOliə', 'Poquelin': 'pˌOklˈæn', 'Pozzo': 'pˈɔtsO', 'Principia': 'pɹɪnsˈɪpiə', 'Ramillies': 'ɹˈæmɪliz', 'Riemann': 'ɹˈimɑn', 'Riquet': 'ɹikˈA', 'Rochefoucauld': 'ɹˌOʃfukˈO', 'La Rochefoucauld': 'lə ɹˌOʃfukˈO', 'La Vallière': 'lə vɑljˈɛɹ', 'La Bruyère': 'lə bɹujˈɛɹ', 'Ruisdael': 'ɹˈYsdɑl', 'Ruysch': 'ɹˈYs', 'Ruyter': 'ɹˈYtəɹ', 'Rømer': 'ɹˈɜməɹ', 'Sabbatai': 'sˌæbətˈI', 'Saint-Denis': 'sˌæn dənˈi', 'Saint-Simon': 'sˌæn simˈOn', 'Scaramouche': 'skˈæɹəmˌuʃ', 'Scudéry': 'skˌudAɹˈi', 'Sibylla': 'sɪbˈɪlə',
    'Sobieski': 'sObjˈɛski', 'Speyer': 'ʃpˈIəɹ', 'Spener': 'ʃpˈAnəɹ', 'Spruit': 'spɹˈYt', 'Starhemberg': 'ʃtˈɑɹəmbˌɜɹɡ', 'Steen': 'stˈAn', 'Sébastien': 'sˌAbɑstjˈæn', 'Tartuffe': 'tɑɹtˈʊf', 'Tiberio': 'tibˈɛɹiO', 'Tiemen': 'tˈimən', 'Tov': 'tˈOv', 'Shem': 'ʃˈɛm', 'Baal': 'bˈɑl', 'Tschirnhaus': 'ʧˈɪɹnhWs', 'Tulln': 'tˈʊln', 'Turniansky': 'tɜɹnjˈɑnski', 'Uriel': 'ˈʊɹiəl', 'Valdés': 'vɑldˈɛs', 'Vauban': 'vObˈɑn', 'Vaux': 'vˈO', 'Ventadour': 'vˌɑntɑdˈʊɹ', 'Versailles': 'vɜɹsˈI', 'Waiboer': 'wˈIbʊɹ',
    'Wilhelm': 'vˈɪlhɛlm', 'Witt': 'vˈɪt', 'Witts': 'vˈɪts', 'Zevi': 'zˈAvi', 'd’Aubigné': 'dObinjˈA', 'd’Aulnoy': 'dOlnwˈɑ', 'Elena': 'ˈɛlənə', 'Piscopia': 'pɪskˈOpiə', 'Yersinia': 'jəɹsˈɪniə', 'Aleppo': 'əlˈɛpO', 'Rachel': 'ɹˈAʧᵊl', 'Lucrezia': 'lukɹˈɛtsiə', 'Marlborough': 'mˈɔlbɹə', 'optimizer': 'ˈɑptəmˌIzəɹ', 'livres': 'lˈivɹə', 'philosophes': 'fˌilOzˈɔf', 'Glikl': 'ɡlˈɪkᵊl', 'Alexis': 'əlˈɛksɪs', 'Pieter': 'pˈitəɹ', 'Gottfried': 'ɡˈɑtfɹid', 'Cassini': 'kəsˈini', 'Beal’s': 'bˈilz', 'Smyrna': 'smˈɜɹnə', 'Colours': 'kˈʌləɹz',
    # Book 9
    'A-la-Mode': 'ɑlɑmˈOd', 'Anquetil-Duperron': 'ˌɑnktˈil dupɛɹˈOn', 'Antoine': 'ɑntwˈɑn', 'Marc-Antoine': 'mˌɑɹk ɑntwˈɑn', 'Antoinette': 'ˌɑntwənˈɛt', 'Jeanne-Antoinette': 'ʒˈɑn ˌɑntwənˈɛt',
    'Arouet': 'ˌɑɹuˈA', 'Astruc': 'ɑstɹˈuk', 'Ayuba': 'ɑjˈubə', 'Baret': 'bɑɹˈA', 'Barthélemy': 'bˌɑɹtAləmˈi', 'Bassi': 'bˈɑsi', 'Bayreuth': 'bIɹˈYt', 'Boerhaave': 'bˈʊɹhˌɑvə', 'Bonnet': 'bOnˈA',
    'Boucher': 'buʃˈA', 'Bougainville': 'bˈuɡənvˌil', 'Buffon': 'bufˈOn', 'Buxtehude': 'bˌʊkstəhˈudə', 'Calas': 'kɑlˈɑ', 'Candide': 'kɑndˈid', 'Chardin': 'ʃɑɹdˈæn', 'Charles-Marie': 'ʃˈɑɹl mɑɹˈi',
    'Châtelet': 'ʃˌɑtəlˈA', 'Cirey': 'siɹˈA', 'Clairaut': 'klɛɹˈO', 'Claude-Adrien': 'klˈOd ˌɑdɹiˈæn', 'Condamine': 'kˌɔndɑmˈin', 'Coudray': 'kudɹˈA', 'Culloden': 'kəlˈɑdən', 'Cythera': 'sɪθˈɪɹə',
    'DeJean': 'dəʒˈɑn', 'Deffand': 'dəfˈɑn', 'Diallo': 'diˈɑlO', 'Diderot': 'dˈidəɹˌO', 'Dieterich': 'dˈitəɹɪk', 'Elohim': 'ˌɛlOhˈim', 'Émilie': 'ˌAmilˈi', 'Encyclopédie': 'ɑnsˌiklOpAdˈi',
    'Fawkener': 'fˈɔknəɹ', 'Ferney': 'fɛɹnˈA', 'Filatiers': 'filɑtjˈA', 'Fleury': 'flɜɹˈi', 'Fragonard': 'fɹˌæɡənˈɑɹ', 'François-Marie': 'fɹɑnswˈɑ mɑɹˈi', 'Gentil': 'ʒɑntˈi', 'Geoffrin': 'ʒɔfɹˈæn',
    'Georges': 'ʒˈɔɹʒ', 'Georges-Louis': 'ʒˈɔɹʒ luˈi', 'Gmelin': 'ɡmˈAlɪn', 'Graffigny': 'ɡɹˌɑfinjˈi', 'Gravesande': 'ɡɹˈɑvəzˌɑndə', 'Guillaume': 'ɡijˈOm', 'Händel': 'hˈɛndəl',
    'Helvétius': 'ɛlvˈAsiəs', 'Hogarth': 'hˈOɡɑɹθ', 'Hyacinthe': 'iɑsˈænt', 'Jacques': 'ʒˈɑk', 'Janiak': 'jˈæniˌæk', 'Jaucourt': 'ʒOkˈʊɹ', 'Jean-Philippe': 'ʒˈɑn filˈip',
    'Jean-Siméon': 'ʒˈɑn simAˈOn', 'Jennens': 'ʤˈɛnənz', 'Juste-Aurèle': 'ʒˈust ɔɹˈɛl', 'Katte': 'kˈɑtə', 'Königsberg': 'kˈɜɹnɪɡzbˌɜɹɡ', 'Lagrange': 'ləɡɹˈɑnʒ', 'Lalande': 'lɑlˈɑnd',
    'Langres': 'lˈɑnɡɹə', 'Lavoisier': 'ləvwˈɑziˌA', 'Lavoisiers': 'ləvwˈɑziˌAz', 'Leclerc': 'ləklˈɛɹ', 'Lenclos': 'lɑnklˈO', 'Leonhard': 'lˈAənhˌɑɹt', 'Lepaute': 'ləpˈOt', 'Lescaut': 'lɛskˈO',
    'Lespinasse': 'lˌɛspinˈɑs', 'Leyden': 'lˈIdən', 'Linnaeus': 'lənˈAəs', 'Luh': 'lˈu', 'Mahomet': 'məhˈɑmɪt', 'Malesherbes': 'mˌɑlzˈɛɹb', 'Marie-Anne': 'mɑɹˈi ˈɑn', 'Marie-Louise': 'mɑɹˈi luˈiz',
    'Marmontel': 'mˌɑɹmOntˈɛl', 'Maupertuis': 'mˌOpɛɹtwˈi', 'Meissonnier': 'mˌAsOnjˈA', 'Meslier': 'mɛljˈA', 'Mettrie': 'mɛtɹˈi', 'Micromégas': 'mˌikɹOmAɡˈɑs', 'Montagu': 'mˈɑntəɡjˌu',
    'Montesquieu': 'mˈɑntəskjˌu', 'Musschenbroek': 'mˈʌsənbɹˌuk', 'Mutine': 'mutˈin', 'Nelmes': 'nˈɛlmz', 'Newcomen': 'nˈukʌmən', 'Nicole-Reine': 'nikˈOl ɹˈɛn', 'Ninon': 'ninˈOn', 'Nollet': 'nOlˈA',
    'Onesimus': 'Onˈɛsɪməs', 'Paulze': 'pˈOlz', 'Philodemus': 'fˌɪlədˈiməs', 'Piaggio': 'pjˈɑʤO', 'Pierre-Louis': 'pjˈɛɹ luˈi', 'Poisson': 'pwɑsˈOn', 'Pombal': 'pOmbˈɑl', 'Prévost': 'pɹAvˈO',
    'Quincampoix': 'kˌænkɑmpwˈɑ', 'Rameau': 'ɹɑmˈO', 'Robert-Houdin': 'ɹObˈɛɹ udˈæn', 'Rohan': 'ɹOˈɑn', 'Rousseau': 'ɹusˈO', 'Roxane': 'ɹɑksˈɑn', 'Sans-Souci': 'sˈɑn susˈi', 'Sauveur': 'sOvˈɜɹ',
    'Scheele': 'ʃˈAlə', 'Secondat': 'səɡOndˈɑ', 'Sirven': 'siɹvˈɛn', 'Småland': 'smˈOlɑnd', 'Sèvres': 'sˈɛvɹə', 'Tencin': 'tɑnsˈæn', 'Trembley': 'tɹɑmblˈA', 'Vaucanson': 'vOkɑnsˈOn',
    'Vincennes': 'vænsˈɛn', 'Volland': 'vOlˈɑn', 'Watteau': 'wɑtˈO', 'Wilhelmine': 'vˌɪlhɛlmˈinə', 'Willem': 'wˈɪləm', 'Wollny': 'vˈɔlni', 'Zoroaster': 'zˈɔɹOˌæstəɹ', 'Élie': 'Alˈi',
    'Œdipe': 'Adˈip', 'Condé': 'kOndˈA', 'Palmyrene': 'pˌælmIɹˈin', 'Barre': 'bˈɑɹ', 'Beaumont': 'bOmˈOn', 'abbé': 'æbˈA', 'd’Alembert': 'dˌælɑmbˈɛɹ', 'D’Alembert': 'dˌælɑmbˈɛɹ',
    'd’Holbach': 'dOlbˈɑk', 'D’Holbach': 'dOlbˈɑk', 'd’Épinay': 'dApinˈA', 'rocaille': 'ɹOkˈI', 'roués': 'ɹuˈAz', 'marquise': 'mɑɹkˈiz', 'Voltaire': 'vOltˈɛɹ', 'de Lartigue': 'də lɑɹtˈiɡ',
    'Pomeau': 'pOmˈO', 'Hebdo': 'ɛbdˈO', 'Charlie Hebdo': 'ʃɑɹlˈi ɛbdˈO',
    # Book 10
    'Rudy': 'ɹˈudi', 'Amar': 'ɑmˈɑɹ', 'Angelica': 'ænʤˈɛlɪkə', 'Anhalt-Zerbst': 'ˈɑnhɑlt tsˈɛɹpst', 'Annecy': 'ænsˈi', 'Bar': 'bˈɑɹ', 'Bashkirs': 'bˈæʃkɪɹz', 'Beaumarchais': 'bˌOmɑɹʃˈA', 'Beales': 'bˈilz',
    'Biel': 'bˈil', 'Benito': 'bɛnˈitO', 'Blincoe': 'blˈɪŋkO', 'Bologne': 'bəlˈOnjə', 'Borbón': 'bɔɹbˈOn', 'Boulton': 'bˈOltᵊn', 'Bundock': 'bˈʌndɑk', 'Byng': 'bˈɪŋ', 'Calzabigi': 'kˌɑltsɑbˈiʤi',
    'Camille': 'kəmˈil', 'Canaletto': 'kˌænəlˈɛtO', 'Caprichos': 'kɑpɹˈiʧOs', 'Chambéry': 'ʃˌɑmbAɹˈi', 'Charpentier': 'ʃɑɹpɑntjˈA', 'Charrière': 'ʃɑɹjˈɛɹ', 'Christiane': 'kɹˌɪstiˈɑnə',
    'Constanze': 'kɔnstˈɑntsə', 'Così': 'kOzˈi', 'Dalrymple': 'dælɹˈɪmpᵊl', 'Damiens': 'dɑmjˈæn', 'Dana': 'dˈɑnə', 'Dashkova': 'dˈæʃkəvə', 'Desmoulins': 'dˌAmulˈæn', 'Dessau': 'dˈɛsW',
    'Dijon': 'diʒˈOn', 'Dimsdale': 'dˈɪmzdˌAl', 'DuVal': 'duvˈæl', 'Eliezer': 'ˌɛliˈAzəɹ', 'Emmanuel-Joseph': 'ɛmˌænjuˈɛl ʒOzˈɛf', 'Ephraim': 'ˈifɹiəm', 'Equiano': 'ˌɛkwiˈɑnO',
    'Ermenonville': 'ˌɛɹmənOnvˈil', 'Esterházy': 'ˈɛstəɹhˌɑzi', 'Eszterháza': 'ˈɛstəɹhˌɑzə', 'Feijoo': 'fAhˈO', 'Fersen': 'fˈɛɹzᵊn', 'Figaro': 'fˈɪɡəɹˌO', 'Gaon': 'ɡˈɑˌOn', 'Giacomo': 'ʤˈɑkəmO',
    'Giambattista': 'ʤˌɑmbɑtˈistɑ', 'Girardin': 'ʒiɹɑɹdˈæn', 'Gluck': 'ɡlˈʊk', 'Goethe': 'ɡˈɜɹtə', 'Goldoni': 'ɡOldˈOni', 'Gotthold': 'ɡˈɑthOlt', 'Gouges': 'ɡˈuʒ', 'Goya': 'ɡˈYə', 'Gozzi': 'ɡˈɑtsi',
    'Greuze': 'ɡɹˈɜɹz', 'Griesinger': 'ɡɹˈizɪŋəɹ', 'Grigory': 'ɡɹɪɡˈɔɹi', 'Guadeloupe': 'ɡwˈɑdəlˌup', 'Guaraní': 'ɡwˌɑɹənˈi', 'Guillermo': 'ɡijˈɛɹmO', 'Hackwood': 'hˈækwˌʊd',
    'Hackwoods': 'hˈækwˌʊdz', 'Haiti': 'hˈAti', 'Halil': 'hɑlˈil', 'Hargreaves': 'hˈɑɹɡɹˌivz', 'Hasidim': 'hɑsˈidɪm', 'Haydn': 'hˈIdᵊn', 'Heine': 'hˈInə', 'Honoré': 'ˌɑnəɹˈA', 'Humboldt': 'hˈʌmbOlt',
    'Ibrahim': 'ˌɪbɹəhˈim', 'Immanuel': 'ɪmˈænjuəl', 'Invalides': 'ˌænvɑlˈid', 'Jafar': 'ʤˈɑfɑɹ', 'Jean-Honoré': 'ʒˈɑn ˌOnɔɹˈA', 'Jean-Jacques': 'ʒˈɑn ʒˈɑk', 'Jena': 'jˈAnə', 'Josefa': 'hOsˈAfɑ',
    'Josiah': 'ʤOsˈIə', 'Karim': 'kɑɹˈim', 'Karnal': 'kəɹnˈɑl', 'Karoline': 'kˌɑɹOlˈinə', 'Kauffman': 'kˈWfmən', 'Kempelen': 'kˈɛmpələn', 'Kherson': 'xɛɹsˈɔn', 'Kilmarnock': 'kɪlmˈɑɹnək',
    'Kleingeld': 'klˈIŋɡɛlt', 'Klopstock': 'klˈɔpʃtˌɔk', 'Koh-i-Noor': 'kˈO i nˈʊɹ', 'Kościuszko': 'kɔʃʧˈuʃkO', 'Kraus': 'kɹˈWs', 'Kunersdorf': 'kˈunəɹzdˌɔɹf', 'Laki': 'lˈɑki', 'Lampe': 'lˈɑmpə',
    'Laocoön': 'lAˈɑkəwˌɑn', 'Lavater': 'lˈɑvɑtəɹ', 'Lessing': 'lˈɛsɪŋ', 'Leuthen': 'lˈYtᵊn', 'Levasseur': 'ləvɑsˈɜɹ', 'Levni': 'lɛvnˈi', 'Lichfield': 'lˈɪʧfˌild', 'Lichtenberg': 'lˈɪktənbˌɜɹɡ',
    'Lomonosov': 'lˌʌmənˈɔsəf', 'Mafra': 'mˈɑfɹə', 'Manila': 'mənˈɪlə', 'Marianne': 'mˌɑɹiˈɑnə', 'Maupeou': 'mOpˈu', 'Mendelssohn': 'mˈɛndᵊlsən', 'Menthéour': 'mˌɑntAˈʊɹ', 'Mikhail': 'mˌɪxəˈil',
    'Mirabeau': 'mˈɪɹəbˌO', 'Mokyr': 'mOkˈɪɹ', 'Montgolfier': 'mɑntɡˈɑlfiˌA', 'Montmorency': 'mˌOnmOɹɑnsˈi', 'Môtiers': 'mOtjˈA', 'Müteferrika': 'mˌYtəfˈɛɹikə', 'Nadir': 'nˈɑdɪɹ',
    'Nannerl': 'nˈɑnəɹl', 'Nawab': 'nəwˈɑb', 'Necker': 'nɛkˈɛɹ', 'Nedim': 'nɛdˈim', 'Neuber': 'nˈYbəɹ', 'Odesa': 'Odˈɛsə', 'Olaudah': 'OlˈWdə', 'Olympe': 'Olˈæmp', 'Ossian': 'ˈɔʃən',
    'Oviedo': 'ˌOviˈAdO', 'Palais-Royal': 'pɑlˈA ɹwɑjˈɑl', 'Panthéon': 'pˌɑntAˈOn', 'Patrona': 'pɑtɹˈOnə', 'Phillis': 'fˈɪlɪs', 'Piccinni': 'piʧˈini', 'Pompadour': 'pˈɑmpədˌɔɹ',
    'Poniatowski': 'pˌɔnjɑtˈɔfski', 'Ponte': 'pˈɔntA', 'Potemkin': 'pətjˈɔmkɪn', 'Pugachev': 'pˌuɡəʧˈɔf', 'Quesnay': 'kAnˈA', 'Radishchev': 'ɹɑdˈiʃʧəf', 'Ranieri': 'ɹɑnjˈɛɹi', 'Rejtan': 'ɹˈAtɑn',
    'Réveillon': 'ɹˌAvAˈOn', 'Safavids': 'sˈæfəvɪdz', 'Saint-Georges': 'sˈæn ʒˈɔɹʒ', 'Sajdi': 'sˈɑʤdi', 'Salieri': 'sˌæliˈɛɹi', 'Saud': 'sɑˈud', 'Schiller': 'ʃˈɪləɹ', 'Schroeter': 'ʃɹˈOtəɹ',
    'Schönbrunn': 'ʃˈɜɹnbɹʊn', 'Siccar': 'sˈɪkəɹ', 'Sieyès': 'siˌAˈɛs', 'Sonnenfels': 'zˈɔnənfˌɛls', 'Stanisław': 'stˈænɪslɑf', 'Staël': 'stˈɑl', 'Stein': 'ʃtˈIn', 'Struensee': 'ʃtɹˈuənzˌA',
    'Ségur': 'sAɡˈʊɹ', 'Tadeusz': 'tɑdˈAuʃ', 'Thayendanegea': 'ˌtAənˌdɑnəɡˈAə', 'Thrale': 'θɹˈAl', 'Thérèse': 'tAɹˈɛz', 'Tiepolo': 'tiˈɛpəlO', 'Tokay': 'tOkˈA', 'Trieste': 'tɹiˈɛst',
    'Tristram': 'tɹˈɪstɹəm', 'Turgot': 'tʊɹɡˈO', 'Vandyke': 'vændˈIk', 'Verri': 'vˈɛɹi', 'Vevey': 'vəvˈA', 'Vigée': 'viʒˈA', 'Vilna': 'vˈɪlnə', 'Vivaldi': 'vɪvˈɑldi', 'Vulpius': 'vˈʊlpiəs',
    'Waliullah': 'wˌɑliˈʊlə', 'Warens': 'vɑɹˈɑn', 'Werther': 'vˈɛɹtəɹ', 'Wieland': 'vˈilɑnt', 'Willibald': 'vˈɪlɪbˌɑlt', 'Winckelmann': 'vˈɪŋkəlmˌɑn', 'Wolfgang': 'wˈʊlfɡæŋ', 'Wulf': 'wˈʊlf',
    'Yekaterina': 'jɪkˌætəɹˈinə', 'Zand': 'zˈɑnd', 'Zaretsky': 'zəɹˈɛtski', 'l’Épée': 'lApˈA', 'Élisabeth': 'Alˌizɑbˈɛt', 'Émile': 'Amˈil', 'Emile': 'Amˈil',
    'Karl August': 'kˈɑɹl ˈWɡʊst', 'Charlotte von Stein': 'ʃɑɹlˈɑtə fɔn ʃtˈIn', 'Maria Theresa': 'məɹˈiə təɹˈAsə', 'Mir': 'mˈɪɹ', 'nie pozwalam': 'njˈɛ pɔzvˈɑlɑm',
    # Book 11
    'tales': 'tˈAlz',
    'Aboukir': 'ˌɑbukˈɪɹ', 'Agustina': 'ˌɑɡustˈinə', 'Al-Jabarti': 'ˌælʤəbˈɑɹti', 'Albemarle': 'ˈælbəmˌɑɹl', 'Aldini': 'ɑldˈini', 'Antibes': 'ɑntˈib', 'Antisana': 'ˌɑntisˈɑnə',
    'Antonie': 'ɑntˈOni', 'Arndt': 'ˈɑɹnt', 'Arras': 'ɑɹˈɑs', 'Audu': 'ˈWdu', 'Auerstedt': 'ˈWəɹʃtˌɛt', 'Austen': 'ˈɔstən', 'Austerlitz': 'ˈɔstəɹlɪts', 'Babbage': 'bˈæbɪʤ',
    'Bailly': 'bɑjˈi', 'Bailén': 'bIlˈɛn', 'Balcombe': 'bˈɔlkəm', 'Balcombes': 'bˈɔlkəmz', 'Bentham': 'bˈɛnθəm', 'Berezina': 'bˌɛɹəzˈinə', 'Biancamaria': 'biˌɑŋkəməɹˈiə',
    'Bichat': 'biʃˈɑ', 'Blanc': 'blˈɑn', 'Blücher': 'blˈukəɹ', 'Bolívar': 'bOlˈivɑɹ', 'Borodino': 'bˌɔɹədinˈO', 'Bourgogne': 'buɹɡˈOnjə', 'Brentano': 'bɹɛntˈɑnO',
    'Bridgetower': 'bɹˈɪʤtˌWəɹ', 'Broers': 'bɹˈOəɹz', 'Brumaire': 'bɹumˈɛɹ', 'Brummell': 'bɹˈʌməl', 'Brunel': 'bɹunˈɛl', 'Brunsvik': 'bɹˈʊnzvɪk', 'Buenos': 'bwˈAnəs', 'Byron': 'bˈIɹən',
    'Bélair': 'bAlˈɛɹ', 'Caen': 'kˈɑn', 'Canova': 'kənˈOvə', 'Castlereagh': 'kˈæsᵊlɹˌA', 'Caulaincourt': 'kˌOlænkˈʊɹ', 'Champollion': 'ʃˌɑmpOljˈOn', 'Chappe': 'ʃˈæp',
    'Chateaubriand': 'ʃɑtˌObɹiˈɑn', 'Chaya': 'xˈɑjə', 'Childe': 'ʧˈIld', 'Chimborazo': 'ʧˌɪmbəɹˈɑzO', 'Châlons': 'ʃɑlˈOn', 'Coleridge': 'kˈOlɹɪʤ', 'Condorcet': 'kˌOndɔɹsˈA',
    'Corday': 'kɔɹdˈA', 'Cuvier': 'kuvjˈA', 'Danton': 'dɑntˈOn', 'Darwin': 'dˈɑɹwɪn', 'Daut': 'dˈWt', 'Davout': 'dɑvˈu', 'Davy': 'dˈAvi', 'Delambre': 'dəlˈɑmbɹə', 'Denon': 'dənˈOn',
    'Dessalines': 'dˌAsɑlˈin', 'Dolores': 'dəlˈɔɹəs', 'Dominique': 'dˌɑminˈik', 'Dorothy': 'dˈɔɹəθi', 'Drouet': 'dɹuˈA', 'Durova': 'dˈuɹəvə', 'Dwyer': 'dwˈIəɹ', 'D’Arcy': 'dˈɑɹsi',
    'Elliot': 'ˈɛliət', 'Emory': 'ˈɛməɹi', 'Enghien': 'ɑnɡjˈæn', 'Eroica': 'ɛɹˈOɪkə', 'Esdaile': 'ˈɛzdAl', 'Fabre': 'fˈɑbɹə', 'Fabre d’Églantine ': 'ˈɑbɹə dAɡlɑntˈin',
    'Faraday': 'fˈɛɹədˌA', 'Fichte': 'fˈɪktə', 'Fiona': 'fiˈOnə', 'Foljambe': 'fˈʊlʤəm', 'Fontana': 'fɑntˈænə', 'Fouché': 'fuʃˈA', 'Fourier': 'fˈʊɹiˌA',
    'François-Joseph': 'fɹɑnswˈɑ ʒOzˈɛf', 'François-René': 'fɹɑnswˈɑ ɹənˈA', 'Gaffield': 'ɡˈæfild', 'Galvani': 'ɡɑlvˈɑni', 'Gauss': 'ɡˈWs', 'Gebhard': 'ɡˈɛphɑɹt', 'Germain': 'ʒɛɹmˈæn',
    'Gillen': 'ɡˈɪlən', 'Gillispie': 'ɡɪlˈɪspi', 'Gillray': 'ɡˈɪlɹA', 'Girondins': 'ʒiɹOndˈænz', 'Godwin': 'ɡˈɑdwɪn', 'Gordon': 'ɡˈɔɹdən', 'Gottlieb': 'ɡˈɔtlib', 'Greer': 'ɡɹˈɪɹ',
    'Grouchy': 'ɡɹuʃˈi', 'Guillotin': 'ɡˌijOtˈæn', 'Hampstead': 'hˈæmpstəd', 'Hardenberg': 'hˈɑɹdənbˌɜɹɡ', 'Harriet': 'hˈɛɹiət', 'Hazareesingh': 'həzˈɑɹəsˌɪŋ', 'Hegel': 'hˈAɡᵊl',
    'Heiligenstadt': 'hˈIlɪɡənʃtˌɑt', 'Heligoland': 'hˈɛləɡOlˌænd', 'Henri': 'ɑnɹˈi', 'Hidalgo': 'idˈɑlɡO', 'Hitler': 'hˈɪtləɹ', 'Hougoumont': 'hˈuɡəmˌɑnt', 'Howard': 'hˈWəɹd',
    'Huddersfield': 'hˈʌdəɹzfˌild', 'Humphry': 'hˈʌmfɹi', 'Institut': 'ˌænstitˈu', 'Isser': 'ˈɪsəɹ', 'Jacques-Louis': 'ʒˈɑk luˈi', 'Jaffa': 'ʤˈæfə', 'Jaime': 'hˈImA',
    'Jean-Clément': 'ʒˈɑn klAmˈɑn', 'Jean-François': 'ʒˈɑn fɹɑnswˈɑ', 'Jean-Paul': 'ʒˈɑn pˈɔl', 'Jean-Étienne': 'ʒˈɑn Atjˈɛn', 'Jeremy': 'ʤˈɛɹəmi', 'Jesty': 'ʤˈɛsti',
    'Juliette': 'ʒˌuliˈɛt', 'Jérôme': 'ʒAɹˈOm', 'Kaufman': 'kˈWfmən', 'Keats': 'kˈits', 'Klemens': 'klˈAmɛns', 'Kreutzer': 'kɹˈYtsəɹ', 'Kutuzov': 'kutˈuzəf', 'Kyrie': 'kˈɪɹiˌA',
    'Laennec': 'lAnˈɛk', 'Laffrey': 'lɑfɹˈA', 'Lamarck': 'ləmˈɑɹk', 'Lanark': 'lˈænəɹk', 'Langlois': 'lɑnɡlwˈɑ', 'Laplace': 'lɑplˈɑs', 'Larrey': 'lɑɹˈA', 'Laurent': 'lOɹˈɑn',
    'Letizia': 'lɛtˈitsiə', 'Lieven': 'lˈivən', 'Ligny': 'linjˈi', 'Lille': 'lˈil', 'Linton': 'lˈɪntən', 'Lodi': 'lˈOdi', 'Longwood': 'lˈɔŋwˌʊd', 'Lorenz': 'lˈɔɹɛnts',
    'Louis-Nicolas': 'luˈi nikOlˈɑ', 'Louverture': 'lˌuvɛɹtˈʊɹ', 'Lucien': 'lusjˈæn', 'Ludd': 'lˈʌd', 'Luddites': 'lˈʌdIts', 'Luigi': 'luˈiʤi', 'Luke': 'lˈuk', 'Lyme': 'lˈIm',
    'Maelzel': 'mˈɛltsᵊl', 'Malmaison': 'mˌɑlmAzˈOn', 'Maloyaroslavets': 'mˌɑləjˌɑɹəslˈɑvəts', 'Malthus': 'mˈælθəs', 'Mamluks': 'mˈæmluks', 'Marat': 'mɑɹˈɑ', 'Marcet': 'mɑɹsˈA',
    'Marisa': 'məɹˈisə', 'Marlene': 'mɑɹlˈin', 'Marseille': 'mɑɹsˈA', 'Martinique': 'mˌɑɹtinˈik', 'Martín': 'mɑɹtˈin', 'Mellor': 'mˈɛləɹ', 'Metternich': 'mˈɛtəɹnɪk',
    'Mikaberidze': 'mˌikəbəɹˈidzə', 'Minard': 'minˈɑɹ', 'Miranda': 'məɹˈændə', 'Monsieur': 'məsjˈɜɹ', 'Mont-Saint-Jean': 'mˈOn sˈæn ʒˈɑn', 'Moravia': 'məɹˈAviə', 'Moret': 'mOɹˈA',
    'Moritz': 'mˈɔɹɪts', 'Méchain': 'mAʃˈæn', 'Nadezhda': 'nɑdˈɛʒdə', 'Nepomuk': 'nˈApOmˌʊk', 'Ney': 'nˈA', 'Niemen': 'nˈimən', 'Niethammer': 'nˈithˌɑməɹ', 'Nozy': 'nOzˈi',
    'Olbers': 'ˈOlbəɹz', 'Orinoco': 'ˌɔɹənˈOkO', 'Paley': 'pˈAli', 'Pasco': 'pˈæskO', 'Pasteur': 'pæstˈɜɹ', 'Peckham': 'pˈɛkəm', 'Penzance': 'pɛnzˈæns', 'Percier': 'pɛɹsjˈA',
    'Percy': 'pˈɜɹsi', 'Phipps': 'fˈɪps', 'Pierre-Simon': 'pjˈɛɹ simˈOn', 'Pinel': 'pinˈɛl', 'Poincaré': 'pwˌænkɑɹˈA', 'Polytechnique': 'pˌOlitɛknˈik', 'Popham': 'pˈɑpəm',
    'Portalis': 'pˌɔɹtɑlˈis', 'Pratzen': 'pɹˈɑtsən', 'Puerta': 'pwˈɛɹtə', 'Pussin': 'pusˈæn', 'Quantock': 'kwˈɑntək', 'Rahel': 'ɹˈɑhɛl', 'Reine': 'ɹˈɛn', 'Reynald': 'ɹAnˈɑld',
    'Ries': 'ɹˈis', 'Robespierre': 'ɹˈObzpjˌɛɹ', 'Rodríguez': 'ɹɑdɹˈiɡɛz', 'Rostopchin': 'ɹˌɔstəpʧˈin', 'Récamier': 'ɹˌAkɑmjˈA', 'Saint-Cloud': 'sˈæn klˈu',
    'Saint-Domingue': 'sˈæn dOmˈæŋɡ', 'Sainte-Menehould': 'sˈænt mənˈu', 'Salamanca': 'sˌæləmˈæŋkə', 'Sampson': 'sˈæmpsən', 'Sanité': 'sˌɑnitˈA', 'Scharnhorst': 'ʃˈɑɹnhɔɹst',
    'Schleiermacher': 'ʃlˈIəɹmˌɑxəɹ', 'Schroeder': 'ʃɹˈOdəɹ', 'Schäfer': 'ʃˈAfəɹ', 'Scovell': 'skOvˈɛl', 'Secher': 'səʃˈɛɹ', 'Seymour': 'sˈimɔɹ', 'Sherwood': 'ʃˈɜɹwˌʊd',
    'Simón': 'simˈOn', 'Soult': 'sˈult', 'Stefano': 'stˈɛfənO', 'Stendhal': 'stɛndˈɑl', 'Stott': 'stˈɑt', 'Sudhir': 'sudˈɪɹ', 'Sumbawa': 'sumbˈɑwə', 'Tackett': 'tˈækət',
    'Talleyrand': 'tˈæliɹˌænd', 'Talma': 'tɑlmˈɑ', 'Tambora': 'tæmbˈɔɹə', 'Thermidor': 'tˈɛɹmidˌɔɹ', 'Thomas-Alexandre': 'tOmˈɑ ˌɑlɛksˈɑndɹə', 'Thompson': 'tˈɑmpsən',
    'Tilsit': 'tˈɪlzɪt', 'Toby': 'tˈObi', 'Tolstoy': 'tˈOlstY', 'Toussaint': 'tusˈæn', 'Trafalgar': 'tɹəfˈælɡəɹ', 'Trevithick': 'tɹˈɛvəθɪk', 'Truscott': 'tɹˈʌskɑt', 'Tulard': 'tulˈɑɹ',
    'Unger': 'ˈʌŋəɹ', 'Valmy': 'vɑlmˈi', 'Varennes': 'vɑɹˈɛn', 'Varnhagen': 'vˈɑɹnhˌɑɡən', 'Vendée': 'vɑndˈA', 'Vendôme': 'vɑndˈOm', 'Vitoria': 'vɪtˈɔɹiə', 'Vivant': 'vivˈɑn',
    'Vodou': 'vˈOdu', 'Volta': 'vˈOltə', 'Walewska': 'vɑlˈɛfskə', 'Wollstonecraft': 'wˈʊlstənkɹˌæft', 'Woloch': 'wˈɔlək', 'Wordsworth': 'wˈɜɹdzwəɹθ', 'Zapperi': 'zɑpˈɛɹi',
    'Zaragoza': 'zˌɛɹəɡˈOzə', 'd’Églantine': 'dAɡlɑntˈin', 'Brian': 'bɹˈIən', 'Allen': 'ˈælən', 'Jenner': 'ʤˈɛnəɹ', 'Vilnius': 'vˈɪlniəs', 'Vivian': 'vˈɪviən',
    # Book 12
    'Abduh': 'ˈɑbdu', 'Addis Ababa': 'ˈædɪs ˈæbəbə', 'Adwa': 'ˈɑdwə', 'Ajeng': 'ˈɑʤɛŋ', 'Amharic': 'æmhˈæɹɪk', 'Ananta': 'ənˈæntə', 'Anjer': 'ˈɑnjɛɹ', 'Arles': 'ˈɑɹl',
    'Barmen': 'bˈɑɹmən', 'Batavia': 'bətˈAviə', 'Becquerel': 'bˌɛkəɹˈɛl', 'Berouw': 'bəɹˈu', 'Betong': 'bətˈɔŋ', 'Betul': 'bətˈul', 'Beyerinck': 'bˈIəɹɪŋk',
    'Bogotá': 'bˌOɡətˈɑ', 'Bohr': 'bˈɔɹ', 'Bovary': 'bˈOvəɹi', 'Brahms': 'bɹˈɑmz', 'Bunsen': 'bˈʌnsən', 'Burundi': 'bəɹˈundi', 'Canandaigua': 'kˌænəndˈAɡwə', 'Cixi': 'tsˈi ʃˈi',
    'Combahee': 'kˈʌmbi', 'Cézanne': 'sAzˈæn', 'Daguerre': 'dəɡˈɛɹ', 'Daoguang': 'dˈW ɡwˈɑŋ', 'Debussy': 'dˌɛbjusˈi', 'Dekker': 'dˈɛkəɹ', 'Diponegoro': 'dˌipOnəɡˈɔɹO',
    'Dostoevsky': 'dˌɑstəjˈɛfski', 'Douwes': 'dˈWəs', 'Dubois': 'dubwˈɑ', 'Dvořák': 'dəvˈɔɹʒæk', 'Eadweard': 'ˈɛdwəɹd', 'Eduard': 'ˈɛduˌɑɹt', 'Emmeline': 'ˈɛməlˌin',
    'Engels': 'ˈɛŋɡəlz', 'Flaubert': 'flObˈɛɹ', 'Freud': 'fɹˈYd', 'Fyodor': 'fjˈOdəɹ', 'Fyodorov': 'fjˈOdəɹˌɔf', 'Galápagos': 'ɡəlˈɑpəɡəs', 'Garibaldi': 'ɡˌæɹəbˈɔldi',
    'Giuseppe': 'ʤuzˈɛpi', 'Gogh': 'ɡˈO', 'Gogh-Bonger': 'ɡˈO bˈɔŋəɹ', 'Havelaar': 'hˈɑvəlˌɑɹ', 'Herero': 'həɹˈɛɹO', 'Hertz': 'hˈɜɹts', 'Hoek': 'hˈuk', 'Humen': 'hˈumˌʌn',
    'Hunga': 'hˈuŋə', 'Huskisson': 'hˈʌskɪsən', 'Jaurès': 'ʒOɹˈɛs', 'Jepara': 'ʤəpˈɑɹə', 'Kaluga': 'kəlˈuɡə', 'Karlsruhe': 'kˈɑɹlzɹˌuə', 'Kartini': 'kɑɹtˈini',
    'Kekulé': 'kˈAkulA', 'Kemmler': 'kˈɛmləɹ', 'Kierkegaard': 'kˈɪɹkəɡˌɑɹd', 'Kirchhoff': 'kˈɪɹkhɔf', 'Kitasato': 'kˌitəsˈɑtO', 'Koch': 'kˈOk', 'Kolletschka': 'kOlˈɛʧkə',
    'Konstantin': 'kˌɑnstəntˈin', 'Krakatoa': 'kɹˌækətˈOə', 'Lebak': 'ləbˈɑk', 'Liszt': 'lˈɪst', 'Lombok': 'lˈɑmbɑk', 'Lourdes': 'lˈʊɹd', 'Lusinga': 'lusˈiŋɡə',
    'Majerus': 'məʤˈɛɹəs', 'Malaya': 'məlˈAə', 'Marić': 'mˈɑɹɪʧ', 'Maunder': 'mˈɔndəɹ', 'Mazzini': 'mætsˈini', 'Meister': 'mˈIstəɹ', 'Mekelle': 'məkˈɛlə',
    'Mendeleev': 'mˌɛndəlˈAəf', 'Mendeleeva': 'mˌɛndəlˈAəvə', 'Menelik': 'mˈɛnəlɪk', 'Menlo': 'mˈɛnlO', 'Moltke': 'mˈOltkə', 'Moluccas': 'məlˈʌkəz', 'Monet': 'mOnˈA',
    'Montmartre': 'mˌOnmˈɑɹtɹə', 'Morel': 'məɹˈɛl', 'Morisot': 'mˌɔɹizˈO', 'Mudie': 'mjˈudi', 'Mufti': 'mˈʌfti', 'Multatuli': 'mˌʊltətˈuli', 'Muybridge': 'mˈIbɹɪʤ',
    'Mária': 'mˈɑɹiə', 'Nadar': 'nɑdˈɑɹ', 'Niels': 'nˈilz', 'Nietzsche': 'nˈiʧə', 'Nikola': 'nˈikOlə', 'Nsala': 'ənsˈɑlə', 'Omdurman': 'ˌɑmdəɹmˈæn', 'O’Donnel': 'Odˈɑnᵊl',
    'Palermo': 'pəlˈɛɹmO', 'Pankhurst': 'pˈæŋkhɜɹst', 'Pareil': 'pəɹˈɛl', 'Perkin': 'pˈɜɹkɪn', 'Planck': 'plˈɑŋk', 'Pramoedya': 'pɹɑmˈudjə', 'Princip': 'pɹˈintsip',
    'Puspawarna': 'pˌuspəwˈɑɹnə', 'Qianlong': 'ʧjˈɛn lˈɔŋ', 'Raden': 'ɹˈɑdən', 'Ristaino': 'ɹɪstˈAnO', 'Rodrigues': 'ɹədɹˈiɡəs', 'Rwanda': 'ɹuˈɑndə', 'Röntgen': 'ɹˈɛntɡən',
    'Saigō': 'sˈIɡO', 'Sarajevo': 'sˌæɹəjˈAvO', 'Sarawak': 'səɹˈɑwɑk', 'Schiaparelli': 'skˌæpəɹˈɛli', 'Schumann': 'ʃˈumɑn', 'Scutari': 'skutˈɑɹi', 'Seacole': 'sˈikOl',
    'Semmelweis': 'sˈɛməlvˌIs', 'Seurat': 'səɹˈɑ', 'Shibusawa': 'ʃˌibusˈɑwə', 'Skłodowska': 'sklədˈɔfskə', 'Stowe': 'stˈO', 'Stravinsky': 'stɹəvˈɪnski', 'Suriname': 'sˈʊɹɪnˌɑm',
    'Suttner': 'zˈʊtnəɹ', 'Søren': 'sˈɔɹən', 'Taiping': 'tˈIpˈɪŋ', 'Taytu': 'tˈItu', 'Telok': 'təlˈɔk', 'Ternate': 'təɹnˈɑtA', 'Tesla': 'tˈɛslə', 'Theo': 'tˈAO',
    'Thoreau': 'θəɹˈO', 'Tobolsk': 'təbˈɔlsk', 'Toer': 'tˈuɹ', 'Trevelyan': 'tɹɪvˈɛljən', 'Tsiolkovsky': 'tsˌiɑlkˈɔfski', 'Tsuda': 'tsˈudə', 'Tsushima': 'tsuʃˈimə',
    'Tōgō': 'tˈOɡO', 'Umeko': 'umˈAkO', 'Vail': 'vˈAl', 'Verbeek': 'vɛɹbˈAk', 'Verdi': 'vˈɛɹdi', 'Vivekananda': 'vˌivəkənˈændə', 'Vlakke': 'vlˈɑkə', 'Wagner': 'vˈɑɡnəɹ',
    'Westinghouse': 'wˈɛstɪŋhˌWs', 'Whitehouse': 'wˈIthˌWs', 'Wöhler': 'vˈɜləɹ', 'Xiuquan': 'ʃˈO ʧwˈɑn', 'Yukichi': 'jukˈiʧi', 'Zexu': 'zˈə ʃˈu', 'Zola': 'zOlˈɑ',
    'canali': 'kənˈɑli',
    # Book 13
    'Immerwahr': 'ˈɪmɚvˌɑɹ', 'Oppau': 'ˈɑpW', 'Ypres': 'ˈipɹə', 'Somme': 'sˈʌm', 'Petrograd': 'pˈɛtɹəɡɹˌæd', 'Kollontai': 'kˌɑlənˈtI', 'Eddington': 'ˈɛdɪŋtən', 'Príncipe': 'pɹˈɪnsɪpə',
    'Noether': 'nˈɜɹtəɹ', 'Solvay': 'sˈɑlvA', 'Heisenberg': 'hˈIzənbˌɜɹɡ', 'Schrödinger': 'ʃɹˈOdɪŋəɹ', 'Leavitt': 'lˈɛvɪt', 'Gandhi': 'ɡˈɑndi', 'Dandi': 'dˈɑndi', 'Sarojini Naidu': 'səɹˈOʤɪni nˈIdu',
    'Chain': 'ʧˈAn', 'Florey': 'flˈɔɹi', 'Nanjing': 'nˌɑnʤˈɪŋ', 'Rabe': 'ɹˈɑbə', 'Vautrin': 'vOtɹˈin', 'Changsha': 'ʧˌɑŋʃˈɑ', 'Kunming': 'kˌʊnmˈɪŋ', 'Meitner': 'mˈItnəɹ',
    'Hahn': 'hˈɑn', 'Szilard': 'zˈɪlɑɹd', 'Fermi': 'fˈɛɹmi', 'Auschwitz': 'ˈWʃvɪts', 'Bonhoeffer': 'bˈɑnhˌʌfəɹ', 'Oppenheimer': 'ˈɑpənhˌIməɹ', 'Hiroshima': 'hˌɪɹəʃˈimə', 'Nagasaki': 'nˌɑɡəsˈɑki',
    'Nuremberg': 'nˈʊɹəmbˌɜɹɡ', 'Hansa Mehta': 'hˈɑnsə mˈAtə', 'Peng Chun Chang': 'pˈʌŋ ʧˈʊn ʧˈɑŋ', 'Bandung': 'bˈɑndʊŋ', 'Sukarno': 'sukˈɑɹnO', 'Nehru': 'nˈAɹu', 'Nkrumah': 'ənkɹˈumə', 'Zhou Enlai': 'ʤˈO ˌɛnlˈI',
    'Borlaug': 'bˈɔɹlɔɡ', 'Swaminathan': 'swˌɑminˈɑtən', 'Khrushchev': 'kɹˈusʧɔf', 'Arkhipov': 'ɑɹkˈipəf', 'Savitsky': 'səvˈɪtski', 'Beauvoir': 'bOvwˈɑɹ', 'Sartre': 'sˈɑɹtɹə', 'Camus': 'kæmˈu',
    'Maathai': 'mɑtˈI', 'Korolev': 'kəɹˈɑljəf', 'Gagarin': 'ɡəɡˈɑɹɪn',
    'Keynes': 'kˈAnz', 'Geiger': 'ɡˈIɡəɹ', 'Lise': 'lˈizə', 'Göttingen': 'ɡˈʌtɪŋən', 'Lviv': 'ləvˈiv', 'Lwów': 'ləvˈuf', 'Janusz': 'jˈɑnʊʃ', 'Korczak': 'kˈɔɹʧɑk',
    'Dietrich': 'dˈitɹɪk', 'Wernher': 'vˈɛɹnəɹ', 'Werner': 'vˈɛɹnəɹ', 'Dorothea Lange': 'dˌɔɹəθˈiə lˈæŋ', 'Duchamp': 'duʃˈɑmp', 'Käthe': 'kˈAtə', 'Kollwitz': 'kˈɔlvɪts', 'Ambedkar': 'ɑmbˈAdkɑɹ',
    'Bhimrao': 'bˈimɹW', 'Mridula': 'mɹɪdˈulə', 'Sarabhai': 'sˈɑɹəbI', 'Zyklon': 'zˈIklɑn', 'Wannsee': 'vˈɑnzA', 'Sergei': 'sɛɹɡˈA', 'Guernica': 'ɡwˈɛɹnɪkə', 'Khudadad': 'xˈudədˌæd',
    'Sicheng': 'sˌiʧˈʌŋ', 'Huiyin': 'hwˌAˈin', 'Xun': 'ʃˈun', 'Huda': 'hˈudə', 'Shaarawi': 'ʃɑˈɹɑwi', 'Vasily': 'vəsˈili', 'Majdanek': 'mIdˈɑnɛk', 'Belzec': 'bˈɛlʒɛts',
    'Chelmno': 'xˈɛlmnO', 'Dharasana': 'dˌɑɹəsˈɑnə', 'Kokura': 'kˈOkʊɹə', 'Inazuka': 'ˌinəzˈukə', 'Braque': 'bɹˈɑk', 'Laissez-faire': 'lˌAsAfˈɛɹ', 'Laissez-Faire': 'lˌAsAfˈɛɹ', 'Wangari': 'wɑŋɡˈɑɹi',
    'Katyn': 'kətˈin', 'Chambon': 'ʃɑmbˈɔn', 'Broglie': 'bɹˈOɡli', 'Fatmawati': 'fˌɑtməwˈɑti', 'Setsuko': 'sˈɛtskO', 'Sasaki': 'sɑsˈɑki', 'Jawaharlal': 'ʤəwˈɑhəɹlˌɑl', 'Mohandas': 'mOhˈɑndɑs',
    'Hersch': 'hˈɜɹʃ', 'Lauterpacht': 'lˈWtəɹpˌɑkt', 'Berggolts': 'bˈɛɹɡɔlts', 'Sanger': 'sˈæŋəɹ', 'Ferencz': 'fəɹˈɛnts', 'Babyn Yar': 'bˈɑbɪn jˈɑɹ', 'Hollebeke': 'hˈɔləbˌAkə', 'Yom Kippur': 'jˌɑm kɪpˈʊɹ',
    # Book 14
    'Turing': 'tˈʊɹɪŋ', 'Turing’s': 'tˈʊɹɪŋz', 'Bletchley': 'blˈɛʧli', 'ENIAC': 'ˈɛniˌæk', 'ENIAC’s': 'ˈɛniˌæks', 'Rejewski': 'ɹAˈɛfski', 'Różycki': 'ɹuʒˈɪtski', 'Zygalski': 'zɪɡˈɑlski',
    'Welchman': 'wˈɛlʧmən', 'Klára': 'klˈɑɹə', 'Dán': 'dˈɑn', 'Neumann': 'nˈYmɑn', 'Marlyn': 'mˈɑɹlɪn', 'Wescoff': 'wˈɛskɔf', 'Lichterman': 'lˈɪktəɹmən', 'Holberton': 'hˈOlbəɹtən',
    'McNulty': 'məknˈʌlti', 'Bilas': 'bˈIləs', 'Bartik': 'bˈɑɹtɪk', 'Kleiman': 'klˈImən', 'COBOL': 'kˈObɔl', 'Bardeen': 'bɑɹdˈin', 'Brattain': 'bɹˈætᵊn', 'Noyce': 'nˈYs',
    'Atalla': 'ətˈɑlə', 'Kahng': 'kˈɑŋ', 'Navajo': 'nˈævəhˌO', 'Riordan': 'ɹˈɪɹdᵊn', 'Hoddeson': 'hˈɑdəsən', 'Boole': 'bˈul', 'Minsky': 'mˈɪnski', 'Weizenbaum': 'wˈIzᵊnbˌWm',
    'Rosenblatt': 'ɹˈOzᵊnblˌæt', 'Papert': 'pˈæpəɹt', 'Lighthill': 'lˈIthˌɪl', 'McCorduck': 'məkˈɔɹdək', 'Hopfield': 'hˈɑpfild', 'Kasparov': 'kæspˈɑɹɔf', 'AlphaFold': 'ˈælfəfˌOld', 'Tantlinger': 'tˈæntlɪŋəɹ',
    'Bremerhaven': 'bɹˈAməɹhˌɑfən', 'Mauna': 'mˈWnə', 'Loa': 'lˈOə', 'Weart': 'wˈɪɹt', 'Molina': 'mOlˈinə', 'Rowland': 'ɹˈOlənd', 'Licklider': 'lˈɪklIdəɹ', 'Baran': 'bˈæɹən',
    'Pouzin': 'puzˈæn', 'Cyclades': 'sˈɪklədˌiz', 'Cerf': 'sˈɜɹf', 'Kahn': 'kˈɑn', 'Hafner': 'hˈæfnəɹ', 'Postel': 'pəstˈɛl', 'Feinler': 'fˈInləɹ', 'Moog': 'mˈOɡ',
    'Moog’s': 'mˈOɡz', 'Baer': 'bˈɛɹ', 'Pajitnov': 'pˈæʤɪtnˌɔf', 'Tetris': 'tˈɛtɹɪs', 'Kakehashi': 'kˌɑkəhˈɑʃi', 'Ikutaro': 'ˌikutˈɑɹO', 'Iwatani': 'ˌiwətˈɑni', 'Toru': 'tˈOɹu',
    'Kool': 'kˈul', 'Herc': 'hˈɜɹk', 'MIDI': 'mˈɪdi', 'Derbyshire': 'dˈɑɹbiʃəɹ', 'Pinch': 'pˈɪnʧ', 'Trocco': 'tɹˈɑkO', 'Foege': 'fˈAɡi', 'Foege’s': 'fˈAɡiz',
    'Maalin': 'mɑlˈin', 'Ali Maow Maalin': 'ˈɑli mˈW mɑlˈin', 'Maow': 'mˈW', 'Merca': 'mˈɛɹkə', 'Rahima': 'ɹəhˈimə', 'Banu': 'bˈɑnu', 'Barré-Sinoussi': 'bɑɹˈA sˌinusˈi', 'Montagnier': 'mˌOntɑnjˈA',
    'Hamied': 'hɑmˈid', 'Hamied’s': 'hɑmˈidz', 'Achmat': 'ˈɑkmɑt', 'Zackie': 'zˈæki', 'UNAIDS': 'jˌuˈAdz', 'Altair': 'æltˈɛɹ', 'Wozniak': 'wˈɑzniˌæk', 'Hiltzik': 'hˈɪltsɪk',
    'Goldberg': 'ɡˈOldbɜɹɡ', 'Kare': 'kˈɛɹ', 'Xerox': 'zˈɪɹɑks', 'VisiCalc': 'vˈɪzikˌælk', 'Diffie': 'dˈɪfi', 'Merkle': 'mˈɜɹkᵊl', 'Rivest': 'ɹɪvˈɛst', 'Shamir': 'ʃəmˈɪɹ',
    'Adleman': 'ˈAdᵊlmən', 'Zimmermann': 'zˈɪməɹmən', 'Nakamoto': 'nˌɑkəmˈOtO', 'Satoshi': 'sətˈOʃi', 'Shor': 'ʃˈɔɹ', 'Druyan': 'dɹˈuyən', 'Sagan': 'sˈAɡən', 'Flandro': 'flˈændɹO',
    'Uranus': 'jˈʊɹənəs', 'Europa': 'jʊɹˈOpə', 'gamelan': 'ɡˈæməlˌɑn', 'Deng': 'dˈʌŋ', 'Deng’s': 'dˈʌŋz', 'Xiaoping': 'ʃˌWpˈɪŋ', 'Mao Zedong': 'mˈW dzədˈʊŋ', 'Zedong': 'dzədˈʊŋ',
    'Xiaogang': 'ʃˌWɡˈɑŋ', 'Shenzhen': 'ʃˌʌnʤˈʌn', 'Anhui': 'ˌɑnhwˈA', 'Hongchang': 'hˌʊŋʧˈɑŋ', 'Yan': 'jˈɛn', 'Vogel': 'vˈOɡᵊl', 'Dikötter': 'dˈikʌtəɹ', 'Ningbo': 'nˌɪŋbˈO',
    'Peking': 'pˌAkˈɪŋ', 'Sichuan': 'sˌɪʧwˈɑn', 'Petrov': 'pˈɛtɹɔf', 'Petrov’s': 'pˈɛtɹɔfs', 'Stanislav': 'stˈænɪslˌɑf', 'Andropov': 'ændɹˈOpɔf', 'Gorbachev': 'ɡˈɔɹbəʧˌɔf', 'Chernobyl': 'ʧəɹnˈObᵊl',
    'SIPRI': 'sˈɪpɹi', 'Schlosser': 'ʃlˈɔsəɹ', 'Hsinchu': 'ʃˌɪnʧˈu', 'Taipei': 'tˌIpˈA', 'Yun’s': 'jˈunz', 'Nvidia': 'ɛnvˈɪdiə', 'Nvidia’s': 'ɛnvˈɪdiəz', 'Mead': 'mˈid',
    'Schabowski': 'ʃəbˈɔfski', 'Jäger': 'jˈAɡəɹ', 'Harald': 'hˈɑɹɑlt', 'Bornholmer': 'bˈɔɹnhˌOlməɹ', 'Straße': 'ʃtɹˈɑsə', 'Wałęsa': 'vəwˈɛnsə', 'Lech': 'lˈɛk', 'Walentynowicz': 'vˌɑlɛntinˈOvɪʧ',
    'Gdańsk': 'ɡədˈInsk', 'Václav': 'vˈɑtslɑf', 'Havel': 'hˈɑvᵊl', 'Srebrenica': 'sɹˌɛbɹənˈitsə', 'Sarotte': 'səɹˈɑt', 'Kotkin': 'kˈɑtkɪn', 'Judt': 'ʤˈʌt', 'Berners-Lee': 'bˈɜɹnəɹz lˈi',
    'Berners-Lee’s': 'bˈɜɹnəɹz lˈiz', 'Cailliau': 'kˌIˈO', 'CERN': 'sˈɜɹn', 'Gillies': 'ɡˈɪliz', 'Swartz': 'swˈɔɹts', 'Mandela': 'mændˈɛlə', 'de Klerk': 'də klˈɛɹk', 'Klerk': 'klˈɛɹk',
    'Hani': 'hˈɑni', 'Tutu': 'tˈutu', 'Tutu’s': 'tˈutuz', 'Krog': 'kɹˈɔk', 'Antjie': 'ˈɑnʧi', 'Ramaphosa': 'ɹˌɑməpˈOzə', 'Khampepe': 'kɑmpˈApA', 'Sisi': 'sˈisi',
    'Tutsi': 'tˈutsi', 'ubuntu': 'ʊbˈʊntu', 'Afrikaner': 'ˌæfɹɪkˈɑnəɹ', 'Pretoria': 'pɹɪtˈɔɹiə', 'Sulston': 'sˈʌlstən', 'Venter': 'vˈɛntəɹ', 'Doudna': 'dˈWdnə', 'Emmanuelle': 'ɪmˌænjuˈɛl',
    'Shreeve': 'ʃɹˈiv', 'Suharto': 'suhˈɑɹtO', 'Trisakti': 'tɹisˈɑkti', 'Habibie': 'hɑbˈibi', 'Wahid': 'wˈɑhɪd', 'Abdurrahman': 'ˌɑbdʊɹɹˈɑkmɑn', 'Wiji': 'wˈiʤi', 'Thukul': 'tˈukʊl',
    'Peringatan': 'pˌɛɹɪŋˈɑtɑn', 'Sumarsih': 'sumˈɑɹsi', 'Wawan': 'wˈɑwɑn', 'Kamisan': 'kɑmˈisɑn', 'Prabowo': 'pɹɑbˈOwO', 'Subianto': 'subiˈɑntO', 'Aceh': 'ˈɑʧA', 'Aspinall': 'ˈæspɪnˌɔl',
    'Pisani': 'pɪzˈɑni', 'Tooze': 'tˈuz', 'Yogyakarta': 'jˌOɡjəkˈɑɹtə', 'rupiah': 'ɹupˈiə', 'Rubin': 'ɹˈubɪn', 'Queloz': 'kəlˈO', 'Didier': 'didiˈA', 'Wolszczan': 'vˈOlʃʧɑn',
    'Aleksander': 'ˌælɪksˈændəɹ', 'Higgs': 'hˈɪɡz', 'Torvalds': 'tˈɔɹvɔldz', 'Linus': 'lˈinəs', 'Linux': 'lˈɪnəks', 'Stallman': 'stˈɔlmən', 'Brin': 'bɹˈɪn', 'Sergey': 'sˈɛɹɡA',
    'Tallinn': 'tˈɑlɪn', 'GNU': 'ɡnˈu', 'Zuboff': 'zˈubɔf', 'M-Pesa': 'ˈɛm pˈɛsə', 'Safaricom': 'səfˈɑɹikˌɑm', 'Okolloh': 'OkˈOlO', 'Ory': 'ˈɔɹi', 'Ushahidi': 'ˌuʃəhˈidi',
    'Bouazizi': 'bˌuəzˈizi', 'Sidi': 'sˈidi', 'Bouzid': 'buzˈid', 'Asmaa': 'ɑsmˈɑ', 'Mahfouz': 'mɑfˈuz', 'Tufekci': 'tufˈɛkʧi', 'Suri': 'sˈʊɹi', 'Nairobi': 'nIɹˈObi',
    'Alaman': 'ˈɑləmən',
    'Kilby': 'kˈɪlbi', 'Engelbart': 'ˈɛŋɡəlbˌɑɹt', 'Imperva': 'ɪmpˈɜɹvə', 'Malte': 'mˈɑltə', 'Vannevar': 'vənˈivɑɹ', 'Jerzy': 'jˈɛʒi', 'lawan': 'lˈɑwɑn', 'Führer': 'fjˈʊɹəɹ',
    'Betty': 'bˈɛTi', 'Mary-Claire': 'mˌɛɹi klˈɛɹ',
    # Book 15
    'Acemoglu': 'ˌæʤəmˈOɡlu', 'Affan': 'ˈɑfɑn', 'Kurniawan': 'kʊɹnjˈɑwɑn', 'Alicante': 'ˌælɪkˈænti', 'Alon': 'əlˈOn', 'Levent': 'ləvˈɛnt', 'Amelina': 'ˌɑməlˈinə', 'Amini': 'əmˈini', 'Mahsa': 'mˈɑsə', 'Anishinaabe': 'ˌɑnɪʃɪnˈɑbA', 'Arvind': 'ˈɑɹvɪnd', 'Narayanan': 'nəɹˈInən', 'Sayash': 'sˈIəʃ', 'Kapoor': 'kəpˈʊɹ', 'Ashish': 'ɑʃˈiʃ', 'Vaswani': 'vɑswˈɑni', 'Bahdanau': 'bɑdənˈW', 'Dzmitry': 'dəmˈitɹi', 'Baiq': 'bˈIk', 'Nuril': 'nˈʊɹɪl', 'Batak': 'bˈɑtɑk', 'Bengio': 'bˈɛnʤiˌO', 'Yoshua': 'jˈɑʃuə', 'Be’eri': 'biˈɛɹi', 'Bhinneka': 'bɪnˈAkə', 'Bugis': 'bˈuɡɪs', 'Bucha': 'bˈuʧə', 'Buolamwini': 'bwˌɑləmwˈini', 'Brynjolfsson': 'bɹˈɪnjəlfsən', 'Cahyawijaya': 'ʧəhjˌɑwɪʤˈIə', 'Emmanuelle': 'ɪmˌænjuˈɛl', 'Doudna': 'dˈWdnə', 'Chengdu': 'ʧˌʌŋdˈu', 'Cullors': 'kˈʌləɹz', 'Patrisse': 'pətɹˈis', 'DeepSeek': 'dˈip sˌik', 'Demis': 'dˈɛmɪs', 'Hassabis': 'həsˈɑbɪs', 'Diffie': 'dˈɪfi', 'Ditzingen': 'dˈɪtsɪŋən', 'Oberkochen': 'ˈObəɹkˌɔxᵊn', 'Veldhoven': 'vˈɛltOvən', 'Eindhoven': 'ˈIntOvən', 'Donbas': 'dɑnbˈæs', 'Eldagsen': 'ˈɛldɑksən', 'Erdős': 'ˈɛɹdɪʃ', 'Fei-Fei': 'fˈA fˌA', 'Figueres': 'fiɡˈɛɹəs', 'Christiana': 'kɹˌɪstiˈɑnə', 'Garza': 'ɡˈɑɹzə', 'Gebru': 'ɡˈɛbɹu', 'Timnit': 'tˈɪmnit', 'Tarana': 'təɹˈɑnə', 'Gowers': 'ɡˈWəɹz', 'Greta': 'ɡɹˈɛtə', 'Thunberg': 'tˈunbɜɹɡ', 'Guayaquil': 'ɡwˌIəkˈil', 'Kourou': 'kuɹˈu', 'Hangzhou': 'hˌɑŋʤˈO', 'Hao': 'hˈW', 'Hinton': 'hˈɪntᵊn', 'Hijink': 'hˈIɪŋk', 'Hsinchu': 'ʃˌɪnʧˈu', 'Huang': 'hwˈɑŋ',
    'Ilham': 'ɪlhˈɑm', 'Tohti': 'tˈOti', 'Ilya': 'ˈɪljə', 'Sutskever': 'sˈʊtskəvəɹ', 'Illia': 'ˈɪljə', 'Polosukhin': 'pˌɑləsˈukɪn', 'Izium': 'ɪzjˈum', 'Jiankui': 'ʤjˌɛnkwˈA', 'Jumper': 'ʤˈʌmpəɹ', 'Karikó': 'kˈɑɹɪkO', 'Katalin': 'kˈɑtɑlˌɪn', 'Kediri': 'kədˈɪɹi', 'Keoni': 'kiˈOni', 'Mahelona': 'mˌɑhəlˈOnə', 'Khalidi': 'xˈɑlɪdi', 'Kramatorsk': 'kɹˌɑmətˈɔɹsk', 'Krizhevsky': 'kɹɪʒˈɛfski', 'Kromo': 'kɹˈOmO', 'Kyiv': 'kˈiv', 'LeCun': 'ləkˈʌn', 'Yann': 'jˈɑn', 'Levinthal': 'lˈɛvɪntɑl', 'Liang': 'ljˈɑŋ', 'Wenfeng': 'wˌʌnfˈʌŋ', 'Li Wenliang': 'lˈi wˌʌnljˈɑŋ', 'Llion': 'lˈiən', 'Lviv': 'ləvˈiv', 'Māori': 'mˈWɹi', 'Mainz': 'mˈInts', 'Mariupol': 'mˌɑɹiˈupəl', 'Masakhane': 'mˌɑsəkˈɑnA', 'Mauna': 'mˈWnə', 'Mpu': 'əmpˈu', 'Tantular': 'tˈɑntulɑɹ', 'Sutasoma': 'sˌutəsˈOmə', 'Musunuru': 'mˌusənˈʊɹu', 'Nairobi': 'nIɹˈObi', 'Nekoto': 'nɛkˈOtO', 'Nemet': 'nˈɛmət', 'Nvidia': 'ɛnvˈɪdiə', 'Olah': 'ˈOlə', 'Perrigo': 'pˈɛɹɪɡO', 'Perutz': 'pəɹˈuts', 'Plokhy': 'plˈOxi', 'Poitras': 'pˈYtɹəs', 'Purwarianti': 'pˌʊɹwɑɹiˈɑnti', 'Ayu': 'ˈɑju', 'Rajab': 'ɹˈɑʤəb', 'Hind': 'hˈɪnd', 'Rakhine': 'ɹəkˈIn', 'Ressa': 'ɹˈɛsə', 'Bernhard': 'bˈɛɹnhɑɹt', 'Sahabat-AI': 'sˈɑhɑbˌɑt ˌAˈI', 'Sama': 'sˈɑmə', 'Sedol': 'sˈAdɑl', 'Seo': 'sˈʌ', 'Ji-hyun': 'ʤˌihjˈʌn', 'Shazeer': 'ʃəzˈɪɹ', 'Noam': 'nˈOəm', 'Shenzhen': 'ʃˌʌnʤˈʌn', 'Smil': 'smˈɪl', 'Sundanese': 'sˌʌndənˈiz', 'Tainan': 'tˌInˈɑn', 'Te Hiku': 'tˌA hˈiku',
    'Tsiolkovsky’s': 'tsjɔlkˈɔfskiz', 'Türeci': 'tˈʊɹəʤi', 'Özlem': 'ˈʊzlɛm', 'Uğur': 'ˈuʊɹ', 'Şahin': 'ʃɑhˈin', 'Uruk': 'ˈuɹʊk', 'Uszkoreit': 'ˈuskɔɹIt', 'Jakob Uszkoreit': 'jˈɑkɔb ˈuskɔɹIt', 'Uyghur': 'wˈiɡʊɹ', 'Uyghurs': 'wˈiɡʊɹz', 'Vosoughi': 'vəsˈuɡi', 'Weissman': 'wˈIsmən', 'Weizenbaum': 'wˈIzənbWm', 'Wuhan': 'wˌuhˈɑn', 'Xinjiang': 'ʃˌɪnʤjˈɑŋ', 'Yongzhen': 'jˌʊŋʤˈʌn', 'Yudkowsky': 'jʊdkˈWski', 'Zhang': 'ʤˈɑŋ', 'Zuboff': 'zˈubɔf', 'Łukasz': 'wˈukɑʃ', 'Kaiser': 'kˈIzəɹ', 'isiZulu': 'ˌɪsizˈulu', 'MoM-z14': 'mˈɑm zˌi fɔɹtˈin', 'SEA-LION': 'sˈi lˌIən',
    'Reitze': 'ɹˈItsə', 'Mojica': 'mOhˈikə', 'Umeå': 'ˈuməˌO', 'Drago': 'dɹˈɑɡO', 'Jani': 'jˈɑni', 'Zheng': 'ʤˈʌŋ', 'Feng': 'fˈʌŋ', 'Moura': 'mˈOɹə',
    'tunggal': 'tˈuŋɡɑl', 'pesantren': 'pəsˈɑntɹən', 'labora': 'ləbˈɔɹə', 'Haugen': 'hˈWɡən', 'Loew': 'lˈO',
    'y cn rd ths': 'ju kæn ɹˈid ðˈɪs',
    'Jhang': 'ʤˈʌŋ', 'Khomeini': 'xOmAnˈi', 'Ruhollah': 'ɹˌuhOlˈɑ', 'Kulthum': 'kʊlθˈum', 'Umm': 'ˈʊm', 'Mirzakhani': 'mˌɪɹzəxˈɑni', 'Mustafa': 'mˈustəfə', 'Kemal': 'kəmˈɑl',
    'Rifa’a': 'ɹɪfˈɑɑ', 'al-Tahtawi': 'æl tɑtˈɑwi', 'Abdelkader': 'ˌɑbdɛl kˈɑdɪɹ', 'Abdus': 'ˈɑbdʊs', 'Salam': 'səlˈɑm', 'Zafrulla': 'zəfɹˈʊlə', 'Yaghi': 'jˈɑɡi', 'Yunus': 'jˈunʊs',
    'Satyarthi': 'sətjˈɑɹti', 'Fazlur': 'fˈɑzlʊɹ', 'Yousafzai': 'jˈusəfzˌI',
}
# A name in the list keeps its sound when it owns something.
SAY |= {k + '’s': v + ('ᵻz' if v[-1] in 'szʃʧʤ' else 's' if v[-1] in 'ptkfθ' else 'z') for k, v in list(SAY.items()) if '’' not in k}
# All names in one pass, the longest first, so that no name is marked again inside a longer one.
NAMES = re.compile(r'(?<![\w\[-])(?:' + '|'.join(map(re.escape, sorted(SAY, key=len, reverse=True))) + r')(?![\w\]-])')
# The page uses British spelling and the voice is American.
SPELL = {'metres': 'meters', 'labour': 'labor', 'Labour': 'Labor', 'labourers': 'laborers', 'travellers': 'travelers', 'sceptics': 'skeptics',
         'saltpetre': 'saltpeter', 'theatre': 'theater', 'honoured': 'honored', 'quarrelled': 'quarreled', 'practised': 'practiced', 'labelled': 'labeled', 'colour': 'color', 'Colour': 'Color', 'honour': 'honor', 'Honour': 'Honor', 'harbour': 'harbor', 'neighbours': 'neighbors', 'neighbour': 'neighbor', 'neighbouring': 'neighboring', 'armour': 'armor', 'favour': 'favor', 'centre': 'center', 'sulphur': 'sulfur', 'mould': 'mold', 'mouldings': 'moldings', 'thraldom': 'thralldom', 'traveller': 'traveler', 'cancelled': 'canceled', 'grey': 'gray', 'judgement': 'judgment', 'ploughs': 'plows', 'plough': 'plow', 'ploughed': 'plowed', 'behaviour': 'behavior', 'honoured': 'honored', 'humour': 'humor', 'rumour': 'rumor', 'rumours': 'rumors', 'harbours': 'harbors',
         'centimetres': 'centimeters', 'kilometres': 'kilometers', 'travelling': 'traveling', 'travelled': 'traveled', 'drily': 'dryly',
         'splendour': 'splendor', 'lustre': 'luster', 'litre': 'liter', 'metre': 'meter', 'worshipper': 'worshiper', 'practise': 'practice',
         'coloured': 'colored', 'colours': 'colors', 'favourite': 'favorite', 'theatres': 'theaters', 'honours': 'honors', 'armoured': 'armored', 'tumour': 'tumor', 'neighbourhood': 'neighborhood', 'succour': 'succor', 'spiralling': 'spiraling', 'modelling': 'modeling',
         'behaviour': 'behavior', 'rumour': 'rumor', 'favour': 'favor', 'harbours': 'harbors', 'parlour': 'parlor', 'millimetre': 'millimeter', 'tunnelled': 'tunneled', 'catalogue': 'catalog', 'sea-shore': 'seashore'}


def year(n):
    n = int(n); hi, lo = divmod(n, 100); w = num2words
    if hi % 10 == 0 and lo < 10: return w(hi * 100) + (' ' + w(lo) if lo else '')
    return w(hi) + (' hundred' if lo == 0 else f' oh {w(lo)}' if lo < 10 else ' ' + w(lo))


# 'Julius II' is read as 'Julius the second'.
RULER = dict(zip('I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XXIII'.split(), 'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth twenty-third'.split()))


def plain(text):
    text = re.sub(r'\b(Pius|Julius|Leo|Sixtus|Nicholas|Alexander|Clement|Gregory|Benedict|Martin|Innocent|Calixtus|Joanna|Charles|Edward|Henry|Louis|Mehmed|Constantine|Bayezid|Paul|Ivan|Christian|Philip|Urban|James|Elizabeth|Mary|Catherine|Frederick|George|Joseph|Peter|John|Ahmed|Leopold) ([IVX]+)\b', lambda m: f'{m[1]} the {RULER[m[2]]}', text)
    text = text.replace('Francis I ', 'Francis the first ').replace('Afonso I ', 'Afonso the first ')
    text = re.sub(r'\bc\. (?=\d|AD)', 'about ', text)
    text = re.sub(r'\b8th c\.', 'eighth century', text).replace('Tomb I ', 'Tomb One ')
    text = re.sub(r'\b(\d+):(\d+)\b', r'chapter \1, verse \2', text)
    text = text.replace('contact speculation', 'contact. This part is speculation')
    text = re.sub(r'\bAD (\d+)', lambda m: 'A.D. ' + year(m[1]), text)
    text = re.sub(r'\b(\d\d)(\d)0s\b', lambda m: f'{num2words(int(m[1]))} ' + ('hundreds' if m[2] == '0' else num2words(int(m[2] + '0'))[:-1] + 'ies'), text)
    text = re.sub(r'(?<![\d,.])[1-9]\d{3}(?![\d,]\d|\d)', lambda m: year(m[0]), text)
    text = re.sub(r'(?<![\d,])(\d{3}) BC\b', lambda m: year(m[1]) + ' BC', text)
    text = re.sub(r'\bBC\b\.?', 'B.C.', text)
    # Early years with no AD beside them, such as 'in 361', 'between 602 and 628' or 'the 850s'.
    text = re.sub(r'\b(\d)(\d0)s\b', lambda m: f'{num2words(int(m[1]))} {num2words(int(m[2]))[:-1]}ies', text)
    text = re.sub(r'\b(([Bb]etween|[Aa]round) \d{3}) and (\d{3})\b', lambda m: f'{m[1]} and {year(m[3])}', text)
    text = re.sub(r'\b([Ii]n|[Bb]y|[Ff]rom|[Aa]fter|[Aa]round|[Bb]etween|June|December|of) (\d{3})\b(?!,\d|\.\d| [a-z]+s\b)', lambda m: f'{m[1]} {year(m[2])}', text)
    for a, b in SPELL.items(): text = re.sub(rf'\b{a}\b', b, text)
    # Longest names first, so a possessive wins over the bare name.
    text = NAMES.sub(lambda m: f'[{m[0]}](/{SAY[m[0]]}/)', text)
    text = text.replace('’', "'").strip()
    return text if text[-1] in '.?!' else text + '.'


def segments(items):
    """Joins each heading to the passage after it, so the voice reads them in one breath."""
    out, i = [], 0
    while i < len(items):
        tag, text = items[i]
        if tag[:2] in ('H2', 'H3', 'DT') and i + 1 < len(items): out.append(('read', [i, i + 1])); i += 2
        else: out.append(('quote' if tag.startswith('BLOCKQUOTE') else 'read', [i])); i += 1
    return out


class Voice:
    def __init__(self, model, folder):
        o = ort.SessionOptions(); o.intra_op_num_threads = 1; o.inter_op_num_threads = 1
        self.run = ort.InferenceSession(model, o, providers=['CPUExecutionProvider'])
        self.style = {k: np.fromfile(f'{folder}/{v}.bin', np.float32).reshape(-1, 1, 256) for k, v in {'read': 'af_heart', 'quote': 'am_michael'}.items()}
        self.g2p = en.G2P(trf=False, british=False, fallback=espeak.EspeakFallback(british=False))

    def say(self, who, text, speed):
        ph = self.g2p(plain(text))[0]
        ids = [VOCAB[c] for c in ph if c in VOCAB]
        if len(ids) > 480:      # longer than the model can hold in one breath: split at the middle sentence
            parts = re.split(r'(?<=[.?!]) ', text); half = min(range(1, len(parts)), key=lambda i: abs(len(' '.join(parts[:i])) - len(text) / 2))
            (a, pa), (b, pb) = self.say(who, ' '.join(parts[:half]), speed), self.say(who, ' '.join(parts[half:]), speed)
            return np.concatenate([a, np.zeros(int(RATE * .3), np.float32), b]), pa + ' ' + pb
        feeds = {'input_ids': np.array([[0, *ids, 0]], np.int64), 'style': self.style[who][len(ids)], 'speed': np.array([speed], np.float32)}
        a = self.run.run(None, feeds)[0].reshape(-1)
        loud = np.flatnonzero(np.abs(a) > .006)
        a = a[max(0, loud[0] - 900):loud[-1] + 2400].copy()
        a[:240] *= np.linspace(0, 1, 240); a[-1200:] *= np.linspace(1, 0, 1200)
        return a, ph


# Filled from vocab.json, Kokoro's published symbol table.
VOCAB = {}


def main():
    model, folder, text, out, *only = sys.argv[1:]
    VOCAB.update(json.load(open(f'{folder}/vocab.json')))
    voice = Voice(model, folder)
    for id, items in json.load(open(text)).items():
        if only and id not in only: continue
        audio, cues, t = [], [], .25
        audio.append(np.zeros(int(RATE * t), np.float32))
        segs = segments(items)
        for n, (who, idx) in enumerate(segs):
            words = ' '.join(items[i][1] if re.search(r'[.?!]$', items[i][1]) else items[i][1] + '.' for i in idx)
            a, ph = voice.say(who, words, .88 if who == 'quote' else .94)
            if who == 'quote': gap = .55
            else: gap = 1.1 if n == 0 else .85
            cues.append([round(t, 2), idx[0], len(idx)])
            audio += [a, np.zeros(int(RATE * gap), np.float32)]; t += len(a) / RATE + gap
            print(id, idx, ph, flush=True)
        sf.write(f'{out}/{id}.wav', np.concatenate(audio), RATE)
        json.dump(cues, open(f'{out}/{id}.json', 'w'))


if __name__ == '__main__': main()
