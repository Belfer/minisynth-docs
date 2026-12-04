# A tour of the editor

The editor is the same in the standalone app and in the plugin. It has a menu bar and docked windows. Drag a window's tab to rearrange the layout, and use **View > Reset Layout** to restore the default.

```text
┌───────────────────────────────────────────┬──────────────┐
│ Controls │ Node Editor                    │ [Variables]  │
│ (drawer) │                                │ [Synths]     │
│          │                                ├──────────────┤
│          │                                │ [Inspector]  │
│                                           │ [Engine]     │
│                                           │ (two tabs)   │
├───────────────────────────────────────────┴──────────────┤
│  Bottom panel (app only): the transport bar,             │
│  and the piano under it (or the drum kit beside it)      │
└──────────────────────────────────────────────────────────┘
```

The main area is the **Node Editor**, where you build the synth (its tab is hidden to leave more room; the small triangle in its top-left corner shows it), with the **Controls** drawer on its left: the synth's front end, so you can play with its knobs while you build. On the right, **Variables** and **Synths** share the top as two tabs, and the **Inspector** and **Engine** share a space as two tabs, with the Inspector in front.

## Node Editor

The canvas where you build the patch. The hint at the top reminds you of the essentials: *Right-click: add node | Drag pins: connect | Shift-click link: delete | Del: delete node*.

**Nodes** have coloured title bars by category, inputs on the left and outputs on the right. **Pins** are coloured by [type](../concepts/signals.md):

| Colour | Pin type |
|---|---|
| Red | Audio |
| Orange | Control |
| Yellow | Gate |
| Teal | Pitch |
| White | Trigger |

### Adding a node

Right-click on an empty part of the canvas (without dragging) to open the add menu. It has one submenu per category: *Inputs, Generators, Modulators, Filters, Distortion, Effects, Math & Logic, Utilities, Outputs*. The node appears where you clicked.

Dragging a connection from a pin and letting go on empty canvas also opens the menu, but the new node isn't connected automatically; drag the connection again.

### Connecting

Press on a pin, drag, and release on another pin. You can start from either end; one end must be an input and the other an output.

- An **output** can feed any number of inputs.
- An **input** takes only one connection. To replace it, delete the old link first (Shift-click it).
- **Any pin can connect to any pin.** The colours are a guide, not a rule. See [Signals and pin types](../concepts/signals.md) for why.
- A node can't connect to itself. Loops between nodes are reported in the Engine window (feedback isn't supported yet).

### Selecting, moving and deleting

| Action | How |
|---|---|
| Select a node | Click it |
| Add to or remove from the selection | Ctrl+click |
| Select several | Drag a rectangle on empty canvas (hold Ctrl to add to the selection) |
| Move | Drag a node; all selected nodes move together |
| Delete nodes | Delete key (with the Node Editor focused) |
| Delete a link | Hover it (it turns yellow) and Shift+click |
| Pan | Right-drag on empty canvas |
| Zoom | Mouse wheel (25% to 200%) |
| Recenter (fit the whole graph) | The **Recenter** button (crosshairs) in the graph's top-right corner, or Home |

Zoomed out, text shrinks more slowly than the nodes so it stays readable, but never spills out of a node. Below 45% zoom (or where text would be too small to read), names and labels become bars as wide as the text, thinner the further out, and the pins get larger, so you can still see and make connections across a big patch.

Undo, copy, paste and duplicate are in the [Edit menu](#menus) (Ctrl+Z, Ctrl+C, Ctrl+V, Ctrl+D). The zoom and scroll position are saved with the project.

**Variable nodes** (teal, titled with the variable's name) output a [variable](../concepts/parameters.md)'s value. Drag a variable from the Variables panel onto the canvas to place one, or use the canvas menu's **Variables** submenu.

## Controls drawer

The synth's front end: every [variable](../concepts/parameters.md) as its widget (a knob, slider, number field, toggle or drop-down), in sections by group and in the Variables panel's order. Knobs flow in rows. Sections go side by side when they fit across, like words on a line, each kept whole; a line of them shares out the width left over. A section too wide for the drawer gets the whole width and its knobs wrap.

The drawer sits on the left of the Node Editor. The thin strip with an arrow at its edge hides it or shows it again when you click it, and resizes it when you drag it; it stays the way you leave it. When the window is too narrow for both, the drawer hides by itself and comes back when there's room; clicking the strip then slides it out over the graph, until you click in the graph. In the plugin, the controls view (what the plugin opens on) shows the same controls filling the window.

- **Knobs**: drag up or down; hold Shift for fine control. Double-click to reset.
- **Reset button**: once a control is changed from its default, a circular arrow appears next to it (top right of a knob). Click it to set the control back.
- **Any control**: right-clicking also offers *Reset*.

Changes are heard immediately. In the plugin, they're reported to the DAW for automatable variables.

## Variables

The list of the synth's variables. Click one to edit its settings in the Inspector; *[DAW n]* shows the DAW parameter it owns. **+ Variable** adds one. Drag a variable onto the Node Editor to place a Variable node. Right-click one to place it, move it up or down, or delete it.

## Synths

The synths you've opened or saved lately, newest first, behind the Variables tab. Click one to switch to it (you're asked about unsaved changes first); the open one is in bold. Right-click one to remove it from the list. A synth whose file is gone is greyed out.

The list belongs to your work, not to the editor: in the app it's saved in the track, and in the plugin in the DAW project, so each project brings back its own synths. In the plugin's controls view, the **Recent** button next to **Open Synth...** shows the same list.

## Inspector

Shows the selected variable's settings (see [Variables and automation](../concepts/parameters.md#variables)), or the selected node: its name and id (for example *Oscillator 2*), then every input. For a Variable node, it shows which variable it outputs (change it with the drop-down) and that variable's settings.

- **Connected inputs** read *connected*.
- **Signal inputs** that aren't connected read *not connected*. They are silent; see [Signals](../concepts/signals.md).
- **Every other input** has a control to set its value: a drop-down for choices, a whole-number slider, a logarithmic slider for frequencies and times, or a drag field for wide ranges. Ctrl+click a slider to type a value. Changes are heard immediately, without recompiling. Once you change an input, a reset button appears after it that sets it back to its built-in default (the one in the [node reference](../nodes/README.md)).
- **Var** next to an input promotes it to a [variable](../concepts/parameters.md): a control in the Controls drawer, automatable in a DAW, wired to the input through a new Variable node.

Nodes that use audio files (Wavetable Oscillator, Sample Player, Granular Oscillator, Waveshaper, Additive Oscillator) also show the loaded file, a **Load WAV...** button and **Clear**. See [Wavetables, samples and curves](../concepts/resources.md).

## Engine

The compiler's view of your patch, in a tab behind the Inspector.

The essentials stay in view while you play: **CPU** (the DSP load; green, then amber above 70% and red above 100%), **Voices** playing, and, only when they happen, **Late** blocks and audio **Overruns** (app only). They're in a small box in the Node Editor's bottom-right corner. In the app the box also has a small **scope** of the output, which turns red while the waveform it shows goes past full scale, with **Clipping** over it while the output clips and for 3 seconds after; in the plugin **Clipping** shows in the same line. The app's window can't get narrower than the transport bar up to the layers, or shorter than that width in the screen's shape (9/16 of it on a 16:9 screen); below the width the whole bar needs, the bar wraps onto more lines. Click them to bring up the Engine tab, with all of it in full.

The Node Editor's corner box also shows **Graph error** or a warning count when the patch has problems. The graph is recompiled automatically after every change to its structure (adding, removing or connecting nodes).

- **Graph compiles.** (green): it's playing.
- **Error:** lines (red): the patch can't compile. *The last program that compiled keeps playing*, so you can fix the error without silence. See [Troubleshooting](../reference/troubleshooting.md) for each message.
- **Warning:** lines (yellow): it plays, but something is probably wrong, such as nodes that don't reach an output.
- **Program:** the number of voice and global operations, buffers and parameters.
- **Audio overruns** (app only): audio callbacks the sound card had to wait for.
- **Diagnostics** (app and plugin): what the audio engine is really doing, updated twice a second. See [Diagnostics](../reference/troubleshooting.md#diagnostics) for what each line means.

## Transport (app only)

The bar along the top of the [bottom panel](#bottom-panel-app-only), always in view and always whole, in these parts (they wrap onto more lines when it's narrow): playing and recording, tempo and the click, the track's layers to Quantize, and what the panel shows.

**Playing and recording**

The transport buttons are icons; hover one for its name and what it does.

- **Play** (a triangle) plays the track from bar 1, and **Stop** (a square, on the same button while it plays) goes back there. The Space bar does the same.
- **Record** (the red circle) counts in, then records what you play from bar 1 until you press **Stop** (or Space): the notes and how hard you played them, pitch bend, the mod wheel, the sustain pedal and other controllers, from the computer keys, the on-screen keyboard and wheels, and MIDI. It records into the selected [layer](#layers), replacing what was in it, while the other layers play along. The track plays back through the synth, so it sounds like whatever the synth does now. A note played just before bar 1 counts as starting on it.
- The **position** shows the bar and beat (during the count-in, bars 0 and below).

**Tempo**

- **BPM** sets the tempo, for the song and the [Tempo](../nodes/modulators.md#tempo) node; drag it, or double-click to type. Next to it is the **time signature**: beats in a bar, and the note that gets a beat.
- **Click** (the metronome) turns the metronome on and off; it's lit while it's on. The **metronome** clicks on every beat while the song plays, higher on the first beat of a bar. Right-click Click to set the **count-in**: how many bars of clicks come before recording starts (off, 1, 2 or 4; it always clicks).

**The track**

- The **Layer** squares 1 to 9 are the track's [layers](#layers) (when they start a line of the bar, without the word "Layer").
- **Loop** (two arrows going round) makes the track play round and round, and next to it is the loop's length in bars (see [Looping](#looping)). With Loop off, the track's length in bars is there instead, with a timeline of the whole track that fills as it plays: you see how long it is and where you are. It turns red while you record, and grows as you record past the end.
- **Quantize** makes the track's notes start on the nearest 1/4, 1/8, 1/16 or 1/32 note when it plays. What you played is kept, so you can change it any time.

### Layers

A track has 9 layers, all played on the same synth, so you can build a part up one take at a time: a bass line in layer 1, then chords over it in layer 2, then a melody in layer 3. Click a layer to pick it; the next recording goes there and replaces only what you record in that layer: its notes if you play some, and the moves of each knob you turn (see [Knob moves](#knob-moves-automation)).

| Square | Means |
|---|---|
| Outline only | Empty |
| Filled teal | Has notes |
| Accent colour | Selected: Record goes here |
| Amber, number struck through | Muted |
| Bright ring around it | Soloed |

Right-click a layer for **Solo** (only that layer plays; soloing another layer moves the solo there), **Mute** and **Clear Layer...** (asks first, and can't be undone). Mute and solo are saved with the track.

### Looping

Turn on **Loop** to use the track as a looper:

1. With an empty track, press **Record** and play. When you're done, press **Record** again (its tooltip says it sets the loop): the loop's length becomes what you played, rounded up to the bar, and it carries on playing. You can also set the length first, by dragging the bars field. If you clear or undo everything, a length the first take set goes too (it shows **- bars**), so the next take sets it again; a length you set yourself stays.
2. Pick another layer and press **Record** while the loop plays. It waits for the loop to come round (the button is dimmed red), records one pass into that layer, and stops recording by itself; the loop plays on with the new part in it.
3. Do it again for each part. Playing into a layer that has notes replaces them, so a part you didn't like is easy to try again. A pass where you only turn a knob keeps the notes (they play on while you turn it), so you can add knob moves one knob at a time.

With a length set, **Record** from the stopped state counts in, records one pass and leaves the loop playing. While a loop plays, the position shows where in the loop it is, and the strip next to the length fills up as it goes round: the tall marks are bars, the short ones beats. It turns red while a pass is being recorded. Press **Stop** (or Space) to stop everything.

### Knob moves (automation)

Turning a control while you record (in the Controls drawer, the controls view or the Inspector) records its moves into the layer too, with the notes. A take replaces only what's in it: the moves of the knobs you turned, and the layer's notes only if you played some. With one mouse, record one knob per pass: the notes and the knobs from earlier passes stay. When the track plays, the control moves by itself, and its value plays with it. A small dot in a control's corner shows that the track is moving it. Grab the control to take over: your hand wins while you hold it, and the track takes it back when you let go. When the song stops, the control goes back to the value you set.

Moves are kept by the control's name, so a track keeps working on another synth with a control of the same name. **Track > Automation...** lists them (a *lane* per control) with the control each one moves. Pick another control there to move that one instead (for example when the other synth names it differently), *(none)* to silence a lane, or **Delete** to remove its moves. A lane whose control this synth doesn't have stays in the track, greyed out, and plays again on a synth that has it.

The tempo, time signature, metronome and count-in are remembered. While the song is stopped, the Tempo node keeps its own clock running, so tempo-synced sounds keep moving while you play.

The **Track** menu saves the track as a `.mst` file and opens it again (*New Track*, *Open Track...*, *Save Track*, *Save Track As...*). A track plays on whichever synth is open, so you can try it on another one from the **Synths** tab. It remembers the synth it was recorded with (saved when you save the track, if the synth is saved), and opening it asks whether to open that synth or keep the one you have. The Synths tab's list is saved in the track too. *Undo Recording* brings back the layer you last recorded into, as it was before; after an edit on the [step grid](#steps) it's *Undo Step Edit*. Each undo goes one more back (up to 64).

## Bottom panel (app only)

Along the bottom of the app: the [transport bar](#transport-app-only) and how you play the synth on screen. The drop-down at the end of the bar, after Quantize, picks what the panel shows: **Piano** or **Drum Kit** (more are planned). The app remembers your choice. The **MIDI** menu at the top of each works the same for both.

The piano needs width, so it goes under the bar. The drum kit needs height, so the bar gets a column on the left, with the kit's [step grid](#steps) under it, and the kit gets the rest; drag the line between them to change the column's width.

The strip along the panel's top edge is a handle, like a drawer's: drag it to make the panel taller or shorter (each layout remembers its own height), or click it to close the piano or kit and leave the bar alone; click or drag it again to open them. It stops where the graph would get too short, and never makes the bar too small for its controls. When the app's window is too short or too narrow for the piano or kit, the panel is just the bar, and they come back when there's room. The computer keys and MIDI still play while they're closed. **View > Reset Layout** brings back the default sizes.

### Piano

A keyboard you play like a stylus keyboard, covering a piano's full range (A0 to C8, 88 notes), with the sharps as short contacts between the naturals. Notes play at velocity 0.8.

- **With the mouse**: the pointer is the stylus. Press on a contact to play it, and keep the button held to sweep across the keyboard: each contact you cross plays its note and ends the last, so it plays one note at a time. Lift the button, or move off the keyboard, to stop.
- **With the computer keyboard**: the keys cover about two and a half octaves, shown by the bar above the keys, with each key's letter on its contact. Z plays C3 and Q middle C, and the keys go by where they are, so any keyboard layout (AZERTY, QWERTZ) keeps the piano shape. Choose where they start with **Computer keys** above the keyboard: the arrows move them an octave down or up, and **key** picks the note Z plays (so you can play in any key without learning a new fingering). See [Keyboard and mouse](../reference/shortcuts.md) for the layout. While you hold keys, the mouse can bend and work the mod wheel (see [below](#bending-and-modulating-while-you-play)).
- **With a MIDI keyboard or controller**: plug it in and play. The **MIDI** menu above the keys picks which devices play the synth: all of them (the default, remembered), one, or none. Devices plugged in later show up by themselves. Notes play at the velocity you play them, and pitch bend, the mod wheel, the sustain pedal and other controllers work (see the [MIDI Controls](../nodes/io.md#midi-controls) node).

Left of the keys are two wheels, as on a hardware keyboard: **pitch bend** (drag up or down; it springs back to the middle) and the **mod wheel** (it stays where you leave it; drag it or scroll over it). In the default patch the mod wheel adds vibrato; in your own patches it does whatever you wire a [MIDI Controls](../nodes/io.md#midi-controls) node's Mod Wheel output to.

Every note that's playing lights up, whether from the mouse, the computer keyboard, a MIDI device or the track playing back.

### Drum kit

A drum kit seen from above, drawn rather than labelled, its pieces overlapping as on a real kit: drums are skins in a rim with tension lugs, cymbals are brass with grooves and a bell, the hi-hat is two plates and the clap is two hands. It fills the window's height and spreads across its width; pieces may run past the edges, and only the part you can see plays. Where pieces overlap, the one in front plays. It's set up as for a right-handed drummer: the hi-hat on the left under the crash, the floor tom on the right under the ride. Like the snare's rim, the ride has zones that sound different: the bell in the middle, the bow, and the edge round the outside. The hi-hat is one pair of plates: its middle plays it closed (the one you play most, so the bigger target), its outer ring open, and the plates spread apart on screen while it's open.

The kit is on the right of the bottom panel, with the transport bar in a column on its left (see [Bottom panel](#bottom-panel-app-only)). Hover a piece for its name. The notes are the General MIDI drum notes. They play the [drum kit sample](../guides/samples.md) (`samples/drums/drum_kit.msy`) and any synth that puts its drums there:

| Piece (note) | Where | Key |
|---|---|---|
| Crash (49) | Top left | Q |
| High Tom (48) | Over the left kick | W |
| Clap (39) | Top middle, between the toms | E |
| Mid Tom (45) | Over the right kick | R |
| Ride (51) | Top right: the bow, between the bell and the edge | T |
| Ride Bell (53) | The ride's middle | Y |
| Ride Edge (59) | The ride's outer ring | U |
| Open Hi-hat (46) | The hi-hat's outer ring | A |
| Hi-hat (42, closed) | Left, under the crash: the hi-hat's middle | S |
| Kick (36) | Bottom, left of the snare | D |
| Snare (38) | The middle | F |
| Kick 2 (35) | Bottom, right of the snare: a double pedal | G |
| Floor Tom (41) | Right, under the ride | H |
| Rimshot (37) | The snare's outer ring | V |

Click a piece to hit it, or hold the button and sweep across the kit like a stylophone: each piece you move onto is hit, and the last one let go. The higher on a drum, the harder the hit (from a soft 0.25 at the bottom to 1 at the top). The keys go by where they are, so any keyboard layout works, and each piece shows its key. Keys and MIDI play at the velocity they send (0.8 for the keys). A piece lights while its note is held, from the mouse, the keys, MIDI or the track playing back. The drum kit sample plays every piece (the second kick sounds like the first); a synth with no sound on a note is silent there.

#### Steps

Under the transport bar, left of the kit, is a step grid like a drum machine's: a row per piece and a column per step, with each beat's steps shaded in turn and a line at each bar. It shows the selected [layer](#layers) of the track, and edits it while the loop plays: what you change is heard on the next pass, and the step playing now is highlighted.

- **Click** an empty step to add a hit there (velocity 0.8; while stopped you hear it), or a lit one to remove it. **Drag** to go on adding or removing along the way. **Right-click** removes.
- **Scroll** on a lit step to make it louder or softer (brighter is louder); on an empty one, scroll to move along a track too long to fit.
- The steps are the [Quantize](#transport-app-only) notes (1/16: 16 a bar in 4/4), so the grid needs **Loop** on, a length, and Quantize on; it says which is missing. While recording it waits for the take.
- A recorded hit shows on the step it plays on, and keeps its own timing: with Quantize off it plays as you played it. Hits added on the grid are exactly on their step.
- *Undo Step Edit* in the **Track** menu takes back the last click or drag (or scroll on one step).

### Bending and modulating while you play

While you hold notes on the computer keyboard, the mouse can work the two wheels, so you don't have to reach for them:

| While you hold computer keys | What it does |
|---|---|
| Scroll | Moves the mod wheel (5% a notch, unless you change it in Settings) |
| Right-click | Starts bending: the cursor hides, and moving the mouse up bends the notes up, down bends them down |
| Right-click again | Gives the mouse back. The bend stays where it is. |
| Let go of every key | Gives the mouse back too. The notes ring out at the pitch they reached. |

Until you right-click, the mouse works as usual, so you can turn knobs while notes play. While it bends, the cursor stays hidden in place, as in a first-person game, so the mouse never runs into the edge of the screen; it comes back where it was. A right-click picks up from where the bend is, so the pitch never jumps, and the next note you play after letting go of every key starts unbent. With no computer keys held, a right-click is an ordinary right-click and the scroll wheel scrolls.

In **File > Settings** you can swap the two (the scroll wheel bends, and after a right-click the mouse moves the mod wheel), set how far the mouse moves for a full bend and how much a scroll notch does, or turn all of this off.

## Menus

**File**

| Item | Shortcut | |
|---|---|---|
| New Project | Ctrl+N | Starts again from the default patch |
| Open Project... | Ctrl+O | Opens a `.msy` |
| Open from Clipboard | Ctrl+Shift+V | Opens a synth's text from the clipboard, such as one an AI wrote (a code block around it is fine). It opens as an unsaved project. |
| Save Project | Ctrl+S | Saves the synth as a `.msy` |
| Save Project As... | Ctrl+Shift+S | |
| Settings... | | App only: [bending and modulating with the mouse](#bending-and-modulating-while-you-play) (on or off, which of the mouse and the scroll wheel bends, and how far each goes), the MIDI input, the theme, and the [update check](install.md#updates) (on or off, and *Check now*). Saved in `settings.ini` in MiniSynth's [settings folder](../reference/files.md#other-files). |
| Exit | | App only |

The file browser lists the folders you used recently and your usual folders (Desktop, Documents, Music and so on, plus the samples next to the app) on the left. The path at the top can be edited: type or paste a folder, or a whole file path, and press Enter.

You're asked before unsaved changes are lost (*Save*, *Don't Save*, *Cancel*). The window title shows the project name, with `*` when there are unsaved changes.

**Edit**

| Item | Shortcut | |
|---|---|---|
| Undo | Ctrl+Z | Takes back the last change |
| Redo | Ctrl+Y or Ctrl+Shift+Z | Puts back what you undid |
| Cut, Copy | Ctrl+X, Ctrl+C | The selected nodes, with their values and the links between them |
| Paste | Ctrl+V | Pastes the copied nodes (where the mouse is, with the shortcut). They can go into another synth, or another instance of the plugin. |
| Duplicate | Ctrl+D | Copies the selected nodes next to themselves |

Everything you change in the synth can be undone: adding, deleting and moving nodes, links, input values, variables and their settings, knob moves and loaded audio files. A whole drag (a knob turned or a node moved) is one step. Scrolling and zooming the canvas aren't. The last 200 steps are kept, until you open or start another project. Undoing back to what you last saved clears the `*` from the title.

Select several nodes with Ctrl+click, or by dragging a rectangle on an empty part of the canvas. Copied nodes are plain `.msy` text, so you can paste them into a chat too. Pasted Variable nodes keep their variable within the same synth; in another synth the variable is added. A synth has one Voice Output and one Master Output, so those aren't pasted when it already has them.

**Graph**: *Load Default Patch* rebuilds the starting patch; *Clear Graph* removes every node.

**View**: *Reset Layout*, and *Theme* (*Dark* or *Light*). The theme is shared by the app and the plugin, and remembered. In the plugin's controls view, the **Light Theme** / **Dark Theme** button next to **Open Synth...** and **Edit Synth** switches it too.

## Files

A synth is saved as one `.msy` file: the graph, every input value, the variables, node positions, the canvas view, and any loaded audio files. It's readable text, and it's compiled whenever it's opened. The plugin opens the same files. See [Files and formats](../reference/files.md).
