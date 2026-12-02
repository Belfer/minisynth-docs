# Voices and the global section

A MiniSynth patch has two parts, and knowing which part a node is in is the key to building good instruments.

```text
            ┌──────────── voice section (once per note) ────────────┐
Voice Input ─▶ oscillators ─▶ filters ─▶ envelopes/VCA ─▶ Voice Output
                                                              │ (all notes summed)
            ┌──────────── global section (once in total) ───────▼──┐
                         Voice Mix ─▶ effects ─▶ limiter ─▶ Master Output
```

## The voice section

Everything that **Voice Output** depends on runs **once for every note that is playing**. Each note has its own copy of every node, with its own state, so each note has its own envelopes, its own filter, its own LFO phase. Start from **Voice Input**, which gives each copy its note's *Pitch*, *Gate*, *Velocity* and *Note* number.

When a note starts, its copy of every node is reset: envelopes start from zero, LFOs and samples start from the beginning, and random sources draw new values (unless seeded). When a note is released, it keeps playing until its sound is silent, then the voice is freed.

**Polyphony** is 16 voices. Playing a 17th note steals a voice.

## The global section

Everything that **Master Output** depends on runs **once per audio block**, on the sum of all voices, which arrives at **Voice Mix**.

Put here everything that should be shared:

Nodes in the global section have no note: Voice Input can't reach them. An LFO here is shared by all notes (one wobble for the whole chord); in the voice section, each note has its own, starting with the note.

## Which section a node is in

The compiler works it out from the connections:

A patch needs at least one of the two outputs:

| Patch has | Result |
|---|---|
| Voice Output only | All voices go straight to the output |
| Voice Output and Master Output (with Voice Mix connected) | Voices, then global processing: the normal case |
| Master Output only | No voices: a drone or effect-only patch (no notes) |
| Voice Output and Master Output, but nothing connects Voice Mix | Warning: the voices aren't heard |

## Rules the compiler checks

When a rule is broken, the Engine window shows an error and the last patch that compiled keeps playing. See [Troubleshooting](../reference/troubleshooting.md).

## Mono and stereo

Each section is stereo. If Voice Output's or Master Output's *Right* input is unconnected, it copies *Left*, so a mono voice becomes a centred stereo signal at Voice Mix.
