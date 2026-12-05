# Files and formats

| File | What it is | Made by | Opened by |
|---|---|---|---|
| `.msp` | A project: everything the app has open, its synths and its track, each inside it or linked to its own file (app only) | File > Save Project | File > Open... |
| `.mss` | A song: a project with everything inside it, one file to share (app only) | File > Export > Song... | File > Open... |
| `.msy` | A synth: its graph, variables and audio files | File > Export > Synth... (app), File > Save Synth (plugin) | File > Open... (app), File > Open Synth... (plugin) |
| `.mst` | A track: what you recorded, in layers, with its loop and knob moves (app only) | File > Export > Track... | File > Open... |
| `.wav` | Audio for wavetables, samples and curves | Your audio tools | *Load WAV...* in the Inspector |

## Projects (`.msp`) and songs (`.mss`), app only

A project is everything the app has open: the synths in the **Synths** tab and the track. Each of them (a *part*) is either kept inside the project file or linked to a file of its own, a `.msy` or `.mst`:

- **Save Project** (Ctrl+S) writes a linked part back to its file when you changed it, so a synth you exported stays up to date for the plugin and other projects. If something else changed the file since the project last read or wrote it (another project, or an editor), nothing is saved yet and you're asked (**File Changed**), for each such part: *Save Mine over It*, *Use the File's* (your changes to it are dropped) or *Keep Mine in the Project* (it's unlinked: the project keeps your version, and the file stays as it is).
- Right-click a linked synth in the Synths tab (or use **File > Track File** for the track): with *Write Back on Save* off, the file stays as it is and the project keeps your version instead. *Unlink* keeps the part in the project only. When its file is missing, *Locate...* finds where it went.
- When a linked file was changed elsewhere since the project was saved, opening the project uses the file's version and says so; if the project has its own edited copy, that's used, and saving asks what to do (see above).
- A linked part whose file is missing opens from the project's own copy, if it has one (it has one only when its version differs from the file's), or shows as missing until you locate it.
- **Export > Synth...** and **Export > Track...** write a part to its own file and link it. **Import** adds a synth file to the project, or makes a track file its track, linked.
- Opening a `.msy` or `.mst` on its own starts a project with just that part, linked (a track also brings the synth it was recorded with, when that file is there): Ctrl+S saves that file, until you save the project with **Save Project As...**.

A song (`.mss`) is the same thing with every part inside it: one file to share, or to keep as it is. **Export > Song...** makes one. It opens as a new, untitled project, so saving it asks where to put the `.msp`.

```text
miniproject 1
synth id="kit" name="Drum Kit" file="synths/drum_kit.msy" hash=0123456789abcdef
synth id="bass" name="Bass"
track id="beat" name="Beat"
view synth="kit" track="beat"

@part synth "bass"
minisynth 1
node 1 56494E50 40 210
...
@end

@part track "beat"
minitrack 1
...
@end
```

A song starts with `minisong 1`. Each `synth` or `track` line is a part: `id` names it inside the project (it never changes), `name` is what's shown (the id when left out). A linked part has `file=`, relative to the project; `hash` is a fingerprint of the file as the project last read or wrote it, so a save can tell whether something else changed it. `writeback=0` turns writing back off, and `edited=1` says the project's version differs from the file's. `view` is the synth and track that were open.

A part's text sits between `@part <kind> "<id>"` and `@end`, exactly as its own file would hold it, so a part can be copied out into a file (no line of a synth or track starts with `@`). A part that's linked and the same as its file isn't copied in. A song has every part's text and no `file=`.

Entries, settings and part kinds that this version doesn't know (from a newer one) are kept as they are and written back when you save. Projects and songs follow the same [version](#versions) rules as synths.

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

## Tracks (`.mst`, app only)

A `.mst` file is a [recorded track](../getting-started/tour.md#transport-app-only): events, not audio, so it plays through whichever synth is open and sounds like whatever that synth does now. It's readable text like a synth file, and holds:

- the synth it was recorded with, and the synths in the Synths tab (paths relative to the track; all optional);
- its length in bars, time signature, Loop, Quantize, which layers are muted or soloed, and which drums (from the step grid);
- the events, each at a time in beats: notes with their length and velocity, pitch bend, controllers (mod wheel, sustain pedal and other CCs), pressure, and knob moves by the control's name;
- the Automation window's lane maps.

```text
minitrack 1
synth path="bass.msy"
recent path="pads/warm.msy"
track bars=4 time=4/4 loop=1 quantize=16 muted=3
map lane="Cutoff" to="Brightness"
note beat=0 length=0.5 key=60 velocity=0.8 layer=2
bend beat=0.25 value=-0.5
cc beat=0.5 number=1 value=0.25
pressure beat=1 value=0.75
param beat=1.5 lane="Cutoff" value=0.42
```

`layer=` is the event's layer (1 to 9; 1 when left out). `muted=` and `solo=` list layers; `mutedkeys=` and `solokeys=` list keys (MIDI notes, 0 to 127: the step grid's drum mutes and solos), as in `track bars=1 mutedkeys=42,46 solokeys=36`. Those two came in track version 2 (MiniSynth 1.3.1): a track with no muted or soloed drums is still saved as version 1, so MiniSynth 1.3.0 opens it; one with some is saved as `minitrack 2`, which 1.3.0 refuses as from a newer version. `beat=` counts quarter notes from the start of bar 1. Bend values go from -1 to 1; controller, pressure and knob-move values from 0 to 1 (a knob move across its control's range, as a DAW sees it). `map` sends a lane's moves to another control (`to=""` silences it). Tracks follow the same [version](#versions) rules as synths, with `minitrack` and a version number on the first line.

## Plugin state

The plugin saves its state inside your DAW project: the synth's name, its `.msy` text and all 128 parameter slot values, behind a version number, and (from 1.3) the list in the editor's Synths tab. Opening the project compiles the text again. No external files are needed, and newer versions of the plugin always open states saved by older ones.

## Other files

MiniSynth keeps its own files in one folder in your user account, shared by the app and the plugins:

| System | Folder |
|---|---|
| Windows | `%LOCALAPPDATA%\MiniSynth` |
| macOS | `~/Library/Application Support/MiniSynth` |
| Linux | `~/.config/MiniSynth` (or `$XDG_CONFIG_HOME/MiniSynth`) |

- `settings.ini`: your settings (File > Settings), such as the theme, the **Open Recent** list, and when the app last checked for a new version. Plain `key=value` lines.
- `imgui.ini`: the standalone app's window layout. Delete it (or use **View > Reset Layout**) to get the default layout back.
- `logs/`: logs you turn on, such as the [VST2 host log](../getting-started/plugins.md#debugging-a-host).

Deleting the folder resets everything; synths are never stored there.
