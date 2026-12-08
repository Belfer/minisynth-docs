# Patching recipes

Small patterns that come up in almost every instrument. Node names link to the [node reference](../nodes/README.md).

## VCA: notes that start and stop

```text
sound ─▶ Multiply (A)
ADSR  ─▶ Multiply (B) ─▶ Voice Output
```

The envelope (0 to 1) sets the volume of each note. Without it, a note plays at full level until the voice is cut off.

## Envelope or LFO to a parameter

Modulators output 0 to 1 (or -1 to 1). **Scale Offset** maps that onto the range the parameter needs:

```text
ADSR ─▶ Scale Offset (Scale = depth, Offset = base) ─▶ Filter Cutoff
```

A filter envelope from 300 Hz to 5 kHz: *Scale* 4700, *Offset* 300. For a unipolar LFO into a pan control from -0.5 to 0.5: *Scale* 1, *Offset* -0.5.

## Velocity sensitivity

Multiply an envelope by **Voice Input / Velocity** before it reaches its destination:

- **Into the VCA**: harder hits are louder. To keep some level at low velocity, map velocity through Scale Offset first (*Scale* 0.6, *Offset* 0.4).
- **Into the filter envelope**: harder hits are brighter.
- **Into an FM modulator's Level**: harder hits are brighter and more metallic (electric pianos).

## Pitch: detune, octaves and vibrato

Pitch is in Hz, so intervals are ratios: **multiply** the pitch.

| Ratio | Interval |
|---|---|
| 2 / 0.5 | an octave up / down |
| 1.5 | a fifth up |
| 1.0058 | 10 cents up |

- **Detuned layer**: *Voice Input / Pitch → Multiply (B = 1.006) → second oscillator*.
- **Vibrato**: *LFO (Depth 0.005) → Scale Offset (Scale 1, Offset 1) → Multiply* with the pitch.
- **Vibrato on the mod wheel**: *LFO (Rate 5.5) × [MIDI Controls](../nodes/io.md#midi-controls) / Mod Wheel → Scale Offset (Scale 0.0145, Offset 1) → Multiply* with the pitch: no vibrato with the wheel down, about 25 cents either way with it up. The sample leads, bowed strings and winds do this. MIDI Controls also has the pitch bend, expression, sustain pedal and any CC, to move anything else.
- **Transposition in semitones**: **Note To Freq** from *Voice Input / Note* with *Semitones* set.
- **Pitch envelope** (808s, drum toms, "yoi" basses): *ADSR (short Decay, Sustain 0) → Scale Offset (Scale 1, Offset 1) → Multiply* with the pitch. The pitch starts an octave up and drops to the note.

## Key tracking

Make a filter follow the keyboard so high notes are as bright as low ones:

```text
Voice Input / Pitch ─▶ Multiply (B = 4) ─▶ Filter Cutoff
```

The cutoff is always 4 times the note's frequency (two octaves above). Add an envelope on top with **Add**.

## LFO that restarts with every note

Connect **Voice Input / Gate** to the LFO's **Reset**. Every note then starts its wobble at the same point, which is essential for rhythmic basses. Leave Reset unconnected for free-running, more organic movement.

## Tempo-synced rates

Use a **Tempo** node: its Rate goes to an LFO's Rate and its Time to a Delay's Time, at the note length you pick (1/4, 1/8 dotted, 1/16 triplet...). In a DAW it follows the project's tempo; in the app, the tempo in the transport bar. To set rates by hand instead:

| At BPM b | LFO Rate (Hz) | Delay Time (s) |
|---|---|---|
| One per beat (quarter) | b / 60 | 60 / b |
| Eighth notes | b / 30 | 30 / b |
| Dotted eighth | b / 45 | 45 / b |

At 140 BPM a quarter note is 2.333 Hz or 0.4286 s.

## Stereo voices

A stereo source (Unison Oscillator, Sample Player, Granular Oscillator) needs one filter and one VCA per side. Connect both to *Voice Output / Left* and *Right*. To place a mono sound, use a **Panner** before Voice Output.

## Layering a clean sub

For basses, keep the low end clean and let the upper layers distort:

```text
mid layer ─▶ distortion ─▶ High-pass DC Filter (150 Hz, two in series) ─▶ Mixer
Sub Oscillator (sine) ───────────────────────────────────────────────▶ Mixer ─▶ VCA
```

The steep high-pass keeps the distorted layer from fighting the sub's phase, which would make the low end come and go.

## Headroom and the final stage

Voices add up: 16 voices at full scale is +24 dB. End every patch the same way:

```text
Voice Mix ─▶ Utility Gain (-6 to -12 dB) ─▶ effects ─▶ Limiter (Ceiling -0.5 dB) ─▶ Master Output
```

For loud, dense sounds, put a **Soft Clipper** before the Limiter so peaks are rounded off before the Limiter has to catch them.

## One knob for several inputs

Promote one input to a **variable** (click **Var** in the Inspector), then connect its Variable node to every input that should move together: one control in the Controls drawer, automatable from a DAW. Through **Scale Offset** nodes, one variable can move several things by different amounts: a macro.

## Random variation per note

**Random Generator** (Seed 0, Rate very low) or **Sample & Hold** sampling **Noise** on each note gives every note a slightly different value: pitch drift, filter offset, pan. Small amounts make a patch sound less static.
