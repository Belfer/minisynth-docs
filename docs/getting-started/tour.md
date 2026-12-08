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

<img src="/minisynth-docs/docs-img/current/editor-dark.png" alt="The app as it first opens: the default synth in the Node Editor, its Controls drawer on the left, the Variables and Inspector on the right, and the transport bar and piano along the bottom" className="only-dark" /><img src="/minisynth-docs/docs-img/current/editor-light.png" alt="The app as it first opens: the default synth in the Node Editor, its Controls drawer on the left, the Variables and Inspector on the right, and the transport bar and piano along the bottom" className="only-light" />

The main area is the **Node Editor**, where you build the synth (its tab is hidden to leave more room; the small triangle in its top-left corner shows it), with the **Controls** drawer on its left: the synth's front end, so you can play with its knobs while you build. On the right, **Variables** and **Synths** share the top as two tabs, and the **Inspector** and **Engine** share a space as two tabs, with the Inspector in front.

## Node Editor

The canvas where you build the patch. The hint at the top reminds you of the essentials: *Right-click: add node | Drag pins: connect | Shift-click link: delete | Del: delete | Ctrl+C/V: copy, paste*.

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
| Delete a link | Hover it (the connection nearest the mouse lights up) and Shift+click |
| Pan | Right-drag on empty canvas, or over a connection |
| Zoom | Mouse wheel (25% to 200%) |
| Recenter (fit the whole graph) | The **Recenter** button (crosshairs) in the graph's top-right corner, or Home |

Zoomed out, text shrinks more slowly than the nodes so it stays readable, but never spills out of a node. Below 45% zoom (or where text would be too small to read), names and labels become bars as wide as the text, thinner the further out, and the pins get larger, so you can still see and make connections across a big patch.

Undo, copy, paste and duplicate are in the [Edit menu](#menus) (Ctrl+Z, Ctrl+C, Ctrl+V, Ctrl+D). The zoom and scroll position are saved with the project.

**Variable nodes** (teal, titled with the variable's name) output a [variable](../concepts/parameters.md)'s value. Drag a variable from the Variables panel onto the canvas to place one, or use the canvas menu's **Variables** submenu (its *New Variable* adds one and places its node).

## Controls drawer

The synth's front end: every [variable](../concepts/parameters.md) as its widget (a knob, slider, number field, toggle or drop-down), in sections by group and in the Variables panel's order. Knobs flow in rows. Sections go side by side when they fit across, like words on a line, each kept whole; a line of them shares out the width left over. A section too wide for the drawer gets the whole width and its knobs wrap.

The drawer sits on the left of the Node Editor. The thin strip with an arrow at its edge hides it or shows it again when you click it, and resizes it when you drag it; it stays the way you leave it. When the window is too narrow for both, the drawer hides by itself and comes back when there's room; clicking the strip then slides it out over the graph, until you click in the graph. In the plugin, the controls view (what the plugin opens on) shows the same controls filling the window.

- **Knobs**: drag up or down; hold Shift for fine control. Double-click to reset.
- **Scroll wheel**: click a control (or drag it) and it's armed, with a ring in the accent colour; then scrolling over it changes it, about 1% of its range a notch (Shift: finer), or one step a notch for whole numbers, choices and toggles. Clicking anywhere else or pressing Escape disarms it, so scrolling elsewhere scrolls as usual. Over the armed control the wheel changes it even while you hold keys (which otherwise sends the wheel to the mod wheel). A run of notches is one undo step, and records as a knob move while the track records.
- **Reset button**: once a control is changed from its default, a circular arrow appears next to it (top right of a knob). Click it to set the control back.
- **Any control**: right-clicking also offers *Reset to* its default.

Changes are heard immediately. In the plugin, they're reported to the DAW for automatable variables.

## Variables

The list of the synth's variables. Click one to edit its settings in the Inspector; *[DAW n]* shows the DAW parameter it owns. **+ Variable** adds one. Drag a variable onto the Node Editor to place a Variable node. Right-click one to place it, move it up or down, or delete it.

## Synths

Behind the Variables tab. **In the app**, it lists the project's synths: click one to play the selected layer on it (the track's synth for a layer without its own) and open it; the open one is in bold, and a synth the track plays says where (*Track*, *Layer 2*). Each row shows its name and, under it, its file, or that it's kept in the project (*kept as exported* when *Write Back on Save* is off); a link icon marks a synth linked to its file, and the open synth's name gets a `*` while it has unsaved changes. **New Synth** adds one (the default patch) and **Import...** adds a synth file, linked. Right-click one to *Play the Layer on It*, *Rename...* or *Export Synth...* it, turn *Write Back on Save* on or off, *Locate...* a missing file, *Unlink* it or *Remove from Project* (not while the track or a layer plays on it). See [projects](../reference/files.md#projects-msp-and-songs-mss-app-only) for what linking does.

**In the plugin**, it lists the synths you've opened or saved lately, newest first. Click one to switch to it (you're asked about unsaved changes first). Right-click one to remove it from the list. A synth whose file is gone is greyed out. The list is saved in the DAW project, so each project brings back its own synths. In the controls view, the **Recent** button next to **Open Synth...** shows the same list.

## Inspector

Shows the selected variable's settings (see [Variables and automation](../concepts/parameters.md#variables)), or the selected node: its name and id (for example *Oscillator 2*), then every input. For a Variable node, it shows which variable it outputs (change it with the drop-down) and that variable's settings.

- **Connected inputs** read *connected*.
- **Signal inputs** that aren't connected read *not connected*. They are silent; see [Signals](../concepts/signals.md).
- **Every other input** has a control to set its value: a drop-down for choices, a whole-number slider, a logarithmic slider for frequencies and times, or a drag field for wide ranges. Ctrl+click a slider to type a value. Changes are heard immediately, without recompiling. Once you change an input, a reset button appears after it that sets it back to its built-in default (the one in the [node reference](../nodes/README.md)).
- **Var** next to an input promotes it to a [variable](../concepts/parameters.md): a control in the Controls drawer, automatable in a DAW, wired to the input through a new Variable node.

Nodes that use audio files (Wavetable Oscillator, Sample Player, Granular Oscillator, Waveshaper, Additive Oscillator) also show the loaded file, a **Load WAV...** button and **Clear**. See [Wavetables, samples and curves](../concepts/resources.md).

## Engine

The compiler's view of your patch, in a tab behind the Inspector.

The essentials stay in view while you play: **CPU** (the DSP load; green, then amber above 70% and red above 100%), **Voices** playing, **FPS** (how often the window redraws; amber when its slowest frames drop below 30), and, only when they happen, **Late** blocks and audio **Overruns** (app only). They're in a small box in the Node Editor's bottom-right corner. In the app the box also has a small **scope** of the output, which turns red while the waveform it shows goes past full scale, with **Clipping** over it while the output clips and for 3 seconds after; in the plugin **Clipping** shows in the same line. The app's window can't get narrower than the transport bar up to the layers, or shorter than that width in the screen's shape (9/16 of it on a 16:9 screen); below the width the whole bar needs, the bar wraps onto a second line. Click them to bring up the Engine tab, with all of it in full.

The Node Editor's corner box also shows **Graph error** or a warning count when the patch has problems. The graph is recompiled automatically after every change to its structure (adding, removing or connecting nodes).

- **Graph compiles.** (green): it's playing.
- **Error:** lines (red): the patch can't compile. *The last program that compiled keeps playing*, so you can fix the error without silence. See [Troubleshooting](../reference/troubleshooting.md) for each message.
- **Warning:** lines (yellow): it plays, but something is probably wrong, such as nodes that don't reach an output.
- **Program:** the number of voice and global operations, buffers and parameters.
- **Audio overruns** (app only): audio callbacks the sound card had to wait for.
- **Diagnostics** (app and plugin): what the audio engine is really doing, updated twice a second. See [Diagnostics](../reference/troubleshooting.md#diagnostics) for what each line means.
- **Frame rate** (app and plugin): how often the window redraws and how evenly, with a graph of the last 5 seconds' frame times; in the app, also how long each frame takes to draw. See [Frame rate](../reference/troubleshooting.md#frame-rate).

## Transport (app only)

The bar along the top of the [bottom panel](#bottom-panel-app-only), always in view and always whole, in these parts: playing and recording, tempo and the click, what the panel shows, and the track's layers to Quantize. When it's narrow, the layers to Quantize go on a second line, never more: the word *Quantize* is left out until there's room for it.

**Playing and recording**

The transport buttons are icons; hover one for its name and what it does.

- **Play** (a triangle) plays the track from bar 1, and **Stop** (a square, on the same button while it plays) goes back there. The Space bar does the same.
- **Record** (the red circle) counts in, then records what you play from bar 1 until you press **Stop** (or Space): the notes and how hard you played them, pitch bend, the mod wheel, the sustain pedal and other controllers, from the computer keys, the on-screen keyboard and wheels, and MIDI. It records into the selected [layer](#layers), replacing what was in it, while the other layers play along. The track plays back through its synths (each layer's own, or the track's), so it sounds like whatever they do now. A note played just before bar 1 counts as starting on it.
- The **position** shows the bar and beat (during the count-in, bars 0 and below).

**Tempo**

- **BPM** sets the tempo, for the song and the [Tempo](../nodes/modulators.md#tempo) node; drag it, or double-click to type. Next to it is the **time signature**: beats in a bar, and the note that gets a beat.
- **Click** (the metronome) turns the metronome on and off; it's lit while it's on. The **metronome** clicks on every beat while the song plays, higher on the first beat of a bar. Right-click Click to set the **count-in**: how many bars of clicks come before recording starts (off, 1, 2 or 4; it always clicks).

**The track**

- The **Layer** squares 1 to 9 are the track's [layers](#layers) (when they start a line of the bar, without the word "Layer").
- **Loop** (two arrows going round) makes the track play round and round, and next to it is the loop's length in bars (see [Looping](#looping)). With Loop off, the track's length in bars is there instead, with a timeline of the whole track that fills as it plays: you see how long it is and where you are. It turns red while you record, and grows as you record past the end.
- **Quantize** makes the track's notes start on the nearest 1/4, 1/8, 1/16 or 1/32 note when it plays. What you played is kept, so you can change it any time. A new track starts at 1/16; *Off* plays it as you played it.
- **Swing**, beside it, plays every other step of the Quantize grid late, for a shuffle: 50% puts it on the triplet, 75% as late as a dotted note. It needs Quantize on, and is saved with the track.
- Right-click a layer to give it a name (such as *Bass*), shown when you point at it and saved with the track.

### Layers

A track has 9 layers, so you can build a part up one take at a time: a bass line in layer 1, then chords over it in layer 2, then a melody in layer 3. Click a layer to pick it; the next recording goes there and replaces only what you record in that layer: its notes if you play some, and the moves of each knob you turn (see [Knob moves](#knob-moves-automation)).

| Square | Means |
|---|---|
| Outline only | Empty |
| Filled green | Has notes (faded while another layer is soloed) |
| Accent colour | Selected: Record goes here |
| Amber, number struck through | Muted |
| Blue ring around it | Soloed |

Right-click a layer for **Solo** (only that layer plays; soloing another layer moves the solo there, and Ctrl+click on Solo adds the layer to those soloed instead), **Mute**, **Synth** and **Clear Layer...** (asks first, and can't be undone). Mute and solo are saved with the track.

Every layer plays on the track's synth unless you give it one of its own: right-click it, then **Synth** and pick another of the project's synths (add them in the [Synths](#synths) tab), or *The Track's* to go back. So one track can play a bass on one synth and chords on another, each on its own layer. Selecting a layer opens its synth in the editor, and what you play goes to it, so you hear the part you're about to record. A layer's tooltip says when it has a synth of its own.

### Looping

Turn on **Loop** to use the track as a looper:

1. With an empty track, the length is **Auto**: press **Record** and play. When you're done, press **Record** again (its tooltip says it sets the loop): the loop's length becomes what you played, rounded up to the bar, and it carries on playing. Or set the length first, by dragging the bars field (drag it below 1 bar for Auto again, while the track is empty). If you clear or undo everything, a length the first take set goes too, back to Auto; a length you set yourself stays. Turning Loop on for a track that has something in it makes the loop as long as that, in whole bars.
2. Pick another layer and press **Record** while the loop plays. It waits for the loop to come round (the button is dimmed red), records one pass into that layer, and stops recording by itself; the loop plays on with the new part in it.
3. Do it again for each part. Playing into a layer that has notes replaces them, so a part you didn't like is easy to try again. A pass where you only turn a knob keeps the notes (they play on while you turn it), so you can add knob moves one knob at a time.

With a length set, **Record** from the stopped state counts in, records one pass and leaves the loop playing. While a loop plays, the position shows where in the loop it is, and the strip next to the length fills up as it goes round: the tall marks are bars, the short ones beats. It turns red while a pass is being recorded. Press **Stop** (or Space) to stop everything.

### Knob moves (automation)

Turning a control while you record (in the Controls drawer, the controls view or the Inspector) records its moves into the layer too, with the notes. A take replaces only what's in it: the moves of the knobs you turned, and the layer's notes only if you played some. With one mouse, record one knob per pass: the notes and the knobs from earlier passes stay. When the track plays, the control moves by itself, and its value plays with it. A small dot in a control's corner shows that the track is moving it. Grab the control to take over: your hand wins while you hold it, and the track takes it back when you let go. When the song stops, the control goes back to the value you set.

Moves are kept by the control's name, so a track keeps working on another synth with a control of the same name. **Track > Automation...** lists them (a *lane* per control) with the control each one moves. Pick another control there to move that one instead (for example when the other synth names it differently), *(none)* to silence a lane, or **Delete** to remove its moves from every layer (asks first, and can't be undone). A lane whose control this synth doesn't have stays in the track, greyed out, and plays again on a synth that has it.

The tempo, time signature, metronome and count-in are remembered. While the song is stopped, the Tempo node keeps its own clock running, so tempo-synced sounds keep moving while you play.

The track is part of the project and saved with it (**File > Save Project**). **File > Export > Track...** saves it as a `.mst` file of its own, and **File > Open...** or **Import > Track...** opens one. The **Track** menu has *New Track* (you're asked first when the track has something in it), *Track Info...* (its name, description and key, who made it, its copyright and license, and a link), *Automation...* and *Undo Recording*. A track remembers the tempo it was made at: it's saved with the project's tempo, opening it on its own sets the tempo bar to it, and importing one made at another tempo asks which tempo to use. A track plays on its synth, and each layer on its own if it has one: clicking another synth in the **Synths** tab plays the selected layer on it instead (the track's synth, for a layer without its own), so you can try a part on another sound. *Undo Recording* brings back the layer you last recorded into, as it was before; after an edit on the [step grid](#steps) it's *Undo Step Edit*. Each undo goes one more back (up to 64).

## Bottom panel (app only)

Along the bottom of the app: the [transport bar](#transport-app-only) and how you play the synth on screen. The drop-down after the metronome, before the layers, picks what the panel shows: **Piano** or **Drum Kit** (more are planned). The app remembers your choice. The **MIDI** menu at the top of each works the same for both.

The piano needs width, so it goes under the bar. The drum kit needs height, so the bar gets a column on the left, with the kit's [step grid](#steps) under it, and the kit gets the rest; drag the line between them to change the column's width.

The strip along the panel's top edge is a handle, like a drawer's: drag it to make the panel taller or shorter (each layout remembers its own height), or click it (or drag it all the way down) to close the piano or kit and leave the bar alone; click or drag it again to open them. It stops where the graph would get too short, and never makes the bar too small for its controls. When the app's window is too short or too narrow for the piano or kit, the panel is just the bar, and they come back when there's room. The computer keys and MIDI still play while they're closed. **View > Reset Layout** brings back the default sizes (and the piano).

### Piano

A keyboard you play like a stylus keyboard, covering a piano's full range (A0 to C8, 88 notes), with the sharps as short contacts between the naturals. Notes play at velocity 0.8.

- **With the mouse**: the pointer is the stylus. Press on a contact to play it, and keep the button held to sweep across the keyboard: each contact you cross plays its note and ends the last, so it plays one note at a time. Lift the button, or move off the keyboard, to stop.
- **With the computer keyboard**: the keys cover about two and a half octaves, shown by the bar above the keys, with each key's letter on its contact. Z plays C3 and Q middle C, and the keys go by where they are, so any keyboard layout (AZERTY, QWERTZ) keeps the piano shape. Choose where they start with **Computer keys** above the keyboard: the arrows move them an octave down or up, and **key** picks the note Z plays (so you can play in any key without learning a new fingering). See [Keyboard and mouse](../reference/shortcuts.md) for the layout. While you hold keys, the mouse can bend and work the mod wheel (see [below](#bending-and-modulating-while-you-play)).
- **With a MIDI keyboard or controller**: plug it in and play. The **MIDI** menu above the keys picks which devices play the synth: all of them (the default, remembered), one, or none. Devices plugged in later show up by themselves. Notes play at the velocity you play them, and pitch bend, the mod wheel, the sustain pedal and other controllers work (see the [MIDI Controls](../nodes/io.md#midi-controls) node).

Left of the keys are two wheels, as on a hardware keyboard: **pitch bend** (drag up or down; it springs back to the middle) and the **mod wheel** (it stays where you leave it; drag it or scroll over it). In the default patch the mod wheel adds vibrato; in your own patches it does whatever you wire a [MIDI Controls](../nodes/io.md#midi-controls) node's Mod Wheel output to.

Every note that's playing lights up, whether from the mouse, the computer keyboard, a MIDI device or the track playing back.

### Drum kit

<img src="/minisynth-docs/docs-img/current/drums-dark.png" alt="The drum kit, with the transport bar and the step grid in a column on its left, playing the drum_and_bass sample loop" className="only-dark" /><img src="/minisynth-docs/docs-img/current/drums-light.png" alt="The drum kit, with the transport bar and the step grid in a column on its left, playing the drum_and_bass sample loop" className="only-light" />

A drum kit seen from above, drawn rather than labelled, its pieces overlapping as on a real kit: drums are skins in a rim with tension lugs, cymbals are brass with grooves and a bell, the hi-hat is two plates, the clap is two hands and the cowbell is a bell on its clamp. It fills the window's height and spreads across its width; pieces may run past the edges, and only the part you can see plays. Where pieces overlap, the one in front plays. It's set up as for a right-handed drummer: the hi-hat on the left under the crash, the floor toms on the right under the ride, and a second ride behind the first. Like the snare's rim, each ride has zones that sound different: the bell in the middle, the bow, and the edge round the outside. The hi-hat is one pair of plates with its pedal at its foot: its middle plays it open, its edge closed, and in between half open, as where you hit it sets the pedal. Hold the button and move out from the middle and the pedal closes the hi-hat as it rings, choking it; move in and it opens. On screen, the plates spread apart as the pedal opens them.

The kit is on the right of the bottom panel, with the transport bar in a column on its left (see [Bottom panel](#bottom-panel-app-only)). Hover a piece for its name, note and key (and, while it's faded, why the track doesn't play it). The notes are the General MIDI drum notes. They play the [drum kit sample](../guides/samples.md) (`samples/drums/drum_kit.msy`) and any synth that puts its drums there:

| Piece (note) | Where | Key |
|---|---|---|
| Crash (49) | Top left | Q |
| High Tom (48) | Over the left kick | W |
| Clap (39) | Top middle, between the toms | E |
| Cowbell (56) | Top middle, right of the clap | R |
| Mid Tom (45) | Over the right kick | T |
| Ride (51) | Top right: the bow, between the bell and the edge | Y |
| Ride Bell (53) | The ride's middle | U |
| Ride Edge (59) | The ride's outer ring | I |
| Open Hi-hat (46) | The hi-hat's middle (the pedal open; half open further out) | A |
| Hi-hat (42, closed) | Left, under the crash: the hi-hat's edge (the pedal closed) | S |
| Side Stick (37) | The drumstick lying under the snare | B |
| Snare (38) | The middle | G |
| Rimshot (40) | The snare's outer ring | H |
| Ride 2 (88) | Right, behind the ride: a bigger, darker ride's bow | J |
| Ride 2 Bell (89) | The second ride's middle | K |
| Ride 2 Edge (90) | The second ride's outer ring | L |
| Pedal Hi-hat (44) | The pedal at the hi-hat's foot: the plates closing, no stick | Z |
| Kick (36) | Bottom, left of the snare | C |
| Floor Tom (41) | Bottom, right of the snare | N |
| High Floor Tom (43) | Bottom right, under the ride | M |

General MIDI has no notes for a second ride, so its three are 88 to 90, past the last of General MIDI 2's drums (87): no file or other kit uses them for anything else.

The hi-hat's pedal is **CC 4**, the foot controller, as e-drum kits and drum libraries send it: 0 open, 127 closed. An open hi-hat (46) rings for as long as the pedal lets it: fully open when it's up (and when nothing sends CC 4, so General MIDI files sound as they should), shorter as it closes, and choked when it's down. The closed hi-hat (42) and the pedal (44) are short whatever it is. The kit's keys work the pedal too: holding S or Z holds it down, so they choke an open hi-hat as a real foot would; A plays the hi-hat with the pedal up. Mouse hits on the hi-hat set it from where you hit. It's recorded on a track like any controller.

Click a piece to hit it, or hold the button and sweep across the kit like a stylophone: each piece you move onto is hit, and the last one let go. The higher on a drum, the harder the hit (from a soft 0.25 at the bottom to 1 at the top). The keys go by where they are, laid out as the kit is: the top letter row plays the pieces along the top, the middle row the hi-hat, the snare and the second ride, and the bottom row the feet and the floor toms. So any keyboard layout works, and each piece shows its key. Keys and MIDI play at the velocity they send (0.8 for the keys). A piece lights while its note is held, from the mouse, the keys, MIDI or the track playing back. The drum kit sample plays every piece (and 35, the General MIDI's second bass drum, as the kick); a synth with no sound on a note is silent there.

#### Steps

Under the transport bar, left of the kit, is a step grid like a drum machine's (the **Steps** tab): a row per piece and a column per step, with each beat's steps shaded in turn and a line at each bar. It shows the selected [layer](#layers) of the track, and edits it while the loop plays: what you change is heard on the next pass, and the step playing now is highlighted.

- **Click** an empty step to add a hit there (velocity 0.8; while stopped you hear it), or a lit one to remove it. **Drag** to go on adding or removing along the way. **Right-click** removes.
- **Ctrl+scroll** on a lit step to make it louder or softer (brighter is louder).
- **M** and **S** beside each drum's name mute it or solo it: a muted drum doesn't play from the track, and while any drum is soloed only those play. Clicking S solos that drum alone; Ctrl+click adds it to the drums soloed. Its steps fade, its name dims and its piece on the kit fades while it's silent (for a zone, such as the rimshot or the ride's bell, just that part of the piece); you can still play it yourself. They go with the [layers'](#layers) mute and solo (a hit plays when both its layer and its drum do), and they're saved with the track.
- The steps never get too small to click. When the track's bars don't all fit, the grid shows as many whole bars as do (one, two or three in a usual window; more on a wide screen), and the arrows at the right of the tabs (or **Shift+scroll**, or a trackpad's sideways swipe) move it a bar at a time; while the loop plays, the bars it's in come into view. The column under the bar is kept wide enough for one bar, as long as the kit still has room beside it. The tabs' line also says which layer the grid shows, its notes and its length, and warns when a hidden drum has steps.
- When the drums don't all fit up and down, **scroll** moves through them.
- The **Drums** tab picks which drums the grid shows, to leave out the ones you don't use: tick or untick each (they still play). *Only the Track's* shows just the drums the track plays, highlighted in the list; *Show All* brings them all back. The app remembers your choice. When a hidden drum has steps on the layer, the grid says so.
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

**File** (in the app)

| Item | Shortcut | |
|---|---|---|
| New Project | Ctrl+N | Starts again: one synth (the default patch) and an empty track |
| Open... | Ctrl+O | Opens a project (`.msp`), a song (`.mss`), a synth (`.msy`) or a track (`.mst`) |
| Open Recent | | The last 10 files you opened or saved (one that's gone is greyed out, marked *missing*); *Clear List* empties it |
| Open from Clipboard | Ctrl+Shift+V | Opens a synth's, project's or song's text from the clipboard, such as one an AI wrote (a code block around it is fine). It opens as an unsaved project. |
| Save Project | Ctrl+S | Saves the project as a `.msp`, and writes back the linked synths and track that changed (see [projects](../reference/files.md#projects-msp-and-songs-mss-app-only)). After opening a synth or track on its own, saves that file. |
| Save Project As... | Ctrl+Shift+S | |
| Song Info... | | The song's title, description, credits (author, copyright, license, link), album, track number, genre and year, saved with the project and in a song. Every field is optional; an empty one uses the track's (**Track > Track Info...**). **Export > Audio** tags the file with it. |
| Export > Song... | | The whole project in one `.mss` file, to share: compressed (about 4 to 8 times smaller), or readable text if you choose it in **Settings...** |
| Export > Synth..., Track... | | The open synth, or the track, as a file of its own, which the project then links to |
| Export > Audio... | Ctrl+R | The track played on its synth (each layer on its own, if it has one), rendered as an audio file (a final mix): choose the **Format** (WAV, FLAC, MP3 or Ogg Vorbis), the passes round a loop, the tempo, and the format's setting: for WAV 16-bit, 24-bit or 32-bit float; for FLAC 16-bit or 24-bit; for MP3 the **Bitrate**, 128 to 320 kbps; for Ogg Vorbis the **Quality**, 3 to 10 (about 112 to 500 kbps); then 44.1, 48 or 96 kHz (MP3: 44.1 or 48) and where to save it. WAV keeps the sound as it is, and so does FLAC, in about half the space; MP3 and Ogg make much smaller files to share, and Ogg sounds better at the same size (MiniSynth's MP3 encoder is a simple one, so use a high bitrate). It renders faster than real time, with a progress bar (then *Encoding* for FLAC, MP3 and Ogg), and goes on after the end until the sound dies away (reverb and releases, at most 10 s). A sound that keeps going without notes (a wind or a drone) would never die away, so the tail also ends, faded out, once its level stays below -60 dB without getting quieter, and says so: to have such a sound fade out with the song, multiply it by a [Tempo](../nodes/modulators.md#tempo) node's Track Playing. It then says how loud it got, and whether anything was cut off at full scale. The file is tagged, so players and file browsers show it, from **File > Song Info...**: the title, description, album, track number, genre and year, and the credits (author, copyright, license and link), each empty one taken from the track's (**Track > Track Info...**), with the track's key and the tempo. The song's author is the album artist, and the contributing artists are the song's author and the track's author, if that's someone else. Most players have no license field, so the comment reads *description · License: ...*; the link is the author's web page (Explorer's *Author URL*; a WAV file, which has none, adds it to the comment). |
| Import > Synth..., Track... | | Adds a synth file to the project, or makes a track file its track, linked |
| Track File | | When the track is linked: *Write Back on Save*, *Locate...*, *Unlink* |
| Settings... | | App only: [bending and modulating with the mouse](#bending-and-modulating-while-you-play) (on or off, which of the mouse and the scroll wheel bends, and how far each goes), the MIDI input, how songs are exported (*Compressed* or *Readable text*), the theme, and the [update check](install.md#updates) (on or off, and *Check now*). Saved in `settings.ini` in MiniSynth's [settings folder](../reference/files.md#other-files). |
| Exit | | App only |

**File** (in the plugin) has *New Synth* (Ctrl+N), *Open Synth...* (Ctrl+O), *Open Synth from Clipboard* (Ctrl+Shift+V), *Save Synth* (Ctrl+S) and *Save Synth As...* (Ctrl+Shift+S): the plugin works on one synth, saved as a `.msy`.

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

Everything you change in the synth can be undone: adding, deleting and moving nodes, links, input values, variables and their settings, knob moves and loaded audio files. A whole drag (a knob turned or a node moved) is one step. Scrolling and zooming the canvas aren't. Up to the last 200 steps are kept (fewer for synths with large audio files), until you switch to another synth or open or start another project. Undoing back to what you last saved clears the `*` from the title.

Select several nodes with Ctrl+click, or by dragging a rectangle on an empty part of the canvas. Copied nodes are plain `.msy` text, so you can paste them into a chat too. Pasted Variable nodes keep their variable within the same synth; in another synth the variable is added. A synth has one Voice Output and one Master Output, so those aren't pasted when it already has them.

**View**: *Reset Layout* puts every window, panel and size back as on a new install: the windows docked where they start, the Controls drawer open at its usual width, the bottom panel on the piano at its usual height, every drum shown on the step grid, and the Automation window closed. Your settings, theme, tempo and files aren't touched. *Theme* (*Dark* or *Light*) is shared by the app and the plugin, and remembered. In the plugin's controls view, the **Light Theme** / **Dark Theme** button next to **Open Synth...** and **Edit Synth** switches it too.

**Synth**: *New Synth* starts the open synth again from the default patch; *Clear Synth* removes every node and variable. Both can be undone. *Synth Info...* sets its name and description, who made it, its copyright and license, and a link, saved in the synth.

**Track** (app only): see [the transport](#transport-app-only).

**About**: the version, the licence and a link to this manual.

In the plugin, the **View** menu also has *Controls Only*, which goes back to the controls view (as does **[Controls Only]** on the menu bar).

The menus are in that order: File, Edit, View, Synth, Track (in the app) and About, with **[Controls Only]** before About in the plugin.

## Files

In the app, the project (`.msp`) holds its synths and its track, each inline or linked to a file of its own (see [projects](../reference/files.md#projects-msp-and-songs-mss-app-only)). You can also drop a project, song, synth or track on the window to open it, or double-click one (see [Installing](install.md#opening-files-with-a-double-click)); a song double-clicked opens in [MiniSynth Player](../guides/player.md) when it's installed (use **File > Open...** to edit it).

A synth is saved as one `.msy` file: the graph, every input value, the variables, node positions, the canvas view, and any loaded audio files. It's readable text, and it's compiled whenever it's opened. The plugin opens the same files. See [Files and formats](../reference/files.md).
