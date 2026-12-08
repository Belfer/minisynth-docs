# MiniSynth

MiniSynth is a modular, polyphonic synthesizer for Windows, macOS and Linux: build an instrument by connecting nodes in a graph, play it straight away, and use it in your DAW as a VST3 or VST2 plugin.

- **Website and docs:** <https://belfer.github.io/minisynth-docs/>
- **Downloads:** the [download page](https://belfer.github.io/minisynth-docs/download), or [all releases](https://github.com/Belfer/minisynth-docs/releases)
- **Support it:** MiniSynth is free; if it's useful to you, you can [sponsor it on GitHub](https://github.com/sponsors/Belfer).

## This repository

It holds the MiniSynth website ([Docusaurus](https://docusaurus.io)) and the releases. Everything here is published from the main MiniSynth project, so changes made here directly are overwritten:

- `docs/`, `sidebars.json` and the site sources are replaced whenever the docs change.
- `versioned_docs/`, `versioned_sidebars/`, `versioned_static/` and `versions.json` hold the docs of each release, added when the version is released and then left as they are.

The site is rebuilt and deployed to GitHub Pages on every push and every release (`.github/workflows/deploy.yml`).

To preview it locally, with Node.js 20 or newer:

```sh
npm ci
npm start
```
