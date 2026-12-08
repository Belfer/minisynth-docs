# Troubleshooting

## Diagnostics

The **Diagnostics** section of the Engine window (in the app and in the plugin's editor) shows what the audio engine is doing, updated twice a second. Hover the *(?)* marks for explanations.

| Line | What it tells you |
|---|---|
| *Debug build* / *Release build* | A Debug build is unoptimised and many times slower. Always play with Release builds of the plugins. |
| *Sample rate* | The rate the synth is running at (the host's rate in a plugin). |
| *Blocks* | The block size the host renders in, and how many blocks per second. |
| DSP load bar | Time to render a block divided by its duration, averaged and at its worst (peak). Above 100% the audio can't keep up. |
| *Late blocks* | Blocks that took longer to render than they last. Each is a likely crackle or dropout. Red while it's increasing. |
| *Output peak* | The loudest output sample, and how many samples clipped (beyond full scale) since the last reset. |
| *Node blow-ups* | Times a node produced NaN or infinity. The engine resets the voice (or the global section) and mutes that block, which sounds like crackle or dropouts. Should always be *none*. |
| *Voices, notes, steals* | Playing voices, note events received, and notes that had to take over a playing voice. |
| *Parameter changes* | Parameter values applied, from host automation or from edits in the window, with the most recent one. |

**Reset counters** zeroes the totals, so you can watch what happens while you play one passage.

### Frame rate

The **Frame rate** section, under Diagnostics, is about the window, not the audio: a slow window never makes the audio crackle, but it makes knobs and the graph feel sluggish. Over the last 5 seconds:

| Line | What it tells you |
|---|---|
| *fps, ms a frame* | How often the window redraws, on average. It's held to the screen's refresh rate (vsync), so 60 on a 60 Hz screen is as fast as it goes. |
| *1% low, slowest frame* | The frame rate of the slowest 1% of frames, and the longest frame: stutters show here before they show in the average. |
| *Drawing* (app only) | How long the app takes to draw a frame, without waiting for the screen, on average and at most. When it nears the frame time, the frame rate drops. |
| Graphs | Each frame's time (a line), and in the app each frame's drawing time (bars) under it. |

The small box over the Node Editor shows the average as **FPS**; hover it for the rest.

### A plugin sounds different from the app

Play the same patch in both and compare the Diagnostics:

- **Noisy or crackly, with late blocks or a high peak load**: the host can't get the audio in time. Check that the plugin is a *Release build*, raise the host's buffer size, and use a lighter patch (fewer oversampled distortion stages, fewer unison voices, effects in the global section).
- **Parameter changes keep rising while nothing is automated**: the host is sending parameter values. If they differ from the patch's values, the instrument sounds different. *Last* shows which parameter and value; compare it with the Inspector.
- **Node blow-ups**: a node becomes unstable at the host's sample rate or with the host's parameter values. Note which patch it is and [report it](#reporting-a-bug).
- **A different sample rate** from the app (often 44.1 kHz in a DAW, 48 kHz in the app) shouldn't change the sound; every node and sample is tested at 44.1, 48 and 96 kHz.

For a full record of what a host does, set the environment variable `MINISYNTH_VST2_LOG` to `1` (or a file path) before starting the host (see [Debugging a host](../getting-started/plugins.md#debugging-a-host)): the VST2 plugins then log every host call, parameter change, MIDI event and block.

## Engine window errors

When the graph can't compile, the Engine window shows the error in red, and **the last program that compiled keeps playing**.

| Message | Cause and fix |
|---|---|
| *Add a Voice Output node (per-voice sound) or a Master Output node.* | The patch has no output. Add a Voice Output (Outputs menu) and connect your sound to it. |
| *Only one Voice Output node is allowed.* / *Only one Master Output node is allowed.* | Delete the extra output node. |
| *Feedback loop through X. Loops aren't supported yet.* | Some path leads from node X back into itself. Remove one link of the loop. For feedback sounds, use a node with internal feedback (Comb Filter, Delay, Flanger, Phaser, FM Operator Feedback). |
| *X feeds Voice Output. Voice Mix only exists after all voices are summed.* | A node fed by Voice Mix is connected into the voice section. Global signals can't go back into the voices. |
| *X reaches Master Output. Per-voice signals must go through Voice Output and Voice Mix.* | A node fed by Voice Input is connected straight into the global section. Route it through Voice Output, then take it from Voice Mix. |

See [Voices and the global section](../concepts/sections.md) for the rules behind these.

## Engine window warnings

| Message | Meaning |
|---|---|
| *Voices are not heard: nothing connects a Voice Mix node to Master Output.* | You have both outputs, but the voices never reach Master Output. Add a Voice Mix and connect it into the global chain. |
| *N node(s) don't reach an output and are skipped: ...* | Some nodes aren't connected to an output, so they don't run (the first few are named, with their numbers). Harmless while you're building. |
| *N Variable node(s) have no variable and output 0.* | A Variable node with no variable chosen. Pick one in the Inspector, or delete the node. |
| *Voice Input's Bend Range takes a value or a Variable node; the bend range is 2 semitones.* | Something other than a value or a Variable node is connected to Bend Range, which can't change per voice. |
| *Ignored a link with invalid pins.* | A hand-edited or damaged file links to a pin that doesn't exist; that link was dropped. |

## No sound

- Does the Engine window say *Graph compiles.*? If not, fix the error first.
- Is the VCA's envelope connected to **Voice Input / Gate**? An ADSR with no gate stays at 0.
- Is anything connected to **Voice Output / Left**? Right copies Left, but Left must be connected.
- Did you change a filter's In from *connected* to unconnected? Audio inputs are [signal inputs](../concepts/signals.md#unconnected-inputs): silent when unconnected.
- Sample Player, Granular Oscillator: has a WAV been loaded? Without one they're silent.
- A Master Output with nothing connected from Voice Mix silences the voices (see the warning above).

## It's distorted or too loud

- Several voices add up: put a gain reduction (Utility Gain at -6 to -12 dB) after Voice Mix and a Limiter before Master Output.
- Resonant Comb Filters and high-resonance filters can be much louder than their input.
- Check for DC offset (the waveform sits off-centre): pulse waves with a moving width, asymmetric distortion and bias all create it. Add a DC Blocker.

## Clicks

- Notes cut off abruptly: lengthen the ADSR's *Release* (and *Attack*, if the start clicks).
- A switch between choices (Waveform, Mode) can click, because choices change instantly; continuous controls are smoothed.
- Modulating a signal input with a hard step (for example a Square LFO into a VCA) clicks by nature; pass it through a Slew Limiter.

## The audio stutters (standalone app)

**Audio overruns** in the Engine window is rising: the patch is too heavy. Move effects into the global section, reduce unison voices or additive partials, use fewer oversampled distortion stages, or play fewer notes at once. See [Sound quality and latency](../concepts/quality.md#cpu).

## A control isn't automatable in the DAW

Only variables marked *Automatable* are DAW parameters. Promote the input to a variable (**Var** in the Inspector), or tick *Automatable* in the variable's settings. See [Variables and automation](../concepts/parameters.md).

## Opening and saving

| Message | Meaning |
|---|---|
| *Synth opened with warnings* | The synth loaded, but something was skipped (for example a node type from a newer version, or an unreadable resource). The list says what. |
| *Opened, with some notes* | A project's linked file is missing, or was changed elsewhere since the project was saved. Each note says which version is used. |
| *Couldn't open the project* (or song, synth, track) | The file isn't one MiniSynth can read; the message says why. A file *saved by a newer version of MiniSynth* needs that version: update the app. |
| *Couldn't open the file* | MiniSynth opens projects (`.msp`), songs (`.mss`), synths (`.msy`) and tracks (`.mst`). |
| *Nothing to open* | **Open from Clipboard** found no synth, project or song in the clipboard. A compressed song can't go through the clipboard: export it with **File > Settings... > Files > Readable text**, or open the file. |
| *The compressed song is cut short* | The file is incomplete (a download or copy that stopped early). Get the whole file again. |
| *The compressed song is damaged* | Its bytes were changed, often by copying or sending it as text (an email body, a chat message, a text editor). Send the file itself, or export it as readable text (**File > Settings... > Files**). |
| *Saved by a newer version of MiniSynth (compressed song version ...)*, *compressed in a way this version doesn't know* | Update MiniSynth to open it. |
| *Only songs (.mss) are compressed* | The file holds a project, synth or track packed like a song. Save it again from the app that made it. |
| *The song is too big to compress* | Export it as readable text (**File > Settings... > Files**). |
| *Song exported, without some parts* | A part had nothing to put in the song, such as a linked file that's missing with no copy in the project. Locate it (right-click it in the Synths tab, or **File > Track File**), then export again. |
| *Unsupported WAV format* | Use PCM 8/16/24/32-bit or 32/64-bit float WAV files. |

**A layer plays on the track's synth instead of its own.** Its synth has errors (or, for a track on its own, its synth file isn't where the track says), so it falls back to the track's synth, in the app's export, MiniSynth Player and `--render` alike (`--render` says *a layer's synth has errors*). Open the layer's synth and fix it, or check it with `MiniSynth --check`.

**An export ends with a note about a steady tail.** A sound that keeps going without notes (wind, a drone, noise) never dies away, so the export ends once its level stays below -60 dB without getting quieter, and fades it out. To have it stop with the song, multiply it by a [Tempo](../nodes/modulators.md#tempo) node's Track Playing.

**MiniSynth Player greys out a file, or says its synth doesn't load or has errors.** A track on its own needs its synth file where the track says (next to it, relative to the track); move the synth back or open the track in MiniSynth and save it again. A synth with errors: open it in MiniSynth, which lists them. See [MiniSynth Player](../guides/player.md#what-plays).

To check a file without opening the app, run `MiniSynth --check <file>` in a terminal: it prints the errors and warnings of a synth, track, project or song (each of its synths compiled).

`MiniSynth --render <file.mst, .msp or .mss>` renders the track to an audio file, as **File > Export > Audio** does, without opening the app: `--out file.wav` (a WAV next to the file by default; `.flac`, `.mp3` or `.ogg` for those formats), `--tempo BPM` (the file's tempo by default, else 120), `--passes N` (times round a loop), `--bits 16|24|32` (WAV and FLAC, 24 by default; FLAC has no 32), `--bitrate 32..320` (MP3, in kbps, 320 by default), `--quality -1..10` (Ogg Vorbis, 6 by default; both wider than the export window offers) and `--rate 44100|48000|96000` (48 kHz by default; MP3 can't be 96 kHz). The file is tagged with a project's or song's **Song Info** (title, description, credits, album, track number, genre and year; each empty field the track's) and the track's key and tempo, as **File > Export > Audio** does.

## Known limitations

- No feedback loops between nodes.
- No portamento (glide between notes) yet.
- The plugins don't report their latency to the host.
- The plugin windows on macOS and Linux are new: they build and pass the automated tests, but have had less testing in DAWs than on Windows. Please [report problems](#reporting-a-bug).

## Reporting a bug

Found a bug, or something that doesn't work as these pages say? Report it on the [MiniSynth issues page](https://github.com/Belfer/minisynth-docs/issues) on GitHub (you need a free GitHub account). It helps to include:

- The MiniSynth version (the release you downloaded, or run `MiniSynth --version`), your operating system and, for the plugins, the DAW and its version.
- What you did, what you expected and what happened instead.
- The `.msy` file of the synth, if it's about a patch (attach it, or paste its text in a code block).
- For a plugin problem, the log from [Debugging a host](../getting-started/plugins.md#debugging-a-host), if you can.

Check the open issues first: someone may have reported it already.
