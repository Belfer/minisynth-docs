# Designing a dubstep growl

A growl is a bass that seems to talk: its tone moves through vowel shapes ("uuu-aaa") while staying full and deep. This guide walks through the dubstep samples in `samples/bass` and the ideas behind them, so you can build your own.

| Sample | The talk |
|---|---|
| `dubstep_uuuaaa_growl` | Every note says "uuu-aaa": it holds on a dark U, then opens to a bright A. |
| `dubstep_talking_growl` | An LFO moves the vowel u-a-u-a in time with the track (quarter notes at 140 BPM). |
| `dubstep_deep_wobble` | The classic wobble: the same layers, with an LFO sweeping a lowpass instead of a vowel. |

## Heavy means full, not loud

A heavy growl fills the whole spectrum and the stereo field; it doesn't need to be squashed to the limit. These samples leave about 14 dB between their peaks and their average level (a 4 dB gap is what a crushed, fatiguing bass looks like), and get their weight from layers that each own a part of the spectrum:

| Layer | Range | Stereo | Job |
|---|---|---|---|
| Sub | below 120 Hz | mono | What you feel. A pure sine, untouched by any effect. |
| Body | 60-350 Hz | mono | The chest: warmth and weight just above the sub. |
| Mids (the growl) | 110 Hz up | wide | The talking, the grit and the width. |
| Room | 300 Hz up | wide | A short, quiet room on the mids only: depth without mud. |

Keeping everything below about 150 Hz mono and clean is what lets the mids be wide and dirty without the low end turning to mush.

## 1. The vowel control

One signal, **v**, runs from 0 (U) to 1 (A), and everything that makes the vowel follows it through *Scale Offset* nodes.

In `dubstep_uuuaaa_growl` it's an envelope, squared:

```text
Voice Input / Gate ─▶ ADSR (Attack 0.45 s, Sustain 1) ─▶ Multiply (Env x Env) ─▶ v
```

Squaring makes the envelope rise slowly at first and quickly at the end, so the note holds on "uuu" before opening to "aaa". Change the ADSR's *Attack* to set how long the "uuu" lasts.

In `dubstep_talking_growl` it's a unipolar sine **LFO** (Rate 2.333 Hz, Phase 0.75, reset by the Gate), so every note starts on U and the vowel moves u-a-u-a with the beat. One cycle per beat is BPM / 60; double it for eighth notes.

## 2. The source: unison saws fused with FM

```text
Unison Oscillator (5 saws, Detune 14 cents, Stereo Spread 0.8) ──┐
FM Operator (sine, Feedback 0.2) ─▶ Multiply ◀─ v (depth 0.04 → 0.22)    ├─▶ Mixer 4 (left, right)
                     └─▶ Wavetable Oscillator / Phase Mod (saw) ─┘
```

## 3. A comb tuned to the note

```text
Divide (A 1000, B = Voice Input / Pitch) ─▶ Comb Filter / Delay Time      (Feedback 0.5)
```

1000 / pitch is the note's period in milliseconds, so the comb resonates on the note and all its harmonics. It reinforces the harmonic series and adds a hollow, throaty resonance: a big part of the "depth".

## 4. Distortion, then the vowel

A **Saturation** (Tanh, 15 dB) fills in harmonics for the vowel to shape. Then three resonant band-passes play the first three formants of a voice, mixed with a little dry signal:

| Formant | "u" | "a" | Level |
|---|---|---|---|
| F1 | 320 Hz | 760 Hz | 1 |
| F2 | 800 Hz | 1200 Hz | 0.8 |
| F3 | 2300 Hz | 2600 Hz | 0.65 |

After them, a **lowpass** follows the vowel too, from 1100 Hz on "u" to 8500 Hz on "a". This is what makes the vowels read: a "u" is dark and closed, an "a" bright and open. With formants alone, both sound equally buzzy.

The Formant Filter node morphs through the vowels in the order A-E-I-O-U, so it can't go straight from U to A; that's why these samples build their own vowel from band-passes.

Other vowel paths to try: "o" (500, 900) → "i" (300, 2300) for a "yoi"; "a" → "e" (500, 1800) for a "yeah".

## 5. Second saturation, high-pass, glue and width

```text
vowel ─▶ Saturation (Tanh 4 dB) ─▶ high-pass 110 Hz (two in series, 24 dB/octave)
both sides ─▶ Multiband Compressor (Depth 0.5) ─▶ Stereo Width (1.25)
```

## 6. Body and sub

A **Mixer 4** joins the mids (panned left and right), body and sub, and one ADSR shapes all of them together.

## 7. Global: headroom and room

```text
Voice Mix ─▶ Gain (-8 dB) ─┬──────────────────────────────────────────▶ Mixer 4 ─▶ Limiter (-1 dB)
                           └─▶ high-pass 300 Hz ─▶ Reverb (small, 100% wet) ─▶ (level 0.12) ─┘
```

The room is a parallel send that only hears the mids, so it adds depth without blurring the sub. The limiter only catches stray peaks; it isn't part of the sound.

## The wobble variant

`dubstep_deep_wobble` swaps the formant band-passes for a resonant lowpass swept by the LFO from 180 Hz to 2.6 kHz, and uses a gentler comb (feedback 0.3). The same layers make it full: wide mids, a mono body and sub, and the room.

## Playing it

Play around F1 to F2 (MIDI 29-41), one note at a time. Low notes give the vowel filter more harmonics to work with. Rhythm matters as much as sound: short notes, rests, and alternating octaves make a growl line come alive. With `dubstep_uuuaaa_growl`, hold a note longer to let it open fully to "aaa", or cut it short for just a "uuu".

## Going further
