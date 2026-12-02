
# Effects

Time-based effects and dynamics. Most belong in the global section, after Voice Mix, so they run once for all voices.

- [Delay](nodes/effects.md#delay)
- [Chorus](nodes/effects.md#chorus)
- [Flanger](nodes/effects.md#flanger)
- [Phaser](nodes/effects.md#phaser)
- [Reverb](nodes/effects.md#reverb)
- [Compressor](nodes/effects.md#compressor)
- [Limiter](nodes/effects.md#limiter)
- [Multiband Compressor](nodes/effects.md#multiband-compressor)

## Delay

*Id* `DLAY`

Echo with feedback, damping and smooth, modulatable delay time.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to delay. |
| Time | Control | 0.35 | 0.001 to 4, log | Delay time in seconds. For tempo sync: 60 / BPM is one beat (0.428 s at 140 BPM), times 0.75 for a dotted eighth. |
| Feedback | Control | 0.4 | -0.98 to 0.98 | How much of each echo feeds back. Negative values flip the polarity of alternate echoes. |
| Mix | Control | 0.35 | 0 to 1 | Dry/wet balance. |
| Damping | Control | 0.3 | 0 to 1 | Lowpass in the feedback path, so each repeat is darker than the last. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The input plus its echoes. |

Turning the Time knob glides over 50 ms, like a tape delay, instead of clicking. A connected signal (for example a slow LFO) is followed exactly, which gives chorus-like warble. Memory is reserved for 4 seconds, so put long delays in the global section rather than per voice. For stereo ping-pong, use two Delays with different times on the left and right channels.

## Chorus

*Id* `CHOR`

Classic chorus from modulated delay voices, mono in, stereo out.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to thicken. |
| Rate | Control | 0.8 | 0.01 to 10, log | Speed of the modulation in Hz. |
| Depth | Control | 0.5 | 0 to 1 | How far the delay sweeps (up to ±5 ms). |
| Voices | Control | 2 | 1 to 4, whole numbers | Delay voices per side; more voices are thicker. |
| Stereo | Control | 1 | 0 to 1 | 0 is mono, 1 sweeps the left and right sides 90° apart for width. |
| Mix | Control | 0.5 | 0 to 1 | Dry/wet balance. |

| Output | Type | Description |
|---|---|---|
| Left | Audio | Left channel. |
| Right | Audio | Right channel. |

At high Rate and low Depth it imitates a rotary speaker; at low Rate and moderate Depth, a classic ensemble.

## Flanger

*Id* `FLNG`

The jet-swoosh comb sweep of a short modulated delay with feedback.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to flange. |
| Rate | Control | 0.25 | 0.01 to 10, log | Sweep speed in Hz. |
| Depth | Control | 0.7 | 0 to 1 | Sweep range (up to about 8 ms). |
| Feedback | Control | 0.5 | -0.95 to 0.95 | Resonance of the comb; negative values give a hollower sound. |
| Mix | Control | 0.5 | 0 to 1 | Dry/wet balance; 0.5 gives the deepest notches. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The flanged signal. |

Works best on bright, sustained sounds: noise, pads, distorted leads, drums.

## Phaser

*Id* `PHAS`

A chain of all-pass filters swept by an LFO: soft, swirling notches.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to phase. |
| Rate | Control | 0.3 | 0.01 to 10, log | Sweep speed in Hz. |
| Depth | Control | 0.7 | 0 to 1 | Sweep range, up to ±3 octaves around Center. |
| Stages | Control | 4 | 2 to 12, whole numbers | Number of all-pass stages; more stages give more notches. |
| Feedback | Control | 0.5 | -0.95 to 0.95 | Resonance; negative values move the peaks. |
| Mix | Control | 0.5 | 0 to 1 | Dry/wet balance; 0.5 gives the classic notches. |
| Center | Pitch | 800 | 50 to 10000, log | Centre frequency of the sweep in Hz. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The phased signal. |

Slow phasing (0.1-0.3 Hz) on a Reese bass or pad adds slow movement without changing the tone much.

## Reverb

*Id* `RVRB`

Smooth stereo algorithmic reverb (an 8-line feedback delay network).

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | Left (or mono) input. |
| In Right | Audio (signal) | silence | - | Right input. Left and right are mixed to mono before the reverb, and the output is stereo. |
| Size | Control | 0.6 | 0 to 1 | Room size; scales all the delay lengths. |
| Decay | Control | 2.5 | 0.1 to 30, log | Seconds for the tail to fall by 60 dB (RT60). |
| Damping | Control | 0.4 | 0 to 1 | How much faster high frequencies decay than lows; higher is darker. |
| Width | Control | 1 | 0 to 1 | Stereo width of the tail; 0 is mono. |
| Mix | Control | 0.3 | 0 to 1 | Dry/wet balance. |
| Pre-Delay | Control | 10 | 0 to 200 | Gap in milliseconds before the reverb starts; keeps the dry sound clear. |

| Output | Type | Description |
|---|---|---|
| Left | Audio | Left output. |
| Right | Audio | Right output. |

The input is diffused by four all-pass filters, then circulates through eight slowly modulated delay lines mixed by a lossless matrix, for a dense tail without metallic ringing. Always put it in the global section; per voice it would cost sixteen reverbs. Decay and Damping update once per block.

## Compressor

*Id* `COMP`

Stereo-linked feed-forward compressor with soft knee, peak or RMS detection and sidechain.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | Left (or mono) input. |
| In Right | Audio (signal) | silence | - | Right input; both channels always get the same gain, so the stereo image holds. |
| Sidechain | Audio (signal) | silence | - | External detector signal, used when Sidechain Source is External (for example a kick, for ducking). |
| Threshold | Control | -18 | -60 to 0 | Level in dB above which gain reduction starts. |
| Ratio | Control | 4 | 1 to 100, log | How strongly levels above the threshold are reduced (4 means 4 dB in gives 1 dB out). 20 and up is limiting. |
| Attack | Control | 0.01 | 0.0001 to 1, log | How fast the compressor reacts, in seconds. |
| Release | Control | 0.1 | 0.005 to 5, log | How fast it recovers, in seconds. |
| Knee | Control | 6 | 0 to 24 | Width in dB of the soft transition around the threshold; 0 is a hard knee. |
| Makeup Gain | Control | 0 | -12 to 36 | Gain in dB added after compression. |
| Detection | Control (choice) | Peak | Peak, RMS | Peak reacts to waveform peaks (punchy, controlling); RMS to average loudness (smoother, musical). |
| Sidechain Source | Control (choice) | Internal | Internal, External | Internal detects from the inputs; External from Sidechain. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | Left output. |
| Out Right | Audio | Right output. |
| Gain Reduction | Control | Current reduction in dB (0 or more). Use it to drive other modulation, such as ducking a filter. |

Attack and Release update once per block.

## Limiter

*Id* `LIMT`

Lookahead brickwall limiter: no sample ever exceeds the ceiling.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | Left (or mono) input. |
| In Right | Audio (signal) | silence | - | Right input (stereo-linked). |
| Ceiling | Control | -0.3 | -24 to 0 | Maximum output level in dB. |
| Release | Control | 0.05 | 0.001 to 2, log | How fast the gain recovers after a peak, in seconds. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | Left output. |
| Out Right | Audio | Right output. |
| Gain Reduction | Control | Current reduction in dB. |

It looks 3 ms ahead and moves the gain smoothly, so peaks are caught without clicks. This adds latency: 143 samples at 48 kHz. It limits sample peaks; peaks between samples can still exceed the ceiling slightly after digital-to-analog conversion, so leave -0.3 to -1 dB. End the global section of every loud patch with one.

## Multiband Compressor

*Id* `MBCP`

OTT-style three-band upward and downward compressor, for the dense "in your face" texture of modern bass.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | Left (or mono) input. |
| In Right | Audio (signal) | silence | - | Right input (stereo-linked). |
| Depth | Control | 1 | 0 to 1 | Amount of the effect; 0 bypasses it (the bands sum back to the original). |
| Time | Control | 0.3 | 0 to 1 | Speed: 0 is fast and aggressive, 1 slow and smooth. |
| Upward | Control | 1 | 0 to 1 | Amount of upward compression (quiet details brought up). |
| Downward | Control | 1 | 0 to 1 | Amount of downward compression (loud parts brought down). |
| Low Split | Control | 120 | 40 to 1000, log | Crossover between the low and mid bands, in Hz. |
| High Split | Control | 2500 | 500 to 10000, log | Crossover between the mid and high bands, in Hz. |
| Low Gain | Control | 0 | -24 to 24 | Trim for the low band, in dB. |
| Mid Gain | Control | 0 | -24 to 24 | Trim for the mid band, in dB. |
| High Gain | Control | 0 | -24 to 24 | Trim for the high band, in dB (a few dB of boost is the classic OTT brightness). |
| Output Gain | Control | 0 | -24 to 24 | Make-up gain for the sum, in dB. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | Left output. |
| Out Right | Audio | Right output. |

Each band is compressed down at 6:1 above -24 dB and lifted at 3:1 below -36 dB, by up to 24 dB. Nothing below -80 dB is lifted, so silence stays silent. Heavy settings squash a full-scale sound by about 20 dB, so use Output Gain as make-up (around +12 to +18 dB), as with Xfer's OTT. No latency. The bass samples use it on the growl layer, not on the sub.
