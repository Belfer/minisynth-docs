# Variables and automation

A synth has two kinds of values you can set:

- **Variables**: the synth's controls. They appear in the **Controls** drawer (left of the graph) as knobs, sliders, drop-downs and so on, and the automatable ones are the parameters your DAW sees. You decide which values are variables.
- **Input values**: every other unconnected input, set in the Inspector. They're part of the sound design and saved with the project, but not shown in the Controls drawer or to the DAW.

Changing either is instant and never recompiles. Most nodes smooth their inputs over a few milliseconds, so turning a knob or automating it doesn't click or "zipper".

## Variables

A variable is like a variable in Unreal's Blueprints: a named value with settings, used in the graph through **Variable nodes**.

| Setting | What it does |
|---|---|
| Name | Shown on its control and in the DAW. Names are unique within a synth. |
| Type | *Number*, *Whole number*, *On/off* or *Choice* (a list of named options, see below). |
| Widget | How it looks in the Controls drawer: *Knob*, *Slider* or *Number field* for numbers, *Toggle* for on/off, *Dropdown* (or a knob or slider) for choices. |
| Min, Max | The range of its control and of automation. |
| Step | Numbers only: snap to multiples of this from Min (0 = continuous). |
| Logarithmic | Numbers only: equal movement per octave, for frequencies and times. Needs Min above 0. |
| Unit | Shown after the value, for example *Hz* or *s*. |
| Group | A section in the Controls drawer. Variables with the same group sit together. |
| Automatable | Whether the DAW sees it as a parameter (see below). |
| Default | What its reset button sets it back to (also right-click > *Reset*, or double-clicking a knob). *Use current value as default* copies the current value. |
| Options | Choice only: the list of options (see below). |

### Choice options

How a choice's options work depends on what it's connected to.

**Connected to an input with named options** (like an Oscillator's *Waveform* or a filter's *Mode*), the options come from that input: the variable lists Sine, Saw, Square and Triangle, and each one sends exactly that waveform. You can't pick a wrong value. You're still free to:

- **rename** an option: "Smooth" for Sine (the original name is shown next to a renamed one);
- **reorder** them with the arrows: the control and the DAW follow your order;
- **hide** ones you don't want on the front end with **x**, and bring them back from the *Hidden* list below.

Connecting a choice variable to such an input replaces its options with the input's (unless they already are some of them). A Variable node also wired to an input *without* named options sends it the same numbers the named input gets (Sine 0, Saw 1, Square 2, Triangle 3); put a Scale Offset in between if it needs other numbers. If it feeds two inputs with different named options, the first one decides and a warning says so.

**Not connected to such an input**, each option is a label and a number you type, for example *Left* 0, *Middle* 0.5 and *Right* 1 for a crossfader, or 0, 12 and 24 to switch octaves. Add options with **+ Option**.

In a DAW, a choice steps through the options in your order, with your labels.

### Making variables

- **Promote an input**: select a node, and in the Inspector click **Var** next to an input. The input becomes a variable with the same range, value and type, wired to the input through a new Variable node. This is the quickest way.
- **From the Variables panel**: click **+ Variable**, set it up in the Inspector, then drag it onto the canvas to place a Variable node, and connect the node's *Value* output where you like.
- **From the canvas**: right-click empty canvas, **Variables**, then a variable (or *New Variable*).

One variable can feed any number of Variable nodes and inputs, in the voice section, the global section or both: one *Brightness* knob can open two filters and raise an FM index at once. Use **Scale Offset** between the Variable node and an input to give each destination its own amount.

Select a variable in the Variables panel (or a Variable node) to edit its settings in the Inspector. Right-click a variable in the panel to place it in the graph, move it up or down (the Controls drawer follows the panel's order) or delete it. Deleting a variable also deletes its Variable nodes.

## In a DAW

The plugins show the DAW **only automatable variables**, up to 128. Each one gets a **parameter slot** when it's created (shown as *[DAW n]* in the Variables panel) and keeps it for life: adding, removing, reordering or rewiring nodes and variables never moves it, so automation stays on the right control. A slot freed by deleting a variable is given to the next new one. Turning *Automatable* off gives up the slot too; turning it back on takes the first free one, which may be a different one.

Editing a variable's control in the plugin window is reported to the DAW, so it can be recorded, and DAW automation moves the control. Input values in the Inspector are never automated; promote an input to a variable to automate it.

## In the app's tracks

In the standalone app, turning a control while you record puts its moves in the track (see [Knob moves](../getting-started/tour.md#knob-moves-automation)), for every variable, automatable or not. The moves are kept by the variable's **name**, so renaming a variable leaves its moves without a control; **Track > Automation...** plays a lane on another variable.

## Variables versus modulation

A variable is set by you (or the DAW) and changes slowly. Modulation is a signal from another node and can change every sample. To modulate around a variable's value, add the modulation to it:

```text
Variable (base) ─▶ Add (A)
LFO x depth ────▶ Add (B) ─▶ Filter Cutoff
```

or use **Scale Offset** with the modulator on *In* and Variable nodes on *Scale* (depth) and *Offset* (base value).
