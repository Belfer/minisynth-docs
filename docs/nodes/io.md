
# Inputs and outputs

The boundary nodes that connect a patch to the notes you play and to the speakers. See [Voices and the global section](concepts/sections.md).

- [Voice Input](nodes/io.md#voice-input)
- [Voice Output](nodes/io.md#voice-output)
- [Voice Mix](nodes/io.md#voice-mix)
- [Master Output](nodes/io.md#master-output)
- [Variable](nodes/io.md#variable)

## Voice Input

*Id* `VINP`

The start of the per-voice section: what the note being played is.

| Output | Type | Description |
|---|---|---|
| Pitch | Pitch | The note's frequency in Hz (A4 = 440 Hz, equal temperament). Connect to oscillator frequencies. Pitch bend isn't supported yet. |
| Gate | Gate | 1 while the key is held, 0 after release. Connect to envelope gates; also useful for an LFO's Reset or a Sample Player's Trigger, so they restart with each note. |
| Velocity | Control | How hard the key was hit, 0 to 1. Multiply it into levels or envelope amounts for touch sensitivity. |
| Note | Control | The MIDI note number (60 = middle C). Useful for key tracking with Scale Offset or Note To Freq. |

Every node that a Voice Output depends on runs once per playing voice, so each note has its own oscillators, envelopes and filters. Only one Voice Input is needed; connect its outputs to as many nodes as you like.

## Voice Output

*Id* `VOUT`

The end of the per-voice section: each voice's sound, summed with all other voices into Voice Mix.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Left | Audio (signal) | silence | - | The voice's left channel. Unconnected is silence. |
| Right | Audio (signal) | silence | - | The voice's right channel. Unconnected mirrors Left, so a mono patch only needs Left. |

A patch needs a Voice Output, a Master Output, or both. Only one of each is allowed.

## Voice Mix

*Id* `VMIX`

The start of the global section: the sum of all voices.

| Output | Type | Description |
|---|---|---|
| Left | Audio | All voices' left channels, summed. |
| Right | Audio | All voices' right channels, summed. |

Nodes after Voice Mix run once per audio block, not once per voice. This is where shared effects belong (reverb, delay, bus compression, limiting), so they cost the same whether one note or sixteen are playing. Several voices add up, so start the global chain with a gain reduction (for example a Utility Gain at -6 to -12 dB) and end it with a Limiter.

## Master Output

*Id* `MOUT`

The instrument's final output.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Left | Audio (signal) | silence | - | Left channel sent to the host or sound card. |
| Right | Audio (signal) | silence | - | Right channel. Unconnected mirrors Left. |

If a patch has no Master Output, Voice Mix goes straight to the output. Per-voice signals can't connect here directly; they must pass through Voice Output and Voice Mix.

## Variable

*Id* `VARG`

Outputs the value of one of the synth's variables: its controls on the Controls tab and in the DAW.

| Output | Type | Description |
|---|---|---|
| Value | Control | The variable's current value, a constant that changes when you turn its control or the DAW automates it. |

Create one by dragging a variable from the Variables panel onto the graph, from the canvas menu's *Variables* submenu, or with *Var* next to an input in the Inspector (which promotes that input to a variable and wires it up). One variable can feed any number of Variable nodes, in the voice section, the global section or both. The node title shows the variable's name; select the node to pick a different variable or edit the variable's settings. Variable nodes cost nothing to run.
