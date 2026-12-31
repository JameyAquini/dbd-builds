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
With 4 or more clips, the round appears in Endless as "Terror radius", and the daily quiz includes one terror radius question.
