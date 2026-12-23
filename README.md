# Fretwave Studio

Guitar tuner and practice app: tuner, song search, tunings, tab lookup, vocal pitch coaching and key detection. It is one static page, `index.html`, with no build step and no server.

**Open it:** https://zeyis.github.io/Tuner/

On iPhone, open that link in Safari, tap **Enable mic** and allow microphone access. Audio is processed on the device.

## Development

```
node tests/serve.mjs      # http://localhost:8123
node --test tests/        # pitch and key detection tests
```

See [RECOVERY.md](RECOVERY.md) for where this code came from, what was tested and known issues.
