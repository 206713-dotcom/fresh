xinyu-brush.woff2 (family "XY Brush") is cut from Ma Shan Zheng and xinyu-song.woff2 ("XY Song") from Noto Serif SC at weight 700,
both SIL Open Font License (MaShanZheng-OFL.txt, NotoSerifSC-OFL.txt). They hold only the characters in xinyu-chars.txt: those drawn in
js/art.js, the tone model, the seals and the Chinese in page titles. A character that is not in the list falls back to the device's own
font, so when you add one to a drawing, seal or title, add it to the list and cut both files again:

  pyftsubset MaShanZheng-Regular.ttf --text-file=xinyu-chars.txt --flavor=woff2 --layout-features='' --no-hinting --output-file=xinyu-brush.woff2
