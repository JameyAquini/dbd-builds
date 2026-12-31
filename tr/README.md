# Terror radius clips for the quiz

The quiz gets a "Terror radius" round once this folder has at least 4 clips and a `list.json`.

1. Put one short clip per killer in this folder, 5–15 seconds each. Use mp3, ogg, m4a or webm, and keep each file under about 300 KB.
   Name the files simply, for example `the-trapper.mp3` or `the-nurse.mp3`.
2. Add a `list.json` in this folder that maps each killer's exact site name to their file:

```json
{
  "The Trapper": "the-trapper.mp3",
  "The Nurse": "the-nurse.mp3",
  "The Huntress": "the-huntress.mp3",
  "The Shape": "the-shape.mp3"
}
```

The names must match the killer names used on the site, such as "The Trapper".

Chase music is optional. Without it, the last two stages play the normal clip at full volume. To add it, use this form for that killer:

```json
"The Nurse": { "tr": "the-nurse.mp3", "chase": "the-nurse-chase.mp3" }
```

With 4 or more killers listed, the quiz gets a "Terror radius" tab. There's a daily killer (the same for everyone) plus unlimited play.
It has 6 stages: 1s and 3s at 32 m, 6s at 16 m, 10s at 8 m, 16s of chase, then the full chase. The site makes the far stages sound distant by playing them quieter and more muffled.
Use clips that are at least 16 seconds long.
