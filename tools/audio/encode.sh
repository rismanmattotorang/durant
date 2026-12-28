#!/bin/sh
# Masters one .wav and packs it as a small .m4a.
# Usage: sh tools/audio/encode.sh voice|music|touch <in.wav> <out.m4a>
# All fifteen books must fit in GitHub Pages’ limit of 1 GB, so one book’s sound should stay near 50 MB.
# The rates were chosen with ViSQOL, a listening model. Below them the music starts to lose quality, and above them nothing is gained.
# Uses the Fraunhofer AAC encoder (Ubuntu: apt install fdkaac), which stays clean at these rates.
set -e
case "$1" in
  voice) af="highpass=f=70,equalizer=f=190:t=q:w=1:g=1.5,equalizer=f=6800:t=q:w=1.4:g=-1.5,acompressor=threshold=-20dB:ratio=2:attack=15:release=180,loudnorm=I=-17:TP=-1.5:LRA=7"; rate=24000 ch=1 bits=28000 ;;
  music) af="loudnorm=I=-20:TP=-2:LRA=9"; rate=44100 ch=2 bits=56000 ;;
  touch) af="anull"; rate=44100 ch=2 bits=56000 ;;
esac
tmp=$(mktemp --suffix=.wav); trap 'rm -f "$tmp"' EXIT
ffmpeg -v error -y -i "$2" -af "$af" -ar $rate -ac $ch -c:a pcm_s16le "$tmp"
fdkaac -S -b $bits --moov-before-mdat -o "$3" "$tmp"
