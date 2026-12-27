#!/bin/sh
# Masters the narration and lists where each passage starts.
# Usage: sh tools/audio/make.sh <folder of narration .wav and .json files> [book number]
# The full recipe is in guide/audio.md.
set -e
out="$(dirname "$0")/../../docs/assets/audio"
[ "${2:-1}" = 1 ] || out="$out/$2"
mkdir -p "$out"
for f in "$1"/*.wav; do
  id=$(basename "$f" .wav)
  [ -f "$1/$id.json" ] || continue
  sh "$(dirname "$0")/encode.sh" voice "$f" "$out/$id-voice.m4a"
done
node -e '
const fs = require("fs"), [dir, out] = process.argv.slice(1), all = {};
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".wav"))) {
  const id = f.slice(0, -4), cues = `${dir}/${id}.json`;
  if (fs.existsSync(cues)) all[id] = {seconds: Math.round((fs.statSync(`${dir}/${f}`).size - 44) / 48000), cues: JSON.parse(fs.readFileSync(cues))};
}
fs.writeFileSync(`${out}/voice.json`, JSON.stringify(all));
' "$1" "$out"
