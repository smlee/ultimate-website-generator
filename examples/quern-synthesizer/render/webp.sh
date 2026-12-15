#!/bin/sh
# webp.sh <pngDir> <assetDir>   PNG renders to WebP with alpha
for f in "$1"/*-top.png "$1"/*-down.png "$1"/*-knob.png "$1"/*-three.png "$1"/*-low.png "$1"/*-knobs.png "$1"/*-sand.png "$1"/glass.png; do [ -f "$f" ] || continue; n=$(basename "$f" .png)
 [ "$2/$n.webp" -nt "$f" ] && continue
 ffmpeg -v error -y -i "$f" -c:v libwebp -quality 66 -compression_level 6 "$2/$n.webp"; done
