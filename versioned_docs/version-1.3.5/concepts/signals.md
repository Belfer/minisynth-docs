# Signals and pin types

## Everything is a signal

Every connection in MiniSynth carries a stream of numbers, one per audio sample. There is no separate "control rate" or "modulation" wiring: an audio oscillator, an envelope and a constant are all the same kind of thing. That's why any output can connect to any input, and why modulation can run at audio rate (FM a filter cutoff with an oscillator, ring-modulate with an LFO, and so on).

## Pin types

Each pin has a type. The type tells you what values the pin expects or produces, and colours the pin in the editor. It never blocks a connection.

| Type | Colour | Carries | Typical values |
|---|---|---|---|
| **Audio** | Red | Sound | -1 to 1 |
| **Control** | Orange | A parameter or modulation value | depends on the pin: 0 to 1, dB, seconds, ratios |
| **Pitch** | Teal | A frequency | Hz (A4 = 440) |
| **Gate** | Yellow | On/off | 1 while on, 0 while off; "on" means above 0.5 |
| **Trigger** | White | Events | a 1 for one sample; an input fires when the signal rises through 0.5 |

Connecting different types is often exactly what you want:

- **Audio into Control**: audio-rate modulation, for example an oscillator into a filter Cutoff for FM-like growls.
- **Control into Gate**: an LFO square into an ADSR Gate retriggers the envelope rhythmically.
- **Gate into Trigger**: Voice Input / Gate into LFO Reset restarts the LFO with every note.
- **Pitch into Control**: Voice Input / Pitch through Scale Offset into a filter Cutoff makes the filter follow the keyboard.

Watch the ranges: a Pitch output (hundreds of Hz) into an input that expects 0 to 1 won't do anything sensible without a Scale Offset or Multiply in between.

## Unconnected inputs

What an input does when nothing is connected depends on the input:

- **Signal inputs**, shown as *(signal)* in the [node reference](../nodes/README.md), are **silent** when unconnected. These are audio inputs such as a filter's *In*, and triggers such as *Reset*. They show *not connected* in the Inspector and are never parameters.
- **All other inputs** take the value you set in the Inspector: saved with the project and smoothed when it changes. To put one in the Controls drawer and make it automatable from a DAW, promote it to a [variable](parameters.md).

## Ranges

The range shown for an input (in the Inspector and the node reference) is the range of its Inspector control and its automation. **A connected signal is never clamped to that range**; nodes only limit values where they must, for example a filter keeps its cutoff below about 45% of the sample rate. This means you can drive a parameter beyond its knob range by connecting a signal, which is sometimes useful and sometimes loud.

Some inputs are **choices** (a drop-down, like *Waveform*). When connected, the signal's value is rounded to the nearest option: 0 is the first option, 1 the second, and so on. Most choice inputs are read once per block (128 samples or fewer), not per sample; the Oscillator's *Waveform* switches per sample.

## Units used in these docs

| Unit | Meaning |
|---|---|
| Hz | Frequency (cutoffs, rates, pitch) |
| dB | Gain: +6 dB is about twice the amplitude, -6 dB about half, 0 dB unchanged |
| s, ms | Times (envelope stages, delays, attack and release) |
| semitones, cents | Pitch intervals: 12 semitones to an octave, 100 cents to a semitone |
| 0 to 1 | Amounts, mixes, positions |

## Stereo

There are no stereo cables: a stereo signal is two connections, *Left* and *Right*. Nodes that process stereo have two inputs (*In* and *In Right*) or two outputs. A Voice Output or Master Output whose *Right* is unconnected copies *Left*, so mono patches only need one connection.
