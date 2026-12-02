# Wavetables, samples and curves

Some nodes use audio data loaded from a WAV file, called a **resource**:

| Kind | Used by | What the WAV contains |
|---|---|---|
| Wavetable | [Wavetable Oscillator](../nodes/generators.md#wavetable-oscillator) | One or more single-cycle frames |
| Sample | [Sample Player](../nodes/generators.md#sample-player), [Granular Oscillator](../nodes/generators.md#granular-oscillator) | A recording, mono or stereo |
| Curve | [Waveshaper](../nodes/distortion.md#waveshaper) (Custom curve), [Additive Oscillator](../nodes/generators.md#additive-oscillator) (partial amplitudes) | A list of values |

## Loading

Select the node, click **Load WAV...** in the Inspector and pick the file. The Inspector then shows its name; **Clear** removes it.

The audio is **copied into the project** and into exported synths and plugin state, so a project never depends on the original file, and you can share it as a single file.

Supported files: PCM 8, 16, 24 or 32-bit, or 32/64-bit float WAV, at any sample rate.

## Wavetables

Without a loaded table, the oscillator uses its built-in *Table* choice (Basic Shapes, Pulse Width, Harmonic Sweep, Vocal, Sync).

## Samples

## Curves
