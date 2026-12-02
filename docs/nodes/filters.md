
# Filters

Tone shaping: lowpass, highpass, resonant, vowel, comb and EQ.

- [Filter](nodes/filters.md#filter)
- [Ladder Filter](nodes/filters.md#ladder-filter)
- [Comb Filter](nodes/filters.md#comb-filter)
- [Formant Filter](nodes/filters.md#formant-filter)
- [Multimode Filter](nodes/filters.md#multimode-filter)
- [Parametric EQ](nodes/filters.md#parametric-eq)

## Filter

*Id* `SVF `

State-variable filter with simultaneous lowpass, bandpass and highpass outputs.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio | 0 | -1 to 1 | The signal to filter. |
| Cutoff | Pitch | 2000 | 20 to 20000, log | Cutoff frequency in Hz. Can be modulated at audio rate. |
| Resonance | Control | 0.2 | 0 to 1 | Emphasis at the cutoff, 0 to 1. |

| Output | Type | Description |
|---|---|---|
| Low | Audio | Lowpass output (12 dB/octave). |
| Band | Audio | Bandpass output. |
| High | Audio | Highpass output (12 dB/octave). |

A zero-delay-feedback (TPT) state-variable filter, stable under fast modulation. For more modes and drive use the Multimode Filter; for a classic analog sound, the Ladder Filter.

Note that In is not a signal-only input: when unconnected it becomes a parameter (a constant), which is rarely useful.

## Ladder Filter

*Id* `LADR`

A Moog-style 4-pole transistor ladder filter with drive and self-oscillation.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to filter. |
| Cutoff | Pitch | 1000 | 20 to 20000, log | Cutoff frequency in Hz. Can be modulated at audio rate. |
| Resonance | Control | 0.3 | 0 to 1 | Feedback around the ladder. It self-oscillates (rings as a sine at the cutoff) above about 0.95. |
| Drive | Control | 0 | -24 to 36 | Gain in dB into the soft-clipping input stage. 0 dB is nearly clean; more drive saturates. |
| Filter Mode | Control (choice) | LP 24 | LP 24, LP 12, BP, HP 12, HP 24 | LP 24 (classic Moog), LP 12, BP, HP 12 or HP 24, all mixed from the four stages. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The filtered signal. |

Each of the four stages saturates like the transistors of the analog circuit, and the whole loop is solved without the usual one-sample delay, so resonance stays in tune up to high cutoffs. As in the original, turning up resonance thins the bass in the lowpass modes, and self-oscillation is fairly quiet (about 0.1). It isn't oversampled, so extreme drive near the top of the range can alias slightly.

This is the filter for acid basslines (high resonance, snappy envelope), warm pads and leads.

## Comb Filter

*Id* `COMB`

A tuned feedback comb: metallic resonances, flanging and physical-modelling tones.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to filter. |
| Delay Time | Control | 5 | 0.1 to 100, log | The delay in milliseconds. The resonance is at 1000 / Delay Time Hz and its harmonics. |
| Feedback | Control | 0.7 | -0.99 to 0.99 | How long the resonance rings. Negative feedback gives odd harmonics only, an octave lower. |
| Damping | Control | 0.2 | 0 to 1 | Lowpass inside the loop, so high harmonics die faster (more natural, string-like). |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The input plus the comb's resonance. |

Delay changes made with the knob glide over 5 ms instead of clicking; a connected signal is followed exactly, so it can be swept by an LFO. With feedback close to ±0.99 a resonance can be up to 100 times louder than the input, so follow it with a gain stage if needed.

## Formant Filter

*Id* `FRMT`

Five-band vowel filter that morphs continuously between A, E, I, O and U.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to filter; bright, harmonic sources (saws, distorted sounds) work best. |
| Vowel Position | Control | 0 | 0 to 4 | 0 = A, 1 = E, 2 = I, 3 = O, 4 = U; in-between values morph. |
| Formant Shift | Control | 0 | -24 to 24 | Moves all formants up or down in semitones (a smaller or larger "mouth"). |
| Resonance | Control | 0.5 | 0 to 1 | Bandwidth of the formants: 0 wide and soft, 0.5 natural, 1 narrow and whistling. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The vowel-shaped signal. |

Uses the first five formants of a tenor voice. Because of the vowel order, a sweep from A to U passes through E, I and O. For a direct "u-a" movement, use band-passes swept together instead, as the dubstep growl samples do. Broadband input comes out quieter, because only the formant regions pass.

## Multimode Filter

*Id* `MMFL`

State-variable filter with six selectable modes, drive, and all outputs at once.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to filter. |
| Cutoff | Pitch | 1000 | 20 to 20000, log | Cutoff frequency in Hz. Can be modulated at audio rate. |
| Resonance | Control | 0.2 | 0 to 1 | Emphasis at the cutoff, from Q 0.5 to about 100. |
| Mode | Control (choice) | Low | Low, Band, High, Notch, Peak, All-pass | Which response goes to Out: Low, Band, High, Notch, Peak or All-pass. |
| Drive | Control | 0 | -24 to 36 | Gain in dB into a soft clipper before the filter. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The response selected by Mode. |
| Low | Audio | Lowpass output (12 dB/octave). |
| Band | Audio | Bandpass output (its peak gain rises with resonance). |
| High | Audio | Highpass output (12 dB/octave). |
| Notch | Audio | Notch output. |

All outputs come from one filter, so using several of them costs nothing extra.

## Parametric EQ

*Id* `PEQ `

One EQ band (peak, shelves, pass filters, notch) that stays smooth when modulated.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to equalise. |
| Frequency | Pitch | 1000 | 20 to 20000, log | Centre or corner frequency in Hz. |
| Gain | Control | 0 | -24 to 24 | Boost or cut in dB (Peak and the shelves). |
| Q | Control | 0.707 | 0.1 to 18, log | Bandwidth for Peak, Band-pass and Notch; slope for the shelves; resonance for the pass filters (0.707 is flat). |
| Filter Type | Control (choice) | Peak | Peak, Low Shelf, High Shelf, Low-pass, High-pass, Band-pass, Notch | Peak, Low Shelf, High Shelf, Low-pass, High-pass, Band-pass or Notch. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The equalised signal. |

It stays clean while Frequency, Gain or Q are modulated, so it doubles as a sweepable resonant filter: a Peak band with high Gain and Q swept by an LFO makes a vowel-like formant. The pass filters are 12 dB/octave; chain two for 24.
