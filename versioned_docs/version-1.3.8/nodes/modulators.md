
# Modulators

Signals that move other parameters over time: envelopes, LFOs, random sources and followers.

- [ADSR](modulators.md#adsr)
- [LFO](modulators.md#lfo)
- [Sample & Hold](modulators.md#sample--hold)
- [Random Generator](modulators.md#random-generator)
- [Slew Limiter](modulators.md#slew-limiter)
- [Envelope Follower](modulators.md#envelope-follower)
- [Tempo](modulators.md#tempo)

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
| Rate | Control | 2 | 0.01 to 2000, log | Cycles per second. Goes up to audio rate. For tempo sync, connect a Tempo node's Rate. |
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

## Tempo

*Id* `TMPO`

The tempo as a rate or a time at a note length, for tempo-synced LFOs and delays.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Division | Control (choice) | 1/4 | 4 bars, 2 bars, 1 bar, 1/2, 1/2 dotted, 1/2 triplet, 1/4, 1/4 dotted, 1/4 triplet, 1/8, 1/8 dotted, 1/8 triplet, 1/16, 1/16 dotted, 1/16 triplet, 1/32 | The note length: from 4 bars to 1/32, with dotted (1.5 times as long) and triplet (2/3 as long) lengths. Bars are 4 beats. |

| Output | Type | Description |
|---|---|---|
| Rate | Control | One cycle per Division, in Hz. Connect to an LFO's Rate (1/4 at 140 BPM is 2.333 Hz). |
| Time | Control | The Division's length in seconds. Connect to a Delay's Time (1/8 dotted at 120 BPM is 0.375 s). |
| BPM | Control | The tempo in beats per minute. |
| Beat Phase | Control | A ramp from 0 to 1 over each Division, in step with the song's position: 0 on each beat (or bar) of the timeline. It stays still while the DAW is stopped. |
| Playing | Gate | 1 while the DAW is playing. In the app it's always 1. |
| Track Playing | Gate | 1 while the song plays: in the app, while the track plays (not while stopped or counting in); in a DAW, while it plays (as Playing). Use it for sounds that belong to the song rather than to the notes, such as wind or rain: multiply them by it, through a [Slew Limiter](modulators.md#slew-limiter) to fade them in and out. Added in 1.4. |

In a DAW, the tempo and position come from the project, so the plugin follows tempo changes. In the standalone app, set the tempo in the transport bar, along the bottom of the window. While the song plays, Beat Phase follows its position from bar 1; while it's stopped, Beat Phase keeps counting (from bar 1 again after Stop), so tempo-synced sounds keep moving while you play.

An LFO driven by Rate follows the tempo but starts with each note (or freely, without a Reset). To lock an LFO to the song's beat instead, connect Beat Phase to the LFO's Phase and a Constant of 0 to its Rate, so the LFO doesn't move by itself (the Rate knob stops at 0.01 Hz, which would slowly drift off the beat). The `trance_gate_pad` sample gates a pad this way.
