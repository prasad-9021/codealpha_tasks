# static/sounds

HangMaster AI ships **no binary audio files** on purpose: every sound effect —
button clicks, correct/wrong feedback, the win and lose jingles and the ambient
background loop — is synthesised at runtime with the **Web Audio API** inside
`static/js/script.js`.

Why:

- keeps the repository small and dependency-free
- nothing to download, so audio is instant and works offline
- the mute toggle in the header simply zeroes the master gain node

If you prefer real audio files, drop `click.mp3`, `correct.mp3`, `wrong.mp3`,
`win.mp3`, `lose.mp3` and `music.mp3` into this folder and swap the `Sound`
module's `tone()` calls for `new Audio(url).play()`.
