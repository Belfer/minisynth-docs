# Keyboard and mouse

## Shortcuts

| Keys | Action |
|---|---|
| Ctrl+N | New project (plugin: new synth) |
| Ctrl+O | Open a project, song, synth or track (plugin: a synth; also in its controls view) |
| Ctrl+Shift+V | Open a synth, project or song from the clipboard (plugin: a synth; also in its controls view) |
| Ctrl+S | Save project (plugin: the synth) |
| Ctrl+Shift+S | Save project as (plugin: the synth) |
| Ctrl+R | In the app: export the track as audio (**File > Export > Audio...**) |
| Ctrl+Z | Undo |
| Ctrl+Y, Ctrl+Shift+Z | Redo |
| Ctrl+C, Ctrl+X | Copy or cut the selected nodes (Node Editor focused) |
| Ctrl+V | Paste nodes where the mouse is (Node Editor focused) |
| Ctrl+D | Duplicate the selected nodes (Node Editor focused) |
| Delete | Delete the selected nodes (Node Editor focused) |
| Esc | Close a dialog or message; disarm a control armed for the mouse wheel; otherwise, in the app, quit (asks about unsaved changes) |
| Space | In the app: play from bar 1, or stop (not while typing in a text field) |
| Home | Recenter: fit the whole graph in view (Node Editor focused) |

On macOS, use Cmd instead of Ctrl for these shortcuts (Cmd+Z, Cmd+Shift+Z and so on).

Shortcuts are ignored while a dialog or menu is open. While you're typing in a text field, Ctrl+Z, Ctrl+Y, Ctrl+C, Ctrl+X and Ctrl+V work on the text instead. In a DAW, the host may keep some shortcuts for itself; the **Edit** menu always works.

## Mouse in the Node Editor

| Mouse | Action |
|---|---|
| Right-click on empty canvas | Add node menu |
| Right-drag on empty canvas (or over a connection) | Pan |
| Wheel | Zoom (25% to 200%) around the cursor |
| **Recenter** button (top-right) | Fit the whole graph in view (or press Home) |
| Click a node | Select it (the Inspector shows it) |
| Ctrl+click a node | Add it to or remove it from the selection |
| Drag on empty canvas | Select with a rectangle (Ctrl keeps the current selection) |
| Drag a node | Move the selected nodes |
| Drag from a pin to a pin | Connect |
| Drag from a pin to empty canvas | Add node menu (the new node isn't connected) |
| Shift+click a link | Delete the link (the one lit up, nearest the mouse) |

In the Inspector, Ctrl+click a slider to type an exact value.

## Computer keyboard (standalone app)

Two rows of keys play about two and a half octaves, laid out like a piano: the letter rows are the white keys and the row above them the black keys. It's the layout FL Studio and trackers use. Z plays C3, so the Q row starts on middle C. The keys go by where they are on the keyboard, not by what they type, so on an AZERTY or QWERTZ keyboard the shape is the same (the keyboard on screen shows your own letters). The layout below is the default; move it with **Computer keys** in the [bottom panel's piano](../getting-started/tour.md#piano) (an octave at a time, or to start on any key). The keyboard on screen marks the notes the keys play with a bar above them.

```text
 Black:   S   D       G   H   J          2   3       5   6   7       9   0       =
 White: Z   X   C   V   B   N   M      Q   W   E   R   T   Y   U   I   O   P   [   ]
        C3  D   E   F   G   A   B      C4  D   E   F   G   A   B   C5  D   E   F   G
```

| Keys | Notes (default) |
|---|---|
| Z S X D C V G B H N J M | C to B from MIDI 48 (C3) |
| Q 2 W 3 E R 5 T 6 Y 7 U | C to B from MIDI 60 (C4, middle C) |
| I 9 O 0 P [ = ] | C to G from MIDI 72 (C5) |
| , L . ; / | MIDI 60 to 64 (the same as Q 2 W 3 E) |

- Velocity is fixed at 0.8.
- A held key keeps its note if you change the octave or key, and releases it when you let go.
- Keys don't play while you're typing in a text field or a dialog is open, or while Ctrl, Alt or Cmd is held.
- Switching to another window releases all notes.
- **While you hold keys**, the scroll wheel moves the mod wheel (except over a control you clicked to arm it, which it changes), and a **right-click** lets you bend them with the mouse (move it up or down). Right-click again, or let go of every key, to have the mouse back. See [Bending and modulating while you play](../getting-started/tour.md#bending-and-modulating-while-you-play).

Note names here use the convention where MIDI 60 is C4; some DAWs (Ableton Live, Logic, Cubase) call it C3, and FL Studio calls it C5.

The bottom panel's piano has all 88 piano notes: press and sweep across it with the mouse (see [Piano](../getting-started/tour.md#piano)).

## Computer keyboard: drum kit

With the bottom panel on **Drum Kit**, the keys play the kit by position, laid out as it is on screen: each row of letters plays a row of the kit, left to right.

| Keys | Pieces |
|---|---|
| Q W E R T | Crash (49), High Tom (48), Clap (39), Cowbell (56), Mid Tom (45) |
| Y U I | The ride's bow (51), bell (53) and edge (59) |
| A S | Open Hi-hat (46), Hi-hat (42) |
| G H | Snare (38), Rimshot (40) |
| J K L | The second ride's bow (88), bell (89) and edge (90) |
| Z C B | Pedal Hi-hat (44), Kick (36), Side Stick (37) |
| N M | Floor Tom (41), High Floor Tom (43) |

S and Z hold the hi-hat's pedal down (CC 4) while they're held, so they choke an open hi-hat.

They play at velocity 0.8; click a drum higher up to hit it harder. See [Drum kit](../getting-started/tour.md#drum-kit).

## Step grid and layers (app only)

| Mouse | Action |
|---|---|
| Click an empty step, and drag | Add steps (heard while stopped) |
| Click a lit step, and drag; or right-click and drag | Remove steps |
| Ctrl+scroll on a lit step | Louder or softer (5% a notch) |
| Scroll | Scroll the drums up or down |
| Shift+scroll or a sideways swipe | Move a bar at a time (when the track is longer than the grid) |
| Click a drum's **M** or **S** | Mute it, or solo it (soloing another moves the solo there) |
| Ctrl+click **S** | Add the drum to those soloed |
| Click a layer square | Pick the layer to record into; its synth opens in the editor, and what you play goes to it |
| Right-click a layer square | Its name, *Solo*, *Mute*, *Synth* (*The Track's*, or another of the project's synths) and *Clear Layer...* (Ctrl+click *Solo* adds it to those soloed) |

See [Steps](../getting-started/tour.md#steps) and [Layers](../getting-started/tour.md#layers). MiniSynth Player has keys of its own: see [Playing](../guides/player.md#playing).

## Controls

| Mouse | Action |
|---|---|
| Drag a knob up or down | Turn it (Shift: fine) |
| Click a control, then scroll over it | Change it (about 1% a notch, Shift: 0.1%; one step for whole numbers, choices and toggles). Click elsewhere or press Escape to stop |
| Double-click a knob | Back to its default |
| Right-click a control | *Reset to* its default |
