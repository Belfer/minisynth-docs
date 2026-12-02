# MiniSynth

MiniSynth is a modular, polyphonic synthesizer. You build an instrument by connecting nodes (oscillators, filters, envelopes, effects) in a graph, play it straight away, and use it in your DAW as a VST3 or VST2 plugin.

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

## At a glance

```text
Voice Input ─▶ Oscillator ─▶ Filter ─▶ Multiply ─▶ Voice Output      (once per note)
     └─ Gate ─▶ ADSR ──────────────────────┘

Voice Mix ─▶ Reverb ─▶ Limiter ─▶ Master Output                       (once for all notes)
```

This is the shape of nearly every patch: sound sources and per-note shaping in the voice section, then shared processing in the global section.
