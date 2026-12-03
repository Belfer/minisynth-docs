# A tour of the editor

The editor is the same in the standalone app and in the plugin. It has a menu bar and docked windows. Drag a window's tab to rearrange the layout, and use **View > Reset Layout** to restore the default.

```text
┌───────────────────────────────────────────┬──────────────┐
│ [Node Editor] [Controls]                  │  Variables   │
│                                           ├──────────────┤
│   (two tabs sharing the main area)        │  Inspector   │
│                                           ├──────────────┤
│                                           │   Engine     │
├───────────────────────────────────────────┴──────────────┤
│  Keyboard (app only)                                     │
└──────────────────────────────────────────────────────────┘
```

The main area has two tabs: the **Node Editor**, where you build the synth, and **Controls**, the synth's front end.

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

Zoomed out, text shrinks more slowly than the nodes so it stays readable, but never spills out of a node. Below 45% zoom, nodes show only their colour and larger pins, so you can still see and make connections across a big patch.

There is no undo, copy/paste or duplicate yet, so save often. The zoom and scroll position are saved with the project.

**Variable nodes** (teal, titled with the variable's name) output a [variable](../concepts/parameters.md)'s value. Drag a variable from the Variables panel onto the canvas to place one, or use the canvas menu's **Variables** submenu.

## Controls

The synth's front end: every [variable](../concepts/parameters.md) as its widget (a knob, slider, number field, toggle or drop-down), in sections by group and in the Variables panel's order. Knobs flow in rows.

- **Knobs**: drag up or down; hold Shift for fine control. Double-click to reset.
- **Reset button**: once a control is changed from its default, a circular arrow appears next to it (top right of a knob). Click it to set the control back.
- **Any control**: right-clicking also offers *Reset*.

Changes are heard immediately. In the plugin, they're reported to the DAW for automatable variables.

## Variables

The list of the synth's variables. Click one to edit its settings in the Inspector; *[DAW n]* shows the DAW parameter it owns. **+ Variable** adds one. Drag a variable onto the Node Editor to place a Variable node. Right-click one to place it, move it up or down, or delete it.

## Inspector

Shows the selected variable's settings (see [Variables and automation](../concepts/parameters.md#variables)), or the selected node: its name and id (for example *Oscillator 2*), then every input. For a Variable node, it shows which variable it outputs (change it with the drop-down) and that variable's settings.

- **Connected inputs** read *connected*.
- **Signal inputs** that aren't connected read *not connected*. They are silent; see [Signals](../concepts/signals.md).
- **Every other input** has a control to set its value: a drop-down for choices, a whole-number slider, a logarithmic slider for frequencies and times, or a drag field for wide ranges. Ctrl+click a slider to type a value. Changes are heard immediately, without recompiling. Once you change an input, a reset button appears after it that sets it back to its built-in default (the one in the [node reference](../nodes/README.md)).
- **Var** next to an input promotes it to a [variable](../concepts/parameters.md): a control on the Controls tab, automatable in a DAW, wired to the input through a new Variable node.

Nodes that use audio files (Wavetable Oscillator, Sample Player, Granular Oscillator, Waveshaper, Additive Oscillator) also show the loaded file, a **Load WAV...** button and **Clear**. See [Wavetables, samples and curves](../concepts/resources.md).

## Engine

The compiler's view of your patch. The graph is recompiled automatically after every change to its structure (adding, removing or connecting nodes).

- **Graph compiles.** (green): it's playing.
- **Error:** lines (red): the patch can't compile. *The last program that compiled keeps playing*, so you can fix the error without silence. See [Troubleshooting](../reference/troubleshooting.md) for each message.
- **Warning:** lines (yellow): it plays, but something is probably wrong, such as nodes that don't reach an output.
- **Program:** the number of voice and global operations, buffers and parameters.
- **Audio overruns** (app only): audio callbacks the sound card had to wait for.
- **Diagnostics** (app and plugin): what the audio engine is really doing, updated twice a second. See [Diagnostics](../reference/troubleshooting.md#diagnostics) for what each line means.

## Keyboard (app only)

A keyboard you play like a stylus keyboard, covering a piano's full range (A0 to C8, 88 notes), with the sharps as short contacts between the naturals. Notes play at velocity 0.8.

- **With the mouse**: the pointer is the stylus. Press on a contact to play it, and keep the button held to sweep across the keyboard: each contact you cross plays its note and ends the last, so it plays one note at a time. Lift the button, or move off the keyboard, to stop.
- **With the computer keyboard**: the keys cover about two and a half octaves, shown by the bar above the keys, with each key's letter on its contact. Z plays C3 and Q middle C, and the keys go by where they are, so any keyboard layout (AZERTY, QWERTZ) keeps the piano shape. Choose where they start with **Computer keys** above the keyboard: the arrows move them an octave down or up, and **key** picks the note Z plays (so you can play in any key without learning a new fingering). See [Keyboard and mouse](../reference/shortcuts.md) for the layout. While you hold keys, the mouse can bend and work the mod wheel (see [below](#bending-and-modulating-while-you-play)).
- **With a MIDI keyboard or controller**: plug it in and play. The **MIDI** menu above the keys picks which devices play the synth: all of them (the default, remembered), one, or none. Devices plugged in later show up by themselves. Notes play at the velocity you play them, and pitch bend, the mod wheel, the sustain pedal and other controllers work (see the [MIDI Controls](../nodes/io.md#midi-controls) node).

Left of the keys are two wheels, as on a hardware keyboard: **pitch bend** (drag up or down; it springs back to the middle) and the **mod wheel** (it stays where you leave it; drag it or scroll over it). In the default patch the mod wheel adds vibrato; in your own patches it does whatever you wire a [MIDI Controls](../nodes/io.md#midi-controls) node's Mod Wheel output to. The **BPM** field sets the tempo for the [Tempo](../nodes/modulators.md#tempo) node; drag it, or double-click to type.

Every note that's playing lights up, whether from the mouse, the computer keyboard or a MIDI device.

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
