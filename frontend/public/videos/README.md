# Videos

`hero.mp4` and `cast/<slug>.mp4` are original placeholder loops.
Replace them with your own files using the same names. Recommended: MP4 (H.264),
1280x720 to 1920x1080, no audio track, under 8 MB, with "fast start" enabled:

    ffmpeg -i input.mov -vf scale=1280:-2 -c:v libx264 -crf 28 -an -movflags +faststart hero.mp4
