
# Math and logic

Arithmetic, mapping and logic for building modulation. Every pin carries a plain number, so these work on audio and control signals alike.

- [Add](math.md#add)
- [Multiply](math.md#multiply)
- [Scale Offset](math.md#scale-offset)
- [Constant](math.md#constant)
- [Note To Freq](math.md#note-to-freq)
- [Attenuverter](math.md#attenuverter)
- [Min / Max](math.md#min--max)
- [Clamp](math.md#clamp)
- [Divide](math.md#divide)
- [Absolute](math.md#absolute)
- [Invert](math.md#invert)
- [Quantizer](math.md#quantizer)
- [Comparator](math.md#comparator)
- [Gate](math.md#gate)
- [Trigger](math.md#trigger)

## Add

*Id* `ADD `

Adds two signals: A + B.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| A | Control | 0 | -20000 to 20000 | First value or signal. |
| B | Control | 0 | -20000 to 20000 | Second value or signal. |

| Output | Type | Description |
|---|---|---|
| Out | Control | A + B. |

Use it to mix two audio signals, or to add an offset to a control signal (for example a base cutoff plus an envelope).

## Multiply

*Id* `MUL `

Multiplies two signals: A x B.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| A | Control | 1 | -10 to 10 | First value or signal. |
| B | Control | 1 | -10 to 10 | Second value or signal. |

| Output | Type | Description |
|---|---|---|
| Out | Control | A x B. |

The most-used utility in modular patching: a VCA (audio x envelope), modulation depth (LFO x amount), velocity sensitivity (envelope x velocity), and pitch ratios (Pitch x 2 = an octave up, x 1.005 = slightly detuned).

## Scale Offset

*Id* `SCOF`

In x Scale + Offset: maps a signal into a new range.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Control | 0 | -20000 to 20000 | The signal to map. |
| Scale | Control | 1 | -20000 to 20000 | Multiplier. |
| Offset | Control | 0 | -20000 to 20000 | Added after scaling. |

| Output | Type | Description |
|---|---|---|
| Out | Control | In x Scale + Offset. |

The standard way to turn a 0-to-1 modulator into a parameter range. A filter envelope from 300 Hz to 5 kHz is *ADSR → Scale Offset (Scale 4700, Offset 300) → Cutoff*. A unipolar LFO into a vowel from 1 to 3 is Scale 2, Offset 1.

## Constant

*Id* `CNST`

Outputs a fixed value.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Value | Control | 1 | -20000 to 20000 | The value to output. |

| Output | Type | Description |
|---|---|---|
| Out | Control | The value. |

Handy when one value should feed several inputs at once: connect the Constant to all of them, then change the single Value. To turn it from the Controls drawer or automate it from a DAW, use a [variable](../concepts/parameters.md) instead (promote the input with **Var** in the Inspector).

## Note To Freq

*Id* `N2F `

Converts a MIDI note number (plus a semitone offset) to a frequency in Hz.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| Note | Control | 60 | 0 to 127 | MIDI note number; fractional values are fine (60.5 is a quarter tone above middle C). |
| Semitones | Control | 0 | -48 to 48 | Transposition added to Note, in semitones. |

| Output | Type | Description |
|---|---|---|
| Frequency | Pitch | 440 x 2^((Note + Semitones - 69) / 12) Hz. |

Connect Voice Input / Note to transpose an oscillator by intervals (Semitones 7 = a fifth up), or a Constant for a fixed drone pitch.

## Attenuverter

*Id* `ATNV`

In x Amount + Offset, with Amount from -1 to 1: scale, invert and offset a modulator.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Control | 0 | -1 to 1 | The signal to scale. |
| Amount | Control | 1 | -1 to 1 | Scaling; negative values invert. |
| Offset | Control | 0 | -1 to 1 | Added after scaling. |

| Output | Type | Description |
|---|---|---|
| Out | Control | In x Amount + Offset. |

The same maths as Scale Offset, with knob ranges suited to modulation depth. Use it between a modulator and its destination to dial in how much and in which direction.

## Min / Max

*Id* `MNMX`

The smaller and the larger of two signals.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| A | Control | 0 | -1 to 1 | First signal. |
| B | Control | 0 | -1 to 1 | Second signal. |

| Output | Type | Description |
|---|---|---|
| Min | Control | The smaller of A and B. |
| Max | Control | The larger of A and B. |

Max with 0 is a half-wave rectifier; Min and Max together build clipping and logic.

## Clamp

*Id* `CLMP`

Keeps a signal between two limits.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Control | 0 | -1 to 1 | The signal to limit. |
| Minimum | Control | -1 | -20000 to 20000 | Lower bound. |
| Maximum | Control | 1 | -20000 to 20000 | Upper bound (the bounds may be given in either order). |

| Output | Type | Description |
|---|---|---|
| Out | Control | In, limited to the range. |

Use it to keep modulation within safe ranges, for example a cutoff that must never go below 50 Hz.

## Divide

*Id* `DIV `

Divides two signals: A / B.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| A | Control | 1 | -20000 to 20000 | The dividend. |
| B | Control | 1 | -20000 to 20000 | The divisor. When it is close to zero, the output is 0. |

| Output | Type | Description |
|---|---|---|
| Out | Control | A / B. |

Turns a frequency into a period: *Constant (1000) → A*, *Voice Input / Pitch → B* gives the period in milliseconds, which tunes a Comb Filter or a Delay to the note.

## Absolute

*Id* `ABS `

The absolute value: |In|.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Control | 0 | -1 to 1 | The signal. |

| Output | Type | Description |
|---|---|---|
| Out | Control | \|In\|. |

For audio use the Rectifier (Distortion), which is alias-free and removes the DC.

## Invert

*Id* `INV `

Flips the sign: -In.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Control | 0 | -1 to 1 | The signal. |

| Output | Type | Description |
|---|---|---|
| Out | Control | -In. |

To flip a unipolar 0-to-1 signal into 1-to-0 instead, use Scale Offset with Scale -1 and Offset 1.

## Quantizer

*Id* `QNTZ`

Rounds a signal to steps of 1 / Divisions.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Control | 0 | -1 to 1 | The signal to quantise. |
| Divisions | Control | 12 | 0 to 128 | Steps per unit. 0 or less passes the input through. |

| Output | Type | Description |
|---|---|---|
| Out | Control | The rounded signal. |

On Voice Input / Note (or any value in semitones) with 1 division it snaps to whole semitones; with an LFO it creates stepped, staircase modulation.

## Comparator

*Id* `CMPR`

A gate that is on while A is greater than B.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| A | Control | 0 | -1 to 1 | The signal to test. |
| B | Control | 0 | -1 to 1 | The threshold to compare against. |

| Output | Type | Description |
|---|---|---|
| Out | Gate | 1 while A > B, otherwise 0. |

Turn an LFO into a rhythmic gate (*LFO → Comparator → ADSR Gate*), or use B as a moving threshold.

## Gate

*Id* `GATE`

Turns any signal into a clean gate, with hysteresis against chatter.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Control | 0 | -1 to 1 | The signal to watch. |
| Threshold | Control | 0.5 | -1 to 1 | Level above which the gate turns on. |
| Hysteresis | Control | 0.01 | 0 to 1 | The gate turns off only below Threshold - Hysteresis, so noise around the threshold doesn't flicker it. |

| Output | Type | Description |
|---|---|---|
| Out | Gate | 1 while on, 0 while off. |

A Schmitt trigger. Use it to derive gates from envelopes, LFOs or audio levels (with an Envelope Follower).

## Trigger

*Id* `TRIG`

A one-sample trigger each time a signal crosses a threshold upward.

| Input | Type | Default | Range | Description |
|---|---|---|---|---|
| In | Control | 0 | -1 to 1 | The signal to watch. |
| Threshold | Control | 0.5 | -1 to 1 | Crossing level. |
| Hysteresis | Control | 0.01 | 0 to 1 | The signal must fall below Threshold - Hysteresis before it can trigger again. |

| Output | Type | Description |
|---|---|---|
| Out | Trigger | A single-sample pulse on each upward crossing. |

Uses the same Schmitt trigger as Gate. Feed it to LFO Reset, Sample & Hold or Sample Player Trigger.
