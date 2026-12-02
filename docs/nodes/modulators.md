
# Modulators

Signals that move other parameters over time: envelopes, LFOs, random sources and followers.

- [ADSR](nodes/modulators.md#adsr)
- [LFO](nodes/modulators.md#lfo)
- [Sample & Hold](nodes/modulators.md#sample-hold)
- [Random Generator](nodes/modulators.md#random-generator)
- [Slew Limiter](nodes/modulators.md#slew-limiter)
- [Envelope Follower](nodes/modulators.md#envelope-follower)

## ADSR

*Id* `ADSR`

Attack-decay-sustain-release envelope generator driven by a gate signal.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Gate | Gate | 0 | 0 to 1 | The envelope starts when this rises above 0.5 and releases when it falls. Connect Voice Input / Gate (or any gate or LFO). |
| Attack | Control | 0.01 | 0.0005 to 10, log | Time in seconds to rise from 0 to full scale. |
| Decay | Control | 0.25 | 0.0005 to 10, log | Time in seconds to fall from full scale to the sustain level. |
| Sustain | Control | 0.7 | 0 to 1 | Level held while the gate stays on, 0 to 1. |
| Release | Control | 0.3 | 0.0005 to 20, log | Time in seconds to fall to 0 after the gate turns off. |
| Mode | Control (choice) | Gated | Gated, One Shot | Gated holds the sustain level while the gate is on. One Shot runs attack, decay and release on every trigger and ignores gate-off (drums, plucks). |
| Retrigger | Control (choice) | From Current | From Current, Reset, Legato | What a new gate does while the envelope is still active. From Current restarts the attack from the current level; Reset ramps to 0 in 1.5 ms first (no click); Legato carries on without restarting. |
| Attack Curve | Control | 0 | -1 to 1 | Shape of the attack. 0 is linear, positive is exponential (fast start), negative is logarithmic (slow start). |
| Decay/Release Shape | Control | 0 | 0 to 1 | 0 gives exponential decay and release (natural), 1 gives linear. |

| Output | Type | Description |
|---|---|---|
| Env | Control | The envelope, 0 to 1. |

Decay and release are exponential by default, reaching about 99.3% of the way to their target in the set time. Times are smoothed over 20 ms, so automating them never makes the slope jump. The envelope reacts to its Gate signal rather than to notes, so any gate source works: an LFO square, a Comparator, a Gate detector.

Typical uses: multiply an audio signal by Env for a VCA; feed Env through Scale Offset into a filter cutoff for a filter envelope.

## LFO

*Id* `LFO `

Low-frequency oscillator for modulation, with seven shapes, reset and a cycle trigger.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Rate | Control | 2 | 0.01 to 2000, log | Cycles per second. Goes up to audio rate; for tempo sync use BPM / 60 per beat (2.33 Hz at 140 BPM), doubled for eighth notes. |
| Depth | Control | 1 | 0 to 1 | Output amount. |
| Phase | Control | 0 | 0 to 1 | Phase offset, 0 to 1 of a cycle. Also where a reset starts. |
| Waveform | Control (choice) | Sine | Sine, Triangle, Saw, Reverse Saw, Square, Sample & Hold, Random Smooth | Sine, Triangle, Saw (rising), Reverse Saw (falling), Square, Sample & Hold (a new random step each cycle) or Random Smooth (glides between random values). |
| Reset | Trigger (signal) | silence | - | A rising edge restarts the cycle at Phase. Connect Voice Input / Gate to start every note at the same point (wobbles, growls). |
| Polarity | Control (choice) | Bipolar | Bipolar, Unipolar | Bipolar swings -Depth to +Depth; Unipolar swings 0 to Depth (best for driving 0-to-1 parameters). |
| Seed | Control | 0 | 0 to 65535, whole numbers | For the random shapes: 0 gives a different sequence each note, other values repeat exactly (and restart on Reset). |

| Output | Type | Description |
|---|---|---|
| Out | Control | The modulation signal. |
| Cycle | Trigger | A one-sample trigger at the start of every cycle. |

In a voice section each note has its own LFO that starts with the note; put the LFO after Voice Mix if all voices should share one. The shapes are not band-limited: it's a modulator, not a sound source.

## Sample & Hold

*Id* `SNH `

Grabs the input's value on each trigger and holds it until the next.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Control | 0 | -1 to 1 | The value to sample, often Noise or a fast LFO. |
| Trigger | Trigger (signal) | silence | - | A rising edge samples In. |

| Output | Type | Description |
|---|---|---|
| Out | Control | The held value. |

The first sample of a note is taken too, so Out starts at In instead of 0. Classic use: *Noise → Sample & Hold*, triggered by an LFO's Cycle, into a filter cutoff for random stepped filter movement.

## Random Generator

*Id* `RNDG`

Random values at a set rate within a range, stepped or smoothly gliding.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Rate | Control | 4 | 0.01 to 1000, log | New values per second. |
| Minimum | Control | 0 | -20000 to 20000 | Lowest value produced. |
| Maximum | Control | 1 | -20000 to 20000 | Highest value produced. |
| Seed | Control | 0 | 0 to 65535, whole numbers | 0 gives a different sequence each note; other values repeat exactly. |
| Smooth | Control | 0 | 0 to 1 | Fraction of each period spent gliding to the new value. 0 is stepped, 1 glides all the time. |

| Output | Type | Description |
|---|---|---|
| Out | Control | The random value. |
| Trigger | Trigger | Fires each time a new value is chosen. |

Good for organic movement: slow random drift on a pad's filter, random panning, or random pitch for analog-style instability (small ranges into a Multiply on the pitch).

## Slew Limiter

*Id* `SLEW`

Limits how fast a signal can change: glide, smoothing, and shaped envelopes.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Control | 0 | -1 to 1 | The signal to slow down. |
| Rise | Control | 0.1 | 0 to 10 | Time in seconds for upward movement (0 = instant). |
| Fall | Control | 0.1 | 0 to 10 | Time in seconds for downward movement (0 = instant). |
| Mode | Control (choice) | Linear | Linear, Exponential | Linear moves at most 1 unit per Rise/Fall seconds. Exponential is a one-pole lag with that time constant, independent of the signal's scale (best for pitch in Hz). |

| Output | Type | Description |
|---|---|---|
| Out | Control | The slowed signal. |

Separate rise and fall make it useful on gates too: a gate through a Slew Limiter is a quick attack/release envelope. Each voice starts from its input's first value, so it can't glide from the previous note's pitch: portamento isn't possible yet.

## Envelope Follower

*Id* `ENVF`

Turns an audio signal's loudness into a control signal.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The audio to measure. |
| Attack | Control | 0.005 | 0.0001 to 1, log | How quickly the level rises when the input gets louder. |
| Release | Control | 0.1 | 0.001 to 5, log | How quickly the level falls when the input gets quieter. |
| Mode | Control (choice) | Peak | Peak, RMS | Peak follows the waveform's peaks (a sine reads its amplitude); RMS follows average power (a sine reads amplitude / √2). |

| Output | Type | Description |
|---|---|---|
| Out | Control | The level, 0 and up. |

Use it for auto-wah (level into a filter cutoff), ducking (inverted level into a gain), or to make one sound's dynamics drive another.
