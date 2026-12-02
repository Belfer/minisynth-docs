
# Node reference

Every node in MiniSynth, by category. Each node's page lists its pins with their [types](concepts/signals.md), defaults and ranges.

**72 nodes.** Inputs marked *(signal)* are silent when nothing is connected; every other unconnected input takes the value you set in the Inspector. Promote one to a [variable](concepts/parameters.md) to put it on the Controls tab and automate it from your DAW.

## Inputs and outputs

The boundary nodes that connect a patch to the notes you play and to the speakers. See [Voices and the global section](concepts/sections.md). [Open the Inputs and outputs page](nodes/io.md).

| Node | Id | What it does |
|---|---|---|
| [Voice Input](nodes/io.md#voice-input) | `VINP` | The start of the per-voice section: what the note being played is. |
| [Voice Output](nodes/io.md#voice-output) | `VOUT` | The end of the per-voice section: each voice's sound, summed with all other voices into Voice Mix. |
| [Voice Mix](nodes/io.md#voice-mix) | `VMIX` | The start of the global section: the sum of all voices. |
| [Master Output](nodes/io.md#master-output) | `MOUT` | The instrument's final output. |
| [Variable](nodes/io.md#variable) | `VARG` | Outputs the value of one of the synth's variables: its controls on the Controls tab and in the DAW. |

## Generators

Sound sources: oscillators, noise, FM, additive, sample playback and granular. [Open the Generators page](nodes/generators.md).

| Node | Id | What it does |
|---|---|---|
| [Oscillator](nodes/generators.md#oscillator) | `OSC ` | The classic band-limited oscillator: sine, saw, square (pulse) and triangle. |
| [Noise](nodes/generators.md#noise) | `NOIS` | White noise. |
| [Wavetable Oscillator](nodes/generators.md#wavetable-oscillator) | `WTOS` | Wavetable oscillator with smooth frame morphing, phase modulation and alias-free rendering. |
| [Unison Oscillator](nodes/generators.md#unison-oscillator) | `UNIS` | Up to 16 detuned oscillators spread across the stereo field: supersaws and thick leads. |
| [Sub Oscillator](nodes/generators.md#sub-oscillator) | `SUBO` | A clean oscillator one or more octaves below the input frequency, for sub bass. |
| [FM Operator](nodes/generators.md#fm-operator) | `FMOP` | One FM operator: chain several to build DX-style FM synths. |
| [FM Oscillator](nodes/generators.md#fm-oscillator) | `FMOS` | A complete two-operator FM voice in one node. |
| [Additive Oscillator](nodes/generators.md#additive-oscillator) | `ADDO` | Up to 64 sine partials shaped by spectral controls or by a loaded curve. |
| [Sample Player](nodes/generators.md#sample-player) | `SMPL` | Plays a loaded WAV sample with pitch, speed, looping, reverse and retriggering. |
| [Plucked String](nodes/generators.md#plucked-string) | `PLUK` | A physically modelled plucked string (Karplus-Strong): guitars, lutes, harps, pizzicato. |
| [Granular Oscillator](nodes/generators.md#granular-oscillator) | `GRAN` | A grain cloud from a loaded sample: textures, pads and time-stretched sound. |

## Modulators

Signals that move other parameters over time: envelopes, LFOs, random sources and followers. [Open the Modulators page](nodes/modulators.md).

| Node | Id | What it does |
|---|---|---|
| [ADSR](nodes/modulators.md#adsr) | `ADSR` | Attack-decay-sustain-release envelope generator driven by a gate signal. |
| [LFO](nodes/modulators.md#lfo) | `LFO ` | Low-frequency oscillator for modulation, with seven shapes, reset and a cycle trigger. |
| [Sample & Hold](nodes/modulators.md#sample-hold) | `SNH ` | Grabs the input's value on each trigger and holds it until the next. |
| [Random Generator](nodes/modulators.md#random-generator) | `RNDG` | Random values at a set rate within a range, stepped or smoothly gliding. |
| [Slew Limiter](nodes/modulators.md#slew-limiter) | `SLEW` | Limits how fast a signal can change: glide, smoothing, and shaped envelopes. |
| [Envelope Follower](nodes/modulators.md#envelope-follower) | `ENVF` | Turns an audio signal's loudness into a control signal. |

## Filters

Tone shaping: lowpass, highpass, resonant, vowel, comb and EQ. [Open the Filters page](nodes/filters.md).

| Node | Id | What it does |
|---|---|---|
| [Filter](nodes/filters.md#filter) | `SVF ` | State-variable filter with simultaneous lowpass, bandpass and highpass outputs. |
| [Ladder Filter](nodes/filters.md#ladder-filter) | `LADR` | A Moog-style 4-pole transistor ladder filter with drive and self-oscillation. |
| [Comb Filter](nodes/filters.md#comb-filter) | `COMB` | A tuned feedback comb: metallic resonances, flanging and physical-modelling tones. |
| [Formant Filter](nodes/filters.md#formant-filter) | `FRMT` | Five-band vowel filter that morphs continuously between A, E, I, O and U. |
| [Multimode Filter](nodes/filters.md#multimode-filter) | `MMFL` | State-variable filter with six selectable modes, drive, and all outputs at once. |
| [Parametric EQ](nodes/filters.md#parametric-eq) | `PEQ ` | One EQ band (peak, shelves, pass filters, notch) that stays smooth when modulated. |

## Distortion

Nonlinear processing. Every distortion node except the Bitcrusher runs at twice the sample rate with anti-aliasing (63 samples of latency); see [Sound quality and latency](concepts/quality.md). [Open the Distortion page](nodes/distortion.md).

| Node | Id | What it does |
|---|---|---|
| [Saturation](nodes/distortion.md#saturation) | `SATU` | Drive into one of six saturation curves, alias-free. |
| [Waveshaper](nodes/distortion.md#waveshaper) | `WSHP` | Transfer-curve distortion with four morphing curve families, or your own curve. |
| [Wavefolder](nodes/distortion.md#wavefolder) | `WFLD` | West-coast wavefolding: the signal is reflected back each time it crosses ±1. |
| [Bitcrusher](nodes/distortion.md#bitcrusher) | `BCRS` | Lo-fi bit-depth and sample-rate reduction. |
| [Ring Modulator](nodes/distortion.md#ring-modulator) | `RING` | Multiplies two audio signals: sum and difference tones, metallic and bell-like. |
| [Frequency Shifter](nodes/distortion.md#frequency-shifter) | `FSHF` | Shifts every frequency by the same number of Hz (not a pitch shifter). |
| [Rectifier](nodes/distortion.md#rectifier) | `RECT` | Full- or half-wave rectification for audio: octave-up and gritty tones. |
| [Dynamic Distortion](nodes/distortion.md#dynamic-distortion) | `DDST` | A distortion whose character morphs with one control, for moving bass timbres. |

## Effects

Time-based effects and dynamics. Most belong in the global section, after Voice Mix, so they run once for all voices. [Open the Effects page](nodes/effects.md).

| Node | Id | What it does |
|---|---|---|
| [Delay](nodes/effects.md#delay) | `DLAY` | Echo with feedback, damping and smooth, modulatable delay time. |
| [Chorus](nodes/effects.md#chorus) | `CHOR` | Classic chorus from modulated delay voices, mono in, stereo out. |
| [Flanger](nodes/effects.md#flanger) | `FLNG` | The jet-swoosh comb sweep of a short modulated delay with feedback. |
| [Phaser](nodes/effects.md#phaser) | `PHAS` | A chain of all-pass filters swept by an LFO: soft, swirling notches. |
| [Reverb](nodes/effects.md#reverb) | `RVRB` | Smooth stereo algorithmic reverb (an 8-line feedback delay network). |
| [Compressor](nodes/effects.md#compressor) | `COMP` | Stereo-linked feed-forward compressor with soft knee, peak or RMS detection and sidechain. |
| [Limiter](nodes/effects.md#limiter) | `LIMT` | Lookahead brickwall limiter: no sample ever exceeds the ceiling. |
| [Multiband Compressor](nodes/effects.md#multiband-compressor) | `MBCP` | OTT-style three-band upward and downward compressor, for the dense "in your face" texture of modern bass. |

## Math and logic

Arithmetic, mapping and logic for building modulation. Every pin carries a plain number, so these work on audio and control signals alike. [Open the Math and logic page](nodes/math.md).

| Node | Id | What it does |
|---|---|---|
| [Add](nodes/math.md#add) | `ADD ` | Adds two signals: A + B. |
| [Multiply](nodes/math.md#multiply) | `MUL ` | Multiplies two signals: A x B. |
| [Scale Offset](nodes/math.md#scale-offset) | `SCOF` | In x Scale + Offset: maps a signal into a new range. |
| [Constant](nodes/math.md#constant) | `CNST` | Outputs a fixed value you can automate. |
| [Note To Freq](nodes/math.md#note-to-freq) | `N2F ` | Converts a MIDI note number (plus a semitone offset) to a frequency in Hz. |
| [Attenuverter](nodes/math.md#attenuverter) | `ATNV` | In x Amount + Offset, with Amount from -1 to 1: scale, invert and offset a modulator. |
| [Min / Max](nodes/math.md#min-max) | `MNMX` | The smaller and the larger of two signals. |
| [Clamp](nodes/math.md#clamp) | `CLMP` | Keeps a signal between two limits. |
| [Divide](nodes/math.md#divide) | `DIV ` | Divides two signals: A / B. |
| [Absolute](nodes/math.md#absolute) | `ABS ` | The absolute value: \|In\|. |
| [Invert](nodes/math.md#invert) | `INV ` | Flips the sign: -In. |
| [Quantizer](nodes/math.md#quantizer) | `QNTZ` | Rounds a signal to steps of 1 / Divisions. |
| [Comparator](nodes/math.md#comparator) | `CMPR` | A gate that is on while A is greater than B. |
| [Gate](nodes/math.md#gate) | `GATE` | Turns any signal into a clean gate, with hysteresis against chatter. |
| [Trigger](nodes/math.md#trigger) | `TRIG` | A one-sample trigger each time a signal crosses a threshold upward. |

## Utilities

Mixing, stereo tools, gain and clean-up. [Open the Utilities page](nodes/utilities.md).

| Node | Id | What it does |
|---|---|---|
| [Soft Clipper](nodes/utilities.md#soft-clipper) | `SCLP` | Transparent below a threshold, then rounds peaks off smoothly up to 0 dBFS. |
| [Mixer 4](nodes/utilities.md#mixer-4) | `MIX4` | Four-channel mixer with level and pan per channel and a master level. |
| [Mixer 8](nodes/utilities.md#mixer-8) | `MIX8` | Eight-channel mixer with level and pan per channel and a master level. |
| [Panner](nodes/utilities.md#panner) | `PAN ` | Places a mono signal in the stereo field. |
| [Crossfader](nodes/utilities.md#crossfader) | `XFAD` | Blends between two signals. |
| [Stereo Width](nodes/utilities.md#stereo-width) | `WIDE` | Narrows or widens a stereo signal (mid/side). |
| [Mid-Side Encoder](nodes/utilities.md#mid-side-encoder) | `MSEN` | Converts left/right into mid (the sum) and side (the difference). |
| [Mid-Side Decoder](nodes/utilities.md#mid-side-decoder) | `MSDE` | Converts mid and side back into left and right. |
| [DC Blocker](nodes/utilities.md#dc-blocker) | `DCBL` | Removes DC offset (5 Hz high-pass). |
| [High-pass DC Filter](nodes/utilities.md#high-pass-dc-filter) | `HPDC` | A clean 12 dB/octave high-pass for cleaning up the low end. |
| [Stereo Balance](nodes/utilities.md#stereo-balance) | `BALN` | Shifts a stereo signal left or right. |
| [Utility Gain](nodes/utilities.md#utility-gain) | `GAIN` | A smoothed gain stage in dB. |
| [Audio Rectifier](nodes/utilities.md#audio-rectifier) | `AREC` | Rectification that keeps the DC: for envelopes and control signals. |
