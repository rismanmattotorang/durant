"""Records the narration for Book 1.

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
}
# The page uses British spelling and the voice is American.
SPELL = {'metres': 'meters', 'labour': 'labor', 'Labour': 'Labor', 'labourers': 'laborers', 'travellers': 'travelers', 'sceptics': 'skeptics',
         'saltpetre': 'saltpeter', 'theatre': 'theater', 'honoured': 'honored', 'quarrelled': 'quarreled', 'practised': 'practiced', 'labelled': 'labeled'}


def year(n):
    n = int(n); hi, lo = divmod(n, 100); w = num2words
    if hi % 10 == 0 and lo < 10: return w(hi * 100) + (' ' + w(lo) if lo else '')
    return w(hi) + (' hundred' if lo == 0 else f' oh {w(lo)}' if lo < 10 else ' ' + w(lo))


def plain(text):
    text = re.sub(r'\b(\d+):(\d+)\b', r'chapter \1, verse \2', text)
    text = text.replace('contact speculation', 'contact. This part is speculation')
    text = re.sub(r'\bAD (\d+)', lambda m: 'A.D. ' + year(m[1]), text)
    text = re.sub(r'\b(\d\d)(\d)0s\b', lambda m: f'{num2words(int(m[1]))} ' + ('hundreds' if m[2] == '0' else num2words(int(m[2] + '0'))[:-1] + 'ies'), text)
    text = re.sub(r'(?<![\d,.])[1-9]\d{3}(?![\d,]\d|\d)', lambda m: year(m[0]), text)
    text = re.sub(r'(?<![\d,])(\d{3}) BC\b', lambda m: year(m[1]) + ' BC', text)
    text = re.sub(r'\bBC\b\.?', 'B.C.', text)
    for a, b in SPELL.items(): text = re.sub(rf'\b{a}\b', b, text)
    # Longest names first, so a possessive wins over the bare name.
    for a in sorted(SAY, key=len, reverse=True): text = re.sub(rf'(?<![\w\[-]){re.escape(a)}(?![\w\]-])', f'[{a}](/{SAY[a]}/)', text)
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
