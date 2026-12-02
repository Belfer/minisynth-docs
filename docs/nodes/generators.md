
# Generators

Sound sources: oscillators, noise, FM, additive, sample playback and granular.

- [Oscillator](nodes/generators.md#oscillator)
- [Noise](nodes/generators.md#noise)
- [Wavetable Oscillator](nodes/generators.md#wavetable-oscillator)
- [Unison Oscillator](nodes/generators.md#unison-oscillator)
- [Sub Oscillator](nodes/generators.md#sub-oscillator)
- [FM Operator](nodes/generators.md#fm-operator)
- [FM Oscillator](nodes/generators.md#fm-oscillator)
- [Additive Oscillator](nodes/generators.md#additive-oscillator)
- [Sample Player](nodes/generators.md#sample-player)
- [Plucked String](nodes/generators.md#plucked-string)
- [Granular Oscillator](nodes/generators.md#granular-oscillator)

## Oscillator

*Id* `OSC `

The classic band-limited oscillator: sine, saw, square (pulse) and triangle.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Frequency | Pitch | 440 | 0.01 to 20000, log | Pitch in Hz. Usually connected to Voice Input / Pitch, or to a Multiply for detuning and octave shifts. |
| Waveform | Control (choice) | Saw | Sine, Saw, Square, Triangle | The wave shape. Can be modulated; the shape is chosen per sample. |
| Pulse Width | Control | 0.5 | 0.01 to 0.99 | Duty cycle of the square wave (0.5 = square, smaller = thinner pulse). Modulate it with an LFO for pulse-width modulation. Only affects Square. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The waveform, -1 to 1. |

Saw and square are band-limited with PolyBLEP, so they stay clean at high pitches. A pulse width away from 0.5 gives the wave a DC offset (its average isn't zero), which a DC Blocker removes, as analog gear does.

## Noise

*Id* `NOIS`

White noise.

| Output | Type | Description |
|---|---|---|
| Out | Audio | Uniform white noise, -1 to 1. |

Each voice gets its own uncorrelated noise stream. Filter it for wind, breath and percussion; mix a little into a pad or lead for air.

## Wavetable Oscillator

*Id* `WTOS` · *Loads* a wavetable (WAV, via *Load WAV...* in the Inspector)

Wavetable oscillator with smooth frame morphing, phase modulation and alias-free rendering.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Frequency | Pitch | 440 | 0.01 to 20000, log | Pitch in Hz. |
| Position | Control | 0 | 0 to 1 | Where in the table to read, 0 (first frame) to 1 (last frame). The two nearest frames are crossfaded, so sweeping it morphs the timbre. |
| Phase Mod | Audio (signal) | silence | - | Added to the read phase, in cycles. Feed another oscillator here for FM/PM sounds (Serum's "FM from B"); a sine at 0.1-0.5 amplitude gives a growl. |
| Amplitude | Control | 1 | 0 to 2 | Output level. |
| Table | Control (choice) | Basic Shapes | Basic Shapes, Pulse Width, Harmonic Sweep, Vocal, Sync | Built-in table to use when no WAV is loaded. Basic Shapes morphs sine → triangle → saw → square; Pulse Width narrows a pulse; Harmonic Sweep adds harmonics; Vocal has vowel-like spectra; Sync imitates hard sync. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The oscillator. |

**Loading your own tables**: select the node and click *Load WAV...* in the Inspector. Serum-style wavetables are recognised (their frame size is read from the file); otherwise each 2048 samples are one frame. The table is stored inside the project and the exported synth.

**Sound quality**: each frame is band-limited per octave when the table loads, rendering runs at twice the sample rate and returns through a steep half-band filter. Aliasing measures about -73 dB on a 3.5 kHz saw. This adds 63 samples of latency.

## Unison Oscillator

*Id* `UNIS`

Up to 16 detuned oscillators spread across the stereo field: supersaws and thick leads.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Frequency | Pitch | 440 | 0.01 to 20000, log | Pitch in Hz. |
| Voices | Control | 7 | 1 to 16, whole numbers | Number of stacked oscillators. |
| Detune | Control | 20 | 0 to 100 | Spread in cents; the outermost voices sit at plus and minus this value. |
| Stereo Spread | Control | 0.8 | 0 to 1 | How far the voices are panned apart (0 = mono). |
| Phase Random | Control | 1 | 0 to 1 | How much each voice's start phase is randomised per note. 1 sounds most natural; 0 makes every note start identically (punchier basses). |
| Waveform | Control (choice) | Saw | Saw, Square, Triangle, Sine | Shape of every voice. Saw for supersaws. |

| Output | Type | Description |
|---|---|---|
| Left | Audio | Left channel. |
| Right | Audio | Right channel. |

The output is normalised by 1/√voices so changing Voices keeps a similar loudness. Voices fade in and out over 10 ms when the count changes, and pans are smoothed, so it can be automated without clicks. Feed Left and Right into separate filters and VCAs to keep the stereo image.

## Sub Oscillator

*Id* `SUBO`

A clean oscillator one or more octaves below the input frequency, for sub bass.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Frequency | Pitch | 110 | 0.01 to 20000, log | The reference pitch, usually Voice Input / Pitch. |
| Octave | Control | -1 | -4 to 1, whole numbers | Octaves to shift, from 4 down to 1 up. |
| Waveform | Control (choice) | Sine | Sine, Triangle, Square | Sine for pure sub, triangle or square for more presence. |
| Amplitude | Control | 1 | 0 to 2 | Output level. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The sub. |

Keep the sub clean: mix it in *after* any distortion on the main sound, and high-pass the main sound so the two don't fight.

## FM Operator

*Id* `FMOP`

One FM operator: chain several to build DX-style FM synths.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Frequency | Pitch | 440 | 0.01 to 20000, log | Base pitch in Hz, multiplied by Ratio. |
| Modulation Input | Audio (signal) | silence | - | The modulating signal, usually another operator's Out. |
| Modulation Index | Control | 1 | 0 to 32 | How strongly Modulation Input bends the phase (in radians per unit of input). Higher is brighter and harsher. |
| Feedback | Control | 0 | 0 to 1 | Feeds the operator's own output back into its phase. Turns a sine into a saw-like wave. |
| Waveform | Control (choice) | Sine | Sine, Half Sine, Abs Sine, Quarter Sine, Triangle | Sine plus the classic OPL variants (half, absolute and quarter sine) and triangle. |
| Ratio | Control | 1 | 0.0625 to 32, log | Frequency multiplier. Integer ratios give harmonic tones; non-integers give bells and metal. |
| Level | Control | 1 | 0 to 2 | Output level. Modulate it with an envelope to shape a modulator's brightness over time. |
| Mode | Control (choice) | Phase | Phase, Linear | Phase is DX-style phase modulation (stable pitch). Linear is true through-zero FM, where the modulator changes the instantaneous frequency. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The operator's output. |

**Building an FM patch**: a modulator operator's Out goes into a carrier operator's Modulation Input, and only the carrier is heard. The modulator's Level (driven by an envelope multiplied by velocity) controls brightness, as in an electric piano. Operators are phase continuous, so changing pitch or ratio never clicks. Like hardware FM there is no oversampling, so very high indices alias.

## FM Oscillator

*Id* `FMOS`

A complete two-operator FM voice in one node.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Carrier Frequency | Pitch | 440 | 0.01 to 20000, log | Pitch you hear, in Hz. |
| Modulator Frequency | Pitch | 440 | 0.01 to 20000, log | Frequency of the modulating sine, in Hz. Set it as a ratio of the carrier (for example via Multiply) for harmonic tones. |
| Modulation Index | Control | 2 | 0 to 32 | Brightness. The sidebands follow the Bessel functions, so 0 is a pure sine and 2-5 is rich. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | sin(carrier phase + Index x sin(modulator phase)). |

For more operators, feedback or envelopes per operator, use FM Operator nodes instead.

## Additive Oscillator

*Id* `ADDO` · *Loads* a curve (WAV, via *Load WAV...* in the Inspector)

Up to 64 sine partials shaped by spectral controls or by a loaded curve.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Frequency | Pitch | 220 | 0.01 to 20000, log | Fundamental pitch in Hz. |
| Harmonics | Control | 32 | 1 to 64, whole numbers | How many partials to use. |
| Tilt | Control | -6 | -24 to 12 | Spectral slope in dB per octave: -6 gives a saw spectrum, 0 is flat (very bright), -12 is mellow. |
| Even | Control | 1 | 0 to 1 | Level of the even partials. 0 leaves odd partials only (square/clarinet-like). |
| Stretch | Control | 0 | -0.5 to 0.5 | Moves partial n to n^(1 + Stretch) x Frequency. Small positive values give piano-like stretching; larger ones get metallic and bell-like. |
| Phase Spread | Control | 0 | 0 to 1 | Blends partial phases from all zero to fixed random phases. The spectrum is the same but the waveform is less peaky. |
| Amplitude | Control | 1 | 0 to 2 | Output level. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The summed partials, never above Amplitude. |

**Custom spectra**: load a curve (a WAV) with *Load WAV...*. Its samples become the amplitudes of partials 1, 2, 3 and so on, replacing Tilt and Even. The rock organ sample stores its drawbar registration this way.

Partials fade out between 0.40 and 0.45 x the sample rate, so nothing aliases and sweeps don't click. Each partial has its own phase, so pitch and stretch changes stay smooth.

## Sample Player

*Id* `SMPL` · *Loads* a sample (WAV, via *Load WAV...* in the Inspector)

Plays a loaded WAV sample with pitch, speed, looping, reverse and retriggering.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Position | Control | 0 | 0 to 1 | Where playback starts, 0 (beginning) to 1 (end). |
| Playback Speed | Control | 1 | -4 to 4 | Speed multiplier; negative plays in reverse. |
| Pitch | Control | 0 | -48 to 48 | Transposition in semitones (on top of Playback Speed). |
| Loop | Control (choice) | Off | Off, Forward, Ping-Pong | Off stops at the end; Forward jumps from Loop End back to Loop Start; Ping-Pong bounces between them. |
| Trigger | Trigger (signal) | silence | - | A rising edge restarts playback from Position. |
| Loop Start | Control | 0 | 0 to 1 | Start of the loop region, 0 to 1 of the sample. |
| Loop End | Control | 1 | 0 to 1 | End of the loop region, 0 to 1 of the sample. |

| Output | Type | Description |
|---|---|---|
| Left | Audio | Left channel (a mono sample feeds both outputs). |
| Right | Audio | Right channel. |

Load the sample with *Load WAV...* in the Inspector; it is stored in the project. Playback starts when the voice starts (in the global section, when the program loads) and on every Trigger. Retriggers crossfade from the old position over 3 ms, so they never click. Reverse playback from Position 0 starts at the end.

For a pitched instrument, set Pitch from the note: *Voice Input / Note → Scale Offset (Scale 1, Offset -60) → Pitch* plays the sample at its recorded pitch on middle C.

## Plucked String

*Id* `PLUK`

A physically modelled plucked string (Karplus-Strong): guitars, lutes, harps, pizzicato.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Frequency | Pitch | 220 | 20 to 5000, log | Pitch in Hz, usually Voice Input / Pitch. |
| Gate | Gate (signal) | silence | - | A rising edge plucks the string again; when it falls, the string rings out over Release. Connect Voice Input / Gate. |
| Decay | Control | 3 | 0.05 to 30, log | Seconds for the open string to fall by 60 dB. Long for harps and guitars, short for pizzicato. |
| Release | Control | 0 | 0 to 5 | Seconds to die away after the gate falls, like a hand muting the string. 0 lets it ring on with Decay. |
| Brightness | Control | 0.7 | 0 to 1 | Pick hardness and how slowly high harmonics fade. Low is a soft, thumb-like pluck; high is a bright plectrum. |
| Pick Position | Control | 0.15 | 0.02 to 0.98 | Where along the string it's plucked, 0 to 1. Near 0.1 is bright and twangy (near the bridge); 0.5 (the middle) is hollow, with no even harmonics. |
| Level | Control | 1 | 0 to 2 | Output level. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The string's vibration. |

A burst of noise one period long excites a delay loop of exactly one period, as when a plectrum releases a string. Each pass through the loop loses a little energy and a little more of the high harmonics, so the tone starts bright and mellows, like a real string. The loop's fractional delay and filter delay are compensated, so the string is in tune at every pitch and sample rate. It plucks when the voice starts and on every rising Gate edge.

The string has no body. Shape it with EQ peaks (a guitar body resonates around 100-250 Hz, a lute or violin higher), and drive it into distortion for electric guitars. See the guitar, lute and harp samples.

## Granular Oscillator

*Id* `GRAN` · *Loads* a sample (WAV, via *Load WAV...* in the Inspector)

A grain cloud from a loaded sample: textures, pads and time-stretched sound.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Position | Control | 0.5 | 0 to 1 | Where in the sample grains are read, 0 to 1. Move it slowly to scan through the sound. |
| Grain Size | Control | 80 | 5 to 1000, log | Length of each grain in milliseconds. |
| Grain Density | Control | 30 | 1 to 500, log | Grains started per second. |
| Pitch | Control | 0 | -48 to 48 | Transposition of every grain in semitones. |
| Randomness | Control | 0.2 | 0 to 1 | Jitter for grain timing, position and pitch. 0 is regular and tonal; 1 is a scattered cloud. |
| Spread | Control | 0.5 | 0 to 1 | Random stereo placement per grain. |
| Seed | Control | 0 | 0 to 65535, whole numbers | 0 makes a different cloud on every note; any other value repeats exactly. |
| Amplitude | Control | 1 | 0 to 2 | Output level. |

| Output | Type | Description |
|---|---|---|
| Left | Audio | Left channel. |
| Right | Audio | Right channel. |

Up to 64 grains overlap, each with its own read position, pitch and pan under a smooth (Hann) window. The output is scaled so that changing density keeps a similar loudness. Load the source sound with *Load WAV...*.
