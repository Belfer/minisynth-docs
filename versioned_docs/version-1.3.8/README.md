# MiniSynth

MiniSynth is a modular, polyphonic synthesizer. You build an instrument by connecting nodes (oscillators, filters, envelopes, effects) in a graph, play it straight away, and use it in your DAW as a VST3 or VST2 plugin.

- **Modular**: 74 node types, from classic subtractive building blocks to wavetable, FM, additive, sample and granular synthesis, anti-aliased distortion, and studio effects.
- **Any output to any input**: every connection carries a signal, so an LFO, an envelope, an audio oscillator or a math expression can drive any parameter, at audio rate.
- **Polyphonic**: the part of the graph before *Voice Output* runs once per note (16 voices), and the part after *Voice Mix* runs once for everything, where shared effects belong.
- **Records and loops** (in the app): record what you play into a track with 9 layers, each on a synth of its own if you like, loop it, and record knob moves along with the notes.
- **Exports and plays songs** (in the app): render the track to WAV, FLAC, MP3 or Ogg Vorbis, or share the song itself, a tiny file that MiniSynth Player plays.
- **Plays in your DAW**: the plugin opens on your synth's controls, with the whole editor one click away. Promote any input to a variable to put it on the synth's front end, as a knob or slider your DAW can automate.

## Where to start

| If you want to... | Read |
|---|---|
| Install it | [Installing](getting-started/install.md) |
| Learn the editor | [A tour of the editor](getting-started/tour.md) |
| Make a sound from scratch | [Your first synth](getting-started/first-synth.md) |
| Use it in a DAW | [Using the plugin in a DAW](getting-started/plugins.md) |
| Understand how patches work | [Signals and pin types](concepts/signals.md), then [Voices and the global section](concepts/sections.md) |
| Look up a node | [Node reference](nodes/README.md) |
| Learn sound design tricks | [Patching recipes](guides/recipes.md) and [The sample projects](guides/samples.md) |
| Have an AI write a synth | [Making synths with an AI](guides/ai.md) |
| Play songs without the editor | [MiniSynth Player](guides/player.md) |

## At a glance

```text
Voice Input ─▶ Oscillator ─▶ Filter ─▶ Multiply ─▶ Voice Output      (once per note)
     └─ Gate ─▶ ADSR ──────────────────────┘

Voice Mix ─▶ Reverb ─▶ Limiter ─▶ Master Output                       (once for all notes)
```

This is the shape of nearly every patch: sound sources and per-note shaping in the voice section, then shared processing in the global section.
