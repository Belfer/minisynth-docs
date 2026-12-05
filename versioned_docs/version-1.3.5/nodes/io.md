
# Inputs and outputs

The boundary nodes that connect a patch to the notes you play and to the speakers. See [Voices and the global section](../concepts/sections.md).

- [Voice Input](io.md#voice-input)
- [Voice Output](io.md#voice-output)
- [Voice Mix](io.md#voice-mix)
- [Master Output](io.md#master-output)
- [Variable](io.md#variable)
- [MIDI Controls](io.md#midi-controls)

## Voice Input

*Id* `VINP`

The start of the per-voice section: what the note being played is.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Bend Range | Control | 2 | 0 to 24 | How far the pitch bend wheel bends Pitch, in semitones up and down (2 is the MIDI standard; 12 bends an octave). Set it here or wire a Variable to it; it can't be modulated per voice. |

| Output | Type | Description |
|---|---|---|
| Pitch | Pitch | The note's frequency in Hz (A4 = 440 Hz, equal temperament), bent by the pitch bend wheel. Connect to oscillator frequencies. |
| Gate | Gate | 1 while the key is held, 0 after release. Connect to envelope gates; also useful for an LFO's Reset or a Sample Player's Trigger, so they restart with each note. |
| Velocity | Control | How hard the key was hit, 0 to 1. Multiply it into levels or envelope amounts for touch sensitivity. |
| Note | Control | The MIDI note number (60 = middle C). Useful for key tracking with Scale Offset or Note To Freq. |

Every node that a Voice Output depends on runs once per playing voice, so each note has its own oscillators, envelopes and filters. Only one Voice Input is needed; connect its outputs to as many nodes as you like.

Pitch bend glides smoothly, so moving the wheel never steps. Note keeps the note number as played (unbent). With several Voice Inputs, the first one's Bend Range counts.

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

Outputs the value of one of the synth's variables: its controls in the Controls drawer and in the DAW.

| Output | Type | Description |
|---|---|---|
| Value | Control | The variable's current value, a constant that changes when you turn its control or the DAW automates it. |

Create one by dragging a variable from the Variables panel onto the graph, from the canvas menu's *Variables* submenu, or with *Var* next to an input in the Inspector (which promotes that input to a variable and wires it up). One variable can feed any number of Variable nodes, in the voice section, the global section or both. The node title shows the variable's name; select the node to pick a different variable or edit the variable's settings. Variable nodes cost nothing to run.

## MIDI Controls

*Id* `MIDI`

What the MIDI controller's wheels, pedal and knobs are doing: pitch bend, mod wheel, aftertouch, expression, sustain and any controller number.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| CC | Control | 74 | 0 to 127, whole numbers | The controller number the CC output follows (0 to 127). 74 is often a "brightness" or cutoff knob; check your controller's manual for what its knobs send. |
| Smooth | Control | 0.01 | 0 to 1 | Seconds to glide to a new value. MIDI controllers move in 128 steps, which can be heard on a filter cutoff or volume; a little smoothing hides them. 0 follows exactly. |

| Output | Type | Description |
|---|---|---|
| Pitch Bend | Control | The pitch bend wheel, -1 (down) to 1 (up), 0 in the middle. Voice Input's Pitch is already bent; use this to bend something else, such as a filter. |
| Mod Wheel | Control | The mod wheel (CC 1), 0 to 1. Classic use: the amount of vibrato (LFO depth) or a filter's cutoff. |
| Pressure | Control | Channel pressure (aftertouch): how hard held keys are pressed down, 0 to 1. Not every keyboard sends it. |
| Expression | Control | The expression pedal (CC 11), 0 to 1. 1 until a controller sends it, so a patch that multiplies its volume by it isn't silent. |
| Sustain | Gate | 1 while the sustain pedal (CC 64) is down. The pedal already holds notes; this is for anything else. |
| CC | Control | The controller chosen by CC, 0 to 1. |

Works in both sections: per voice and after Voice Mix. Every MIDI channel counts. In the standalone app, the bottom panel's piano has an on-screen pitch bend and mod wheel, and MIDI controllers connected to the computer play the synth. In a DAW, the plugin receives what the track sends.

The sustain pedal holds notes without this node: released keys keep sounding until the pedal goes up.
