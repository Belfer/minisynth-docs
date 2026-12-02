
# Utilities

Mixing, stereo tools, gain and clean-up.

- [Soft Clipper](nodes/utilities.md#soft-clipper)
- [Mixer 4](nodes/utilities.md#mixer-4)
- [Mixer 8](nodes/utilities.md#mixer-8)
- [Panner](nodes/utilities.md#panner)
- [Crossfader](nodes/utilities.md#crossfader)
- [Stereo Width](nodes/utilities.md#stereo-width)
- [Mid-Side Encoder](nodes/utilities.md#mid-side-encoder)
- [Mid-Side Decoder](nodes/utilities.md#mid-side-decoder)
- [DC Blocker](nodes/utilities.md#dc-blocker)
- [High-pass DC Filter](nodes/utilities.md#high-pass-dc-filter)
- [Stereo Balance](nodes/utilities.md#stereo-balance)
- [Utility Gain](nodes/utilities.md#utility-gain)
- [Audio Rectifier](nodes/utilities.md#audio-rectifier)

## Soft Clipper

*Id* `SCLP`

Transparent below a threshold, then rounds peaks off smoothly up to 0 dBFS.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal to protect. |
| Threshold | Control | -1 | -24 to 0 | Level in dB where clipping begins. 0 dB is a hard clip at full scale. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The clipped signal, never above 0 dBFS. |

Put it before a Limiter at the end of a loud patch: it shaves peaks with a little warmth so the limiter works less. Like the distortion nodes it runs at 2x with anti-aliasing, adding 63 samples of latency.

## Mixer 4

*Id* `MIX4`

Four-channel mixer with level and pan per channel and a master level.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In 1 | Audio (signal) | silence | - | Channel 1 input. |
| Level 1 | Control | 1 | 0 to 2 | Channel 1 level (1 = unity). |
| Pan 1 | Control | 0 | -1 to 1 | Channel 1 position, -1 (left) to 1 (right). |
| In 2 | Audio (signal) | silence | - | Channel 2 input. |
| Level 2 | Control | 1 | 0 to 2 | Channel 2 level (1 = unity). |
| Pan 2 | Control | 0 | -1 to 1 | Channel 2 position, -1 (left) to 1 (right). |
| In 3 | Audio (signal) | silence | - | Channel 3 input. |
| Level 3 | Control | 1 | 0 to 2 | Channel 3 level (1 = unity). |
| Pan 3 | Control | 0 | -1 to 1 | Channel 3 position, -1 (left) to 1 (right). |
| In 4 | Audio (signal) | silence | - | Channel 4 input. |
| Level 4 | Control | 1 | 0 to 2 | Channel 4 level (1 = unity). |
| Pan 4 | Control | 0 | -1 to 1 | Channel 4 position, -1 (left) to 1 (right). |
| Master | Control | 1 | 0 to 2 | Overall output level. |

| Output | Type | Description |
|---|---|---|
| Left | Audio | Left mix. |
| Right | Audio | Right mix. |

Each channel is mono. Panning uses a balance law: at the centre the channel reaches both sides at full level, and panning turns down the opposite side. Put a stereo source on two channels panned hard left and right. Levels, pans and the master are smoothed over 10 ms. Chain mixers for more channels, or use Mixer 8.

## Mixer 8

*Id* `MIX8`

Eight-channel mixer with level and pan per channel and a master level.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In 1 | Audio (signal) | silence | - | Channel 1 input. |
| Level 1 | Control | 1 | 0 to 2 | Channel 1 level (1 = unity). |
| Pan 1 | Control | 0 | -1 to 1 | Channel 1 position, -1 (left) to 1 (right). |
| In 2 | Audio (signal) | silence | - | Channel 2 input. |
| Level 2 | Control | 1 | 0 to 2 | Channel 2 level (1 = unity). |
| Pan 2 | Control | 0 | -1 to 1 | Channel 2 position, -1 (left) to 1 (right). |
| In 3 | Audio (signal) | silence | - | Channel 3 input. |
| Level 3 | Control | 1 | 0 to 2 | Channel 3 level (1 = unity). |
| Pan 3 | Control | 0 | -1 to 1 | Channel 3 position, -1 (left) to 1 (right). |
| In 4 | Audio (signal) | silence | - | Channel 4 input. |
| Level 4 | Control | 1 | 0 to 2 | Channel 4 level (1 = unity). |
| Pan 4 | Control | 0 | -1 to 1 | Channel 4 position, -1 (left) to 1 (right). |
| In 5 | Audio (signal) | silence | - | Channel 5 input. |
| Level 5 | Control | 1 | 0 to 2 | Channel 5 level (1 = unity). |
| Pan 5 | Control | 0 | -1 to 1 | Channel 5 position, -1 (left) to 1 (right). |
| In 6 | Audio (signal) | silence | - | Channel 6 input. |
| Level 6 | Control | 1 | 0 to 2 | Channel 6 level (1 = unity). |
| Pan 6 | Control | 0 | -1 to 1 | Channel 6 position, -1 (left) to 1 (right). |
| In 7 | Audio (signal) | silence | - | Channel 7 input. |
| Level 7 | Control | 1 | 0 to 2 | Channel 7 level (1 = unity). |
| Pan 7 | Control | 0 | -1 to 1 | Channel 7 position, -1 (left) to 1 (right). |
| In 8 | Audio (signal) | silence | - | Channel 8 input. |
| Level 8 | Control | 1 | 0 to 2 | Channel 8 level (1 = unity). |
| Pan 8 | Control | 0 | -1 to 1 | Channel 8 position, -1 (left) to 1 (right). |
| Master | Control | 1 | 0 to 2 | Overall output level. |

| Output | Type | Description |
|---|---|---|
| Left | Audio | Left mix. |
| Right | Audio | Right mix. |

The same as Mixer 4 with eight channels.

## Panner

*Id* `PAN `

Places a mono signal in the stereo field.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The mono signal. |
| Pan | Control | 0 | -1 to 1 | Position, -1 (left) to 1 (right). |
| Law | Control (choice) | Equal Power | Equal Power, Linear, Balance | Equal Power keeps loudness constant (-3 dB per side at the centre); Linear is -6 dB at the centre; Balance keeps the centre at full level and only turns down the far side. |

| Output | Type | Description |
|---|---|---|
| Left | Audio | Left channel. |
| Right | Audio | Right channel. |

Modulate Pan with an LFO for auto-pan.

## Crossfader

*Id* `XFAD`

Blends between two signals.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| A | Audio (signal) | silence | - | First signal (Mix = 0). |
| B | Audio (signal) | silence | - | Second signal (Mix = 1). |
| Mix | Control | 0.5 | 0 to 1 | Blend position. |
| Curve | Control (choice) | Linear | Linear, Equal Power | Linear keeps correlated signals (two versions of the same sound) at a constant level; Equal Power keeps unrelated signals at a constant loudness. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The blend. |

Exactly A at Mix 0 and exactly B at Mix 1.

## Stereo Width

*Id* `WIDE`

Narrows or widens a stereo signal (mid/side).

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Left | Audio (signal) | silence | - | Left input. |
| Right | Audio (signal) | silence | - | Right input. |
| Width | Control | 1 | 0 to 2 | 0 is mono, 1 unchanged, 2 extra wide. |

| Output | Type | Description |
|---|---|---|
| Left | Audio | Left output. |
| Right | Audio | Right output. |

Widening boosts the side signal: check the result in mono, and keep bass narrow.

## Mid-Side Encoder

*Id* `MSEN`

Converts left/right into mid (the sum) and side (the difference).

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Left | Audio (signal) | silence | - | Left input. |
| Right | Audio (signal) | silence | - | Right input. |

| Output | Type | Description |
|---|---|---|
| Mid | Audio | (L + R) / 2: what both channels share. |
| Side | Audio | (L - R) / 2: what differs between them. |

Process mid and side separately (for example distort only the mid, or high-pass the side), then decode with the Mid-Side Decoder.

## Mid-Side Decoder

*Id* `MSDE`

Converts mid and side back into left and right.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Mid | Audio (signal) | silence | - | Mid input. |
| Side | Audio (signal) | silence | - | Side input. |

| Output | Type | Description |
|---|---|---|
| Left | Audio | Mid + Side. |
| Right | Audio | Mid - Side. |

The exact inverse of the Mid-Side Encoder.

## DC Blocker

*Id* `DCBL`

Removes DC offset (5 Hz high-pass).

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The signal without DC. |

Use it after anything that can shift a wave's average: pulse waves with modulated width, asymmetric distortion, rectification, offsets.

## High-pass DC Filter

*Id* `HPDC`

A clean 12 dB/octave high-pass for cleaning up the low end.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal. |
| Cutoff | Control | 20 | 1 to 1000, log | Corner frequency in Hz (-3 dB point). |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The filtered signal. |

A Butterworth high-pass, flat above the cutoff. Use it to remove rumble, or to keep a bass's mid layer out of the sub's range (two in series give 24 dB/octave).

## Stereo Balance

*Id* `BALN`

Shifts a stereo signal left or right.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Left | Audio (signal) | silence | - | Left input. |
| Right | Audio (signal) | silence | - | Right input. |
| Balance | Control | 0 | -1 to 1 | -1 is left only, 0 unchanged, 1 right only. |

| Output | Type | Description |
|---|---|---|
| Left | Audio | Left output. |
| Right | Audio | Right output. |

Turns down the opposite channel linearly; the centre is unity.

## Utility Gain

*Id* `GAIN`

A smoothed gain stage in dB.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal. |
| Gain | Control | 0 | -60 to 24 | Gain in dB. |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The scaled signal. |

Use one at the start of a global chain to make headroom for several voices, or to trim layers. Changes are smoothed over 5 ms.

## Audio Rectifier

*Id* `AREC`

Rectification that keeps the DC: for envelopes and control signals.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Audio (signal) | silence | - | The signal. |
| Mode | Control (choice) | Full | Full, Half | Full (\|x\|) or Half (max(x, 0)). |

| Output | Type | Description |
|---|---|---|
| Out | Audio | The rectified signal. |

Not oversampled and not DC-blocked, so it's meant for control use: rectify audio and smooth it to make an envelope, or fold an LFO. For an audio effect use the Rectifier (Distortion).
