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

- Each frame is a single cycle. If the file comes from Serum (or another tool that writes a `clm` chunk), the frame size is read from the file. Otherwise a file whose length is a multiple of 2048 samples is split into 2048-sample frames, and any other file is one cycle (resampled to 2048, unless it's a power of two from 64 to 4096 samples long).
- Up to 256 frames are kept; larger tables are thinned evenly.
- Stereo files are mixed to mono.
- *Position* 0 is the first frame and 1 the last; positions in between crossfade the two nearest frames.
- When loading, every frame is band-limited for each octave, so the oscillator stays alias-free over the whole keyboard.

Without a loaded table, the oscillator uses its built-in *Table* choice (Basic Shapes, Pulse Width, Harmonic Sweep, Vocal, Sync).

## Samples

- Mono or stereo, kept as recorded, at the file's own sample rate (played back at the right speed at any host rate).
- The Sample Player plays it at its recorded pitch with *Pitch* 0 and *Playback Speed* 1. To play it chromatically, set *Pitch* from the note: *Voice Input / Note → Scale Offset (Scale 1, Offset -60) → Pitch* plays the recorded pitch on middle C.

## Curves

- The samples, read in order, are the curve's points. Stereo files are mixed to mono. Up to 65536 points.
- **Waveshaper (Custom)**: the points are the output for inputs from -1 (first point) to 1 (last point), linearly interpolated. A file going from -1 to 1 is a clean line; any other shape distorts. Make one in an audio editor by drawing or generating a single-cycle shape.
- **Additive Oscillator**: the points are the amplitudes of partials 1, 2, 3 and so on (the first point is the fundamental). The `keys/rock_drawbar_organ` sample uses an 8-point curve as its drawbar setting.
