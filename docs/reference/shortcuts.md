# Keyboard and mouse

## Shortcuts

| Keys | Action |
|---|---|
| Ctrl+N | New project |
| Ctrl+O | Open project (also in the plugin's controls view) |
| Ctrl+S | Save project |
| Ctrl+Shift+S | Save project as |
| Ctrl+Z | Undo |
| Ctrl+Y, Ctrl+Shift+Z | Redo |
| Ctrl+E | Export synth (once the graph compiles) |
| Delete | Delete the selected nodes (Node Editor focused) |
| Esc | Close a dialog or message; in the app, quit (asks about unsaved changes) |

On macOS, use Cmd instead of Ctrl for these shortcuts (Cmd+Z, Cmd+Shift+Z and so on).

Shortcuts are ignored while a dialog or menu is open. While you're typing in a text field, Ctrl+Z and Ctrl+Y undo and redo the typing instead. In a DAW, the host may keep some shortcuts for itself; the **Edit** menu always works.

## Mouse in the Node Editor

| Mouse | Action |
|---|---|
| Right-click on empty canvas | Add node menu |
| Right-drag on empty canvas | Pan |
| Wheel | Zoom (25% to 200%) around the cursor |
| Click a node | Select it (the Inspector shows it) |
| Ctrl+click a node | Add it to or remove it from the selection |
| Drag on empty canvas | Select with a rectangle (Ctrl keeps the current selection) |
| Drag a node | Move the selected nodes |
| Drag from a pin to a pin | Connect |
| Drag from a pin to empty canvas | Add node menu (the new node isn't connected) |
| Shift+click a link | Delete the link |

In the Inspector, Ctrl+click a slider to type an exact value.

## Computer keyboard (standalone app)

Two rows of keys play about two and a half octaves, laid out like a piano: the letter rows are the white keys and the row above them the black keys. The layout below is the default; move it with **Computer keys** in the [Keyboard window](../getting-started/tour.md#keyboard-app-only) (an octave at a time, or to start on any key). The keyboard on screen marks the notes the keys play with a bar above them.

```text
 Black:   S   D       G   H   J          2   3       5   6   7
 White: Z   X   C   V   B   N   M      Q   W   E   R   T   Y   U   I   O   P   [   ]
        C3  D   E   F   G   A   B      C4  D   E   F   G   A   B   C5  D   E   F   G
```

| Keys | Notes (default) |
|---|---|
| Z S X D C V G B H N J M | C to B from MIDI 48 (C3) |
| Q 2 W 3 E R 5 T 6 Y 7 U | C to B from MIDI 60 (C4, middle C) |
| I O P [ ] | MIDI 72, 74, 76, 77, 79 (white keys) |
| , . / | MIDI 60, 62, 64 (same as Q, W, E) |

- Velocity is fixed at 0.8.
- A held key keeps its note if you change the octave or key, and releases it when you let go.
- Keys don't play while you're typing in a text field or a dialog is open, or while Ctrl or Alt is held.
- Switching to another window releases all notes.

Note names here use the convention where MIDI 60 is C4; some DAWs call it C3.

The on-screen **Keyboard** window has all 88 piano notes: press and sweep across it with the mouse (see [Keyboard](../getting-started/tour.md#keyboard-app-only)).
