# Files and formats

| File | What it is | Made by | Opened by |
|---|---|---|---|
| `.msy` | A synth: its graph, variables and audio files | File > Save Project | File > Open Project (app and plugin) |
| `.wav` | Audio for wavetables, samples and curves | Your audio tools | *Load WAV...* in the Inspector |

## Synths (`.msy`)

A `.msy` file is the synth itself. There's no separate compiled format: MiniSynth compiles the graph whenever it loads one, which takes a moment. It holds:

- every node, with its type, id and position on the canvas;
- every link;
- the value of every unconnected input;
- the variables (the synth's controls) and which Variable node outputs which variable;
- the canvas zoom and scroll;
- any loaded wavetables, samples and curves (embedded, so the file is self-contained).

It's a readable text file, one item per line, so synths diff and merge well in version control, and you (or an AI model) can write or edit one by hand. If an edit goes wrong, open it in the editor and fix the graph.

```text
minisynth 1
view <zoom> <scrollX> <scrollY>
variable <id> name="Cutoff" type=number widget=knob value=2000 default=2000 min=20 max=20000 log=1 unit="Hz" group="Filter" automatable=1 slot=1
node <id> <kernel id, hex> <x> <y>
value <node id> <input index> <value>
bind <node id> <variable id>
link <from node> <output index> <to node> <input index>
resource <node id> <kind> <channels> <frame size> <sample rate> <name, base64 or -> <data, base64>
```

`#` starts a comment (outside quotes). A `variable` line lists its settings as `key=value` pairs; text values are in quotes (with `\"` for a quote), and choices are separated by `|`, as in `choices="Sine|Saw"`. `values="0|1"` gives the value each option sends, in the same order (without it, each option sends its position: 0, 1, 2...). The variable's `value` and `default` are option positions. Types are `number`, `integer`, `toggle` and `choice`; widgets are `knob`, `slider`, `field`, `toggle` and `dropdown`. `slot` is the variable's DAW parameter (from 0). `bind` connects a Variable node to its variable.

### Versions

The first line gives the format version. A newer MiniSynth always opens files saved by an older one, and each file is saved with the lowest version that holds it. A file from a newer version is refused with a message rather than half-loaded. Unknown node types and unknown variable settings (from a newer version) are skipped with a warning.

Projects from before 1.0 (`.msynproj`, first line `minisynth-project`) hold the same entries and still open; save them again to get a `.msy`.

## Plugin state

The plugin saves its state inside your DAW project: the synth's name, its `.msy` text and all 128 parameter slot values, behind a version number. Opening the project compiles the text again. No external files are needed, and newer versions of the plugin always open states saved by older ones.

## Other files

MiniSynth keeps its own files in one folder in your user account, shared by the app and the plugins:

| System | Folder |
|---|---|
| Windows | `%LOCALAPPDATA%\MiniSynth` |
| macOS | `~/Library/Application Support/MiniSynth` |
| Linux | `~/.config/MiniSynth` (or `$XDG_CONFIG_HOME/MiniSynth`) |

- `settings.ini`: your settings (File > Settings), such as the theme, and when the app last checked for a new version. Plain `key=value` lines.
- `imgui.ini`: the standalone app's window layout. Delete it (or use **View > Reset Layout**) to get the default layout back.
- `logs/`: logs you turn on, such as the [VST2 host log](../getting-started/plugins.md#debugging-a-host).

Deleting the folder resets everything; synths are never stored there.
