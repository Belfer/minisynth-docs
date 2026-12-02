
# Distortion

Nonlinear processing. Every distortion node except the Bitcrusher runs at twice the sample rate with anti-aliasing (63 samples of latency); see [Sound quality and latency](concepts/quality.md).

- [Saturation](nodes/distortion.md#saturation)
- [Waveshaper](nodes/distortion.md#waveshaper)
- [Wavefolder](nodes/distortion.md#wavefolder)
- [Bitcrusher](nodes/distortion.md#bitcrusher)
- [Ring Modulator](nodes/distortion.md#ring-modulator)
- [Frequency Shifter](nodes/distortion.md#frequency-shifter)
- [Rectifier](nodes/distortion.md#rectifier)
- [Dynamic Distortion](nodes/distortion.md#dynamic-distortion)

## Saturation

*Id* `SATU`

Drive into one of six saturation curves, alias-free.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to saturate. |
| Drive | Control | 12 | -24 to 48 | Gain in dB into the curve. Higher is more distorted. |
| Curve | Control (choice) | Tanh | Soft Clip, Hard Clip, Tanh, Arctangent, Cubic, Asymmetric | Soft Clip (gentle), Hard Clip (aggressive), Tanh (warm), Arctangent, Cubic (smooth, flat above its knee) or Asymmetric (adds even harmonics, tube-like). |
| Mix | Control | 1 | 0 to 1 | Dry/wet balance: 0 is the clean input, 1 fully saturated. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The saturated signal. |

Small signals pass at unity for every curve, so Drive sets how hard you push into it. See [Anti-aliasing](concepts/quality.md) for how the distortion nodes stay clean.

## Waveshaper

*Id* `WSHP` · *Loads* a curve (WAV, via *Load WAV...* in the Inspector)

Transfer-curve distortion with four morphing curve families, or your own curve.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to shape. |
| Drive | Control | 0 | -24 to 36 | Gain in dB into the curve. |
| Shape | Control | 0.3 | 0 to 1 | Morphs within the chosen family (see the table below); can be modulated. |
| Bias | Control | 0 | -1 to 1 | Offset added before the curve. It makes the curve asymmetric, adding even harmonics; the resulting DC is removed. |
| Mix | Control | 1 | 0 to 1 | Dry/wet balance. |
| Curve | Control (choice) | Sine Fold | Sine Fold, Chebyshev, Power, Staircase, Custom | Sine Fold, Chebyshev, Power, Staircase, or Custom (your loaded curve). |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The shaped signal. |

| Curve | Shape sweeps |
|---|---|
| Sine Fold | from soft saturation up to four folds |
| Chebyshev | which harmonic a full-scale sine turns into (1st to 8th) |
| Power | from clean to a hard knee |
| Staircase | a smoothed quantiser with 2 to 16 steps |

**Custom curves**: load a WAV with *Load WAV...*; its samples are the output values for inputs from -1 to 1. Without a loaded curve, Custom passes the signal through unchanged.

## Wavefolder

*Id* `WFLD`

West-coast wavefolding: the signal is reflected back each time it crosses ±1.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to fold. |
| Fold Amount | Control | 0.3 | 0 to 1 | Gain into the folder, 1x to 16x. More gain means more folds and a brighter sound. |
| Symmetry | Control | 0 | -0.9 to 0.9 | Folds the positive and negative halves by different amounts, adding even harmonics. |
| Bias | Control | 0 | -1 to 1 | Offset before folding. |
| Mix | Control | 1 | 0 to 1 | Dry/wet balance. |
| Fold Type | Control (choice) | Triangle | Triangle, Sine | Triangle (sharp folds) or Sine (smoother, Buchla-like). |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The folded signal. |

Unlike clipping, folding keeps adding harmonics as you push harder, so sweeping Fold Amount with an envelope gives an animated brightness. At Fold Amount 0, signals below full scale pass through unchanged.

## Bitcrusher

*Id* `BCRS`

Lo-fi bit-depth and sample-rate reduction.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to crush. |
| Bit Depth | Control | 8 | 1 to 24 | Resolution. 24 is transparent, 8 is classic lo-fi, 1-3 is extreme. Fractional values sweep smoothly. |
| Sample Rate | Control | 8000 | 100 to 96000, log | The reduced sample rate in Hz. Lower values alias more. |
| Dither | Control (choice) | Off | Off, On | Adds a little noise before quantising, which smooths low bit depths. |
| Mix | Control | 1 | 0 to 1 | Dry/wet balance. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The crushed signal. |

The aliasing is the point here, so this node is deliberately not oversampled. Because the rate is set in Hz, it sounds the same at any host sample rate.

## Ring Modulator

*Id* `RING`

Multiplies two audio signals: sum and difference tones, metallic and bell-like.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Carrier | Audio (signal) | silence | - | The main signal. |
| Modulator | Audio (signal) | silence | - | The signal it is multiplied by. |
| Mix | Control | 1 | 0 to 1 | 0 is the carrier alone, 1 the product. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | Carrier x Modulator. |

Two sines at 1000 Hz and 300 Hz become 700 Hz and 1300 Hz; the originals disappear. It's computed at twice the sample rate, so sum frequencies above Nyquist don't fold back.

## Frequency Shifter

*Id* `FSHF`

Shifts every frequency by the same number of Hz (not a pitch shifter).

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to shift. |
| Shift | Control | 100 | -5000 to 5000 | Hz added to every component; negative values shift down. |
| Mix | Control | 1 | 0 to 1 | Dry/wet balance. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | Shifted up by Shift. |
| Mirror | Audio | Shifted the other way (down by Shift). |

Every partial moves by the same amount, so harmonic sounds become inharmonic: small shifts (1-10 Hz) give phasing and beating, large ones are metallic and robotic. It uses a Hilbert transformer for single-sideband modulation; the unwanted sideband is at least 44 dB down from 100 Hz to 15 kHz. No latency.

## Rectifier

*Id* `RECT`

Full- or half-wave rectification for audio: octave-up and gritty tones.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to rectify. |
| Mode | Control (choice) | Full | Full, Half | Full (\|x\|, an octave up for simple waves) or Half (removes the negative half). |
| Mix | Control | 1 | 0 to 1 | Dry/wet balance. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The rectified signal, with the DC removed. |

For control signals where the DC matters, use the Audio Rectifier (Utility) instead.

## Dynamic Distortion

*Id* `DDST`

A distortion whose character morphs with one control, for moving bass timbres.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to distort. |
| Drive | Control | 12 | -24 to 48 | Gain in dB into the curve. |
| Modulation | Control | 0 | 0 to 1 | Morphs the curve from warm tanh (0) through asymmetric (1/3) and sine folding (2/3) to hard triangle folding (1). Connect an LFO or envelope. |
| Mix | Control | 1 | 0 to 1 | Dry/wet balance. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The distorted signal. |

The curves crossfade smoothly, so fast modulation stays clean. At Modulation 0 it is identical to Saturation's Tanh curve.
