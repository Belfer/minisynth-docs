# Using the plugin in a DAW

MiniSynth is one plugin, available as VST3 and VST2. It's an instrument: send it MIDI notes and it outputs stereo audio. It contains the whole editor, so you can play a synth, tweak its controls, or rebuild it, all inside your DAW.

| | |
|---|---|
| In the DAW's plugin list | **MiniSynth**, by **Conor Damery** (the vendor), under instruments or synths |
| Window | The synth's controls, or the full editor (960 x 600, minimum 640 x 400) |
| Starts with | The default patch |
| Saved in the DAW project | The synth (its `.msy` text, audio files included) and the parameter values |

## Two views

- **Controls** (what it opens on): only the synth's controls, filling the window, like a regular instrument plugin. At the top right, **Open Synth...** loads another synth, **Recent** switches to one you opened or saved lately, **Paste Synth** opens a synth's text from the clipboard, the theme button switches light and dark, and **Edit Synth** opens the full editor.
- **The full editor**: everything in [A tour of the editor](tour.md), except that there is no bottom panel with the transport bar and the piano or drum kit (play from your DAW) and no Exit item. Click **[Controls Only]** on the menu bar (or **View > Controls Only**) to go back.

The view only changes the window; the synth keeps playing as it is. To play a synth you saved, or one of the samples, click **Open Synth...** (or press Ctrl+O) in the controls view and pick its `.msy`. **File > Open Synth...** in the full editor does the same. The file browser starts in the folder you last opened or saved a synth in.

## Parameters and automation

The plugin exposes **128 parameter slots**. The synth's automatable [variables](../concepts/parameters.md) each own one, named after the variable and with its range and unit; the Variables panel shows which (*[DAW n]*). Unused slots are named *Unused n*. Unconnected node inputs that aren't variables can't be automated: promote them to variables.

A variable keeps its slot for life, so editing the graph never moves automation to a different control. Changing a variable (in the controls view, the Controls drawer or the Inspector) is reported to the DAW as a parameter change, so it can be recorded as automation, and automation from the DAW moves the controls.

## Saving

Everything is saved inside the DAW project: the synth itself, as `.msy` text with any loaded audio files embedded, and all 128 slot values, plus the list of synths in the editor's Synths tab (just their paths). Projects don't depend on any file on disk. When the project opens, the synth is compiled again from that text. VST2 and VST3 save the same state, so you can switch a track between them.

The saved state is versioned: a newer MiniSynth always opens projects saved by an older one. See [Files and formats](../reference/files.md#plugin-state).

## MIDI

Note on and note off are applied on their exact sample, with the host's velocity. Pitch bend bends every voice (by Voice Input's Bend Range, 2 semitones unless the synth sets it), the sustain pedal (CC 64) holds notes, and All Notes Off and All Sound Off (CC 123 and 120) stop them. The **MIDI Controls** node reads the mod wheel, channel pressure (aftertouch), expression and any other controller, so a synth can use them directly; you can also map a controller to a parameter slot in your DAW.

The **Tempo** node follows the project's tempo and position, for tempo-synced LFOs and delays.

## Resizing

Drag the grip in the bottom-right corner of the plugin window, or the host window's edges in VST3 hosts that allow it. The window reopens at its last size while the plugin stays loaded.

## LMMS

LMMS hosts VST2 plugins through its **VeSTige** instrument (tested with LMMS 1.2.2):

1. Copy `MiniSynth.dll` into a folder, for example `Documents\lmms\plugins\vst`, and set it as the VST folder in LMMS (Settings > Paths).
2. Add a **VeSTige** instrument to a track, open it, and load the plugin.
3. Click **Show/hide GUI** to open the plugin window.

Don't use Carla Rack on LMMS 1.2.2 for Windows: it loads, but its *Show GUI* does nothing (fixed in LMMS 1.3).

## Debugging a host

Set the environment variable `MINISYNTH_VST2_LOG` before starting the host, and the VST2 plugin logs every host call, parameter change, MIDI event and per-block output level. Set it to `1` to log to `logs/vst2.log` in MiniSynth's [settings folder](../reference/files.md#other-files), or to a file path to log there.
