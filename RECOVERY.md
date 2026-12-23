# Recovery notes

Recovered on 2026-12-23 from the original ChatGPT-hosted Fretwave Studio site.

The first commit's `index.html` (`efbd98d`) is a byte-for-byte copy of the page that site served:

- Size: 19,145 bytes
- SHA-256: `bc6d3038fd06a369136137dd8a1f8bb6e7fc151eec5c5ccea7b1c90e8f506cd6`

The page contains all of its CSS, JavaScript and graphics inline. It loads no other files from the original site and has no backend.

## Changes since recovery

- **Built-in melodies fixed.** Amazing Grace, Ode to Joy and River Bend store their notes at position 3 of the song entry, but the original app read position 4, so Tabs and Vocals always showed a generic warmup. The app now reads position 3.

## Not recovered

- Any earlier versions, project files, comments or build setup kept inside ChatGPT. The site only serves the finished page.
- Songs saved in a browser on the original site. They are stored per site address, so they do not carry over to GitHub Pages.
- There was no app icon, web manifest or offline support on the original site to recover.

## Tested

The app was tested in a desktop Chromium browser at iPhone size (375 x 812), using generated audio in place of a real microphone. Accuracy across every tuning was checked by `tests/algorithms.test.mjs`, which runs the app's own detection code in Node.

| Feature | Result |
| --- | --- |
| Tuner | All strings in all 5 tunings within 3 cents; flat, sharp and in-tune feedback correct |
| Microphone input | Start, live reading and stop work with a simulated microphone |
| Song search | iTunes search returned results; the MusicBrainz fallback service responded |
| Custom tunings | Choosing one of the 5 tunings per song and adding a song manually both work and are saved |
| Tab lookup | Links to an Ultimate Guitar search for the song |
| Key detection | Correct on generated C, G and G flat major progressions, including a key change |
| Vocal coaching | 7 of 7 notes matched in Sing along; imported solo melody read correctly |

Not tested: a real guitar, voice or microphone, and a physical iPhone.

## Known issues in the original

These were present on the original site and are unchanged.

- **Tunings are presets.** There is no way to set individual string notes.
- **Full song tabs are not shown in the app.** Tab lookup opens Ultimate Guitar.
