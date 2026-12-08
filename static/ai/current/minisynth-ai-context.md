# MiniSynth: context for writing synths

You are helping someone make a synthesizer for **MiniSynth**, a modular, polyphonic software synth (a standalone app and a VST3/VST2 plugin). A MiniSynth synth is a single text file, a `.msy`, that describes a graph of nodes. Read this whole file, then write a complete `.msy` for what the user asks for (or, in the standalone app, a whole song: see *Whole songs* below). The user opens it with **File > Open...** in the app (**File > Open Synth...** in the plugin) and can fix anything in the graph editor, so a good starting point is more useful than a perfect one, but aim for a file that loads and plays without errors.

Reply with the complete file in one code block, then a short list of the controls (variables) you made. Explain your sound-design choices briefly if it helps.

## How MiniSynth works

- A synth is a **graph**: nodes (oscillators, filters, envelopes, effects, math) whose outputs connect to other nodes' inputs.
- **Every connection carries a number per audio sample.** Any output can connect to any input: an LFO can drive a cutoff, an envelope can drive a level, audio can modulate anything. Pin types (Audio, Control, Gate, Pitch, Trigger) only describe what a pin expects.
- An **input** takes at most one connection. An **output** can feed any number of inputs. To add signals, use an *Add* or *Mixer* node.
- An **unconnected input** uses its value (from a `value` line, or its default). **Signal inputs** (marked *signal* below, like a filter's audio *In*) are silent when unconnected.
- Choice inputs (like *Waveform*) take the option's **position, from 0**: for an Oscillator, Sine is 0, Saw 1, Square 2, Triangle 3.
- **Two sections:**
  - The **voice section**: everything a *Voice Output* node depends on. It runs once per note being played (up to 16 at once). It starts at *Voice Input* (the note's Pitch in Hz, Gate 1 while held, Velocity 0 to 1, Note number) and ends at *Voice Output*.
  - The **global section**: everything a *Master Output* node depends on. It runs once for all notes, starting at *Voice Mix* (the sum of all voices). Shared effects (reverb, delay, compression, limiting) belong here.
- Per-voice signals (anything from *Voice Input*) can't reach *Master Output* except through Voice Output and Voice Mix. *Voice Mix* can't be used in the voice section. There are no feedback loops.
- **Variables** are the synth's controls: named values with a range and a widget (knob, slider, number field, toggle, dropdown). They appear on the *Controls* tab (the plugin's front panel) and, if automatable, as DAW parameters. A *Variable* node outputs a variable's value; connect it to any inputs it should control.

## The .msy format (version 1)

A plain text file, one entry per line. `#` starts a comment, except inside quotes. Blank lines are ignored. Entries, in this order:

```text
minisynth 1                                   first line, always
view <zoom> <scrollX> <scrollY>               optional: canvas view, e.g. view 0.7 0 0
variable <id> key=value ...                   a control (see below); before the binds that use it
node <id> <type hex> <x> <y>                  a node: unique id > 0, its type (8 hex digits, below), canvas position
value <node id> <input index> <number>        an unconnected input's value; after its node
bind <node id> <variable id>                  which variable a Variable node outputs; after its node
link <from node> <output index> <to node> <input index>   a connection; after both nodes
```

- **Indexes** are positions in the node's input or output list below, **starting at 0**.
- `value` lines are optional: an input without one uses its default. A `value` on a connected input is ignored (the connection wins). Files saved by MiniSynth list every input's value; you only need the ones you change.
- **Ranges only apply to values you set.** A connected signal is never clamped to the input's range, so a Scale Offset or Multiply can carry 1500 Hz into a cutoff, or a pitch in Hz into a frequency, even though its own *B* knob range is small. Keep `value` numbers inside the input's range.
- **Node ids** are unique positive integers (1, 2, 3... is fine). **Variable ids** are a separate set of unique positive integers.
- **Positions** only matter for how the graph looks. Lay the graph out left to right in signal order, about 230 units apart horizontally and 170 vertically, with the global section below the voice section.
- Don't write `resource` lines (embedded audio files): you can't produce them. Use the built-in wavetables.
- Optional credits: start the file with `minisynth 2` instead and put an `info` line after it, `info name="..." description="..." author="..." copyright="..." license="..." link="..."` (any of them). Everything else stays the same.

### Variables

```text
variable 1 name="Cutoff" type=number widget=knob value=2000 default=2000 min=20 max=20000 log=1 unit="Hz" group="Filter" automatable=1 slot=0
variable 2 name="Waveform" type=choice widget=dropdown value=1 default=1 choices="Sine|Saw|Square|Triangle" values="0|1|2|3" group="Oscillator" automatable=1 slot=1
```

| Key | Meaning |
|---|---|
| `name` | Shown on the control and in the DAW, in quotes. Unique within the synth. |
| `type` | `number`, `integer`, `toggle` (0 or 1) or `choice`. |
| `widget` | `knob`, `slider` or `field` for numbers and integers; `toggle` for toggles; `dropdown` (or `knob`/`slider`) for choices. |
| `value`, `default` | Current and reset value. For a choice, the **position in the list** (from 0). |
| `min`, `max` | The control's range. Use the target input's range or a narrower, musical one. Leave them out for toggles and choices (they're set from the options). |
| `step` | Optional, numbers only: snap to multiples of this. |
| `log=1` | Logarithmic control, for frequencies and times (needs min > 0). |
| `unit` | Optional, shown after the value, e.g. `"Hz"`, `"s"`, `"dB"`. |
| `group` | Optional section in the Controls drawer, e.g. `"Filter"`. |
| `choices` | Choice only: option labels separated by `|`. |
| `values` | Choice only: what each option sends, separated by `|`, same order as `choices`. To drive a choice input (like Waveform), use that input's option positions. |
| `automatable` | `1` to make it a DAW parameter, `0` not to. |
| `slot` | The DAW parameter number, 0 to 127, unique per variable. Give automatable variables slots 0, 1, 2... in order. |

To use a variable, add a Variable node (`node <id> 56415247 <x> <y>`), bind it (`bind <node id> <variable id>`) and link its output 0 to the inputs it controls. One variable can feed several inputs. Give a synth 4 to 10 variables for the things a player would want to change: tone (cutoff, brightness), envelope (attack, release), character (drive, detune, waveform), effects (reverb or delay mix) and output volume.

## Rules for a synth that works

1. Exactly one *Voice Output* (and usually one *Voice Input*). For effects after the voices, one *Voice Mix* and one *Master Output*; with no Master Output, the voices go straight to the output.
2. Every sound must be shaped by an envelope: multiply the voice's audio by an ADSR (driven by Voice Input's Gate) before Voice Output, or notes never stop.
3. Connect oscillator frequencies to Voice Input's Pitch (output 0), directly or through a Multiply for octaves and detune (0.5 = an octave down, 1.003 = a few cents sharp).
4. Levels add up: several voices and layers sum. Start the global section with a *Utility Gain* of about -6 to -12 dB, and end it with a *Limiter* (ceiling -1 dB) before Master Output. Aim for one held note at velocity 0.8 to be about -16 dB RMS (the samples are), so it isn't much quieter than other synths: long reverbs and slow attacks need more gain, not less.
5. Voice Output's Right (input 1) can be left unconnected for a mono voice (it mirrors Left). Stereo nodes have Left and Right outputs; connect both onward. Their inputs vary: *Chorus* takes one mono *In* and makes it stereo, so feed it a mono signal (or the left channel); *Reverb* takes *In* and *In Right* (leave *In Right* unconnected for a mono source); *Limiter* and *Multiband Compressor* take *In* and *In Right* and keep the channels linked. Nodes with a single *Out* are mono: use one per channel for a stereo signal.
6. Filter cutoffs, envelope times and LFO rates are in Hz and seconds, not 0 to 1. Check each input's range below.
7. Keep every value inside its input's range, and choice values to the listed options.
8. Use a *Scale Offset* (out = in x Scale + Offset) to turn an envelope or LFO (0 to 1, or -1 to 1) into a cutoff in Hz or a pitch ratio.
9. Don't make cycles: a node can't depend on its own output.

The user can check a file before opening it: `MiniSynth --check synth.msy` (or `song.mss`) prints any errors and warnings.

## Patterns

**Filter envelope** (a pluck or brass "wah"): ADSR (Gate from Voice Input) -> Scale Offset (Scale 3000, Offset 300) -> Filter Cutoff.

**Plucks and stabs**: an amp ADSR with a fast attack (0.002), the decay setting the length (0.2 to 0.6 s), Sustain 0 and a short release (0.1). The ADSR's default mode (Gated) is right; the note fades out during the decay even if the key is held.

**Vibrato**: LFO (Rate 5, Depth 1) -> Scale Offset (Scale 0.005, Offset 1) -> Multiply B; Voice Input Pitch -> Multiply A; Multiply -> Oscillator Frequency.

**Detuned layers**: Voice Input Pitch -> Multiply (B 1.004) -> second Oscillator; mix both with a Mixer 4 or Add.

**Sub oscillator**: Sub Oscillator (Octave -1) on Voice Input Pitch, mixed in under the main sound.

**Velocity**: Voice Input Velocity (output 2) -> Multiply with the envelope, so harder notes are louder.

**Mod wheel vibrato**: MIDI Controls Mod Wheel (output 1) -> the LFO's Depth in the vibrato pattern, so the player adds vibrato with the wheel. Pitch bend needs nothing: Voice Input's Pitch already follows the wheel (Bend Range, input 0, in semitones).

**Tempo sync**: Tempo (Division 1/8, for example) Rate (output 0) -> LFO Rate, or Time (output 1) -> Delay Time. It follows the DAW's tempo.

**Shared effects**: Voice Mix -> Utility Gain -> Chorus -> Reverb -> Limiter -> Master Output, connecting Left and Right at each stereo node.

## A complete example

The default MiniSynth patch: a saw through a filter and an envelope, with six variables. Every `.msy` you write should look like this.

```text
minisynth 1
view 0.699999988 0 0
variable 1 name="Waveform" type=choice widget=dropdown value=1 default=1 min=0 max=3 group="Oscillator" choices="Sine|Saw|Square|Triangle" values="0|1|2|3" automatable=1 slot=0
variable 2 name="Cutoff" type=number widget=knob value=2000 default=2000 min=20 max=20000 log=1 unit="Hz" group="Filter" automatable=1 slot=1
variable 3 name="Resonance" type=number widget=knob value=0.200000003 default=0.200000003 min=0 max=1 group="Filter" automatable=1 slot=2
variable 4 name="Attack" type=number widget=knob value=0.00999999978 default=0.00999999978 min=0.000500000024 max=10 log=1 unit="s" group="Envelope" automatable=1 slot=3
variable 5 name="Release" type=number widget=knob value=0.300000012 default=0.300000012 min=0.000500000024 max=20 log=1 unit="s" group="Envelope" automatable=1 slot=4
variable 6 name="Volume" type=number widget=slider value=0.25 default=0.25 min=0 max=1 group="Output" automatable=1 slot=5
node 1 56494E50 20 160  # Voice Input
value 1 0 2  # Bend Range
node 7 4D554C20 260 160  # Multiply
value 7 0 1  # A
value 7 1 1  # B
node 11 4F534320 480 40  # Oscillator
value 11 0 440  # Frequency
value 11 1 1  # Waveform
value 11 2 0.5  # Pulse Width
node 16 41445352 700 300  # ADSR
value 16 0 0  # Gate
value 16 1 0.00999999978  # Attack
value 16 2 0.25  # Decay
value 16 3 0.699999988  # Sustain
value 16 4 0.300000012  # Release
value 16 5 0  # Mode
value 16 6 0  # Retrigger
value 16 7 0  # Attack Curve
value 16 8 0  # Decay/Release Shape
node 27 53564620 700 40  # Filter
value 27 0 0  # In
value 27 1 2000  # Cutoff
value 27 2 0.200000003  # Resonance
node 34 4D554C20 920 160  # Multiply
value 34 0 1  # A
value 34 1 1  # B
node 38 564F5554 1120 160  # Voice Output
value 38 0 0  # Left
value 38 1 0  # Right
node 48 4D494449 20 330  # MIDI Controls
value 48 0 74  # CC
value 48 1 0.00999999978  # Smooth
node 57 4C464F20 260 430  # LFO
value 57 0 5.5  # Rate
value 57 1 1  # Depth
value 57 2 0  # Phase
value 57 3 0  # Waveform
value 57 4 0  # Reset
value 57 5 0  # Polarity
value 57 6 0  # Seed
node 67 53434F46 260 290  # Scale Offset
value 67 0 0  # In
value 67 1 0.0120000001  # Scale
value 67 2 1  # Offset
node 75 564D4958 700 660  # Voice Mix
node 78 4D554C20 920 660  # Multiply
value 78 0 1  # A
value 78 1 1  # B
node 82 4D4F5554 1120 660  # Master Output
value 82 0 0  # Left
value 82 1 0  # Right
node 87 56415247 260 40  # Variable
bind 87 1
node 90 56415247 480 180  # Variable
bind 90 2
node 93 56415247 480 250  # Variable
bind 93 3
node 96 56415247 480 330  # Variable
bind 96 4
node 99 56415247 480 400  # Variable
bind 99 5
node 102 56415247 700 740  # Variable
bind 102 6
link 1 0 7 0
link 7 0 11 0
link 1 1 16 0
link 11 0 27 0
link 27 0 34 0
link 16 0 34 1
link 34 0 38 0
link 48 1 57 1
link 57 0 67 0
link 67 0 7 1
link 75 0 78 0
link 78 0 82 0
link 87 0 11 1
link 90 0 27 1
link 93 0 27 2
link 96 0 16 1
link 99 0 16 4
link 102 0 78 1
```

## Whole songs (.mss, standalone app only)

When someone using the **standalone app** asks for more than a sound (a beat, a riff, a loop, a short piece), write a **song**: one `.mss` file with the synths and a track that plays them. In a DAW, the plugin opens synths only, so write a `.msy` there.

```text
minisong 1
synth id="lead" name="Lead"
synth id="pad" name="Pad"
track id="riff" name="Riff"
view synth="lead" track="riff" tempo=128
info name="Night Riff" author="AI" description="A 2-bar riff"

@part synth "lead"
minisynth 1
...a complete .msy, exactly as above...
@end

@part synth "pad"
minisynth 1
...
@end

@part track "riff"
minitrack 3
synth part="lead"
track bars=2 time=4/4 loop=1 quantize=16 tempo=128 key="C minor" name="Riff"
layer number=1 name="Lead"
layer number=2 name="Pad" part="pad"
note beat=0 length=0.5 key=60 velocity=0.8
note beat=0.5 length=0.5 key=63 velocity=0.7
note beat=0 length=8 key=48 velocity=0.6 layer=2
param beat=0 lane="Cutoff" value=0.2
param beat=4 lane="Cutoff" value=0.8
@end
```

- First the entries: a `synth` or `track` line per part, with an `id` (lowercase letters, digits and `-`, unique) and a `name` (shown, in quotes). Then `view`: the synth that's open, the track that plays and its `tempo` (BPM, 20 to 300; opening the song sets the transport to it, 120 when left out).
- `info` (optional): the song's title and credits, which exported audio is tagged with: `name`, `description`, `author`, `copyright`, `license`, `link`, `album`, `number` (1 to 999), `genre`, `year`. Leave out what you don't know.
- Then each part's text between `@part <kind> "<id>"` and `@end`, exactly as its own file would be. No line inside a part may start with `@`.
- **The track plays on its synth**: the part its `synth part="<id>"` line names (the one that's open, `view synth=`, when it names none). A layer can play another synth part: `layer number=<1-9> part="<id>"` in the track's text (with `name=` too, if you like). So one track can play a bass line on one synth and chords on another, each on its own layer.
- The user opens it with **File > Open...**, or copies your reply and uses **File > Open from Clipboard** (a code block around it is fine). It opens as a new project.
- Always write a song as text, as above. MiniSynth saves songs compressed by default (the same text, packed, so the file is smaller) and opens both kinds, so a song you write as text opens as it is. You can't read or edit a compressed song; ask the user to export it again with **File > Settings... > Files > Readable text**, or to open it and copy the parts you need.

### The track part (minitrack 3)

```text
minitrack 3                                       first line, always (minitrack 1 also opens, without the bracketed 3 lines)
synth part="<id>"                                 the synth part the track plays on (3)
track bars=<n> time=<beats>/<unit> loop=<0|1> quantize=<0|4|8|16|32> [muted=<layers>] [solo=<layers>]
      [tempo=<BPM>] [swing=<0-0.75>] [key="<note> <scale>"] [name="..."] [description="..."]   (3)
layer number=<1-9> [name="..."] [part="<id>"]     a layer's name, and the synth part it plays on (3; the track's when left out)
note beat=<start> length=<length> key=<0-127> velocity=<0-1> [layer=<1-9>]
bend beat=<b> value=<-1 to 1>                     pitch bend
cc beat=<b> number=<0-127> value=<0-1>            a controller: 1 mod wheel, 64 sustain (>= 0.5 held), 4 the hi-hat pedal
pressure beat=<b> value=<0-1>                     channel pressure
param beat=<b> lane="<control name>" value=<0-1>  a knob move: the synth's variable with that name, across its range
```

- **Beats** are quarter notes from the start, 0-based: in 4/4, bar 2 starts at beat 4. `length` is in quarter notes too (0.25 a 16th).
- `bars` is the loop's length; with `loop=1` the track plays round and round. Keep every note inside it (`beat` below bars x beats per bar).
- `quantize` snaps note starts when the track plays (16: 16ths); write notes on the grid anyway.
- `layer` (1 to 9, 1 when left out) groups parts, such as the bass line on 1 and chords on 2, so the user can mute, solo or re-record each one.
- `param` lanes move a control by its **variable name**, 0 to 1 across its range (0.5 is the middle of a log knob's travel, not of its Hz). Only use names of variables in the synth that plays the track.
- In a song, leave out `recent` lines and the `path=` and `synth=` fields (they're for track files on their own): name synths by part id, `synth part="<id>"` for the track's and `layer number=<n> part="<id>"` for a layer's own.
- A drum track needs a drum synth: one whose notes play different drums, on the General MIDI notes (36 kick, 38 snare, 42 closed hi-hat, 46 open hi-hat, 49 crash).

## Every node

Each node lists its **type** (the hex value for `node` lines), then its inputs and outputs **by index**. *Signal* inputs are silent when unconnected and take no `value`. Ranges are the input's control range; choices are listed as `position=label`.

### Inputs and outputs

The boundary nodes that connect a patch to the notes you play and to the speakers. See [Voices and the global section](concepts/sections.md).

#### Voice Input (type 56494E50)

The start of the per-voice section: what the note being played is.

Inputs:

- 0 **Bend Range** (Control, 0 to 24, default 2): How far the pitch bend wheel bends Pitch, in semitones up and down (2 is the MIDI standard; 12 bends an octave). Set it here or wire a Variable to it; it can't be modulated per voice.

Outputs:

- 0 **Pitch** (Pitch): The note's frequency in Hz (A4 = 440 Hz, equal temperament), bent by the pitch bend wheel. Connect to oscillator frequencies.
- 1 **Gate** (Gate): 1 while the key is held, 0 after release. Connect to envelope gates; also useful for an LFO's Reset or a Sample Player's Trigger, so they restart with each note.
- 2 **Velocity** (Control): How hard the key was hit, 0 to 1. Multiply it into levels or envelope amounts for touch sensitivity.
- 3 **Note** (Control): The MIDI note number (60 = middle C). Useful for key tracking with Scale Offset or Note To Freq.

Every node that a Voice Output depends on runs once per playing voice, so each note has its own oscillators, envelopes and filters. Only one Voice Input is needed; connect its outputs to as many nodes as you like.

Pitch bend glides smoothly, so moving the wheel never steps. Note keeps the note number as played (unbent). With several Voice Inputs, the first one's Bend Range counts.

#### Voice Output (type 564F5554)

The end of the per-voice section: each voice's sound, summed with all other voices into Voice Mix.

Inputs:

- 0 **Left** (Audio, signal): The voice's left channel. Unconnected is silence.
- 1 **Right** (Audio, signal): The voice's right channel. Unconnected mirrors Left, so a mono patch only needs Left.

A patch needs a Voice Output, a Master Output, or both. Only one of each is allowed.

#### Voice Mix (type 564D4958)

The start of the global section: the sum of all voices.

Outputs:

- 0 **Left** (Audio): All voices' left channels, summed.
- 1 **Right** (Audio): All voices' right channels, summed.

Nodes after Voice Mix run once per audio block, not once per voice. This is where shared effects belong (reverb, delay, bus compression, limiting), so they cost the same whether one note or sixteen are playing. Several voices add up, so start the global chain with a gain reduction (for example a Utility Gain at -6 to -12 dB) and end it with a Limiter.

#### Master Output (type 4D4F5554)

The instrument's final output.

Inputs:

- 0 **Left** (Audio, signal): Left channel sent to the host or sound card.
- 1 **Right** (Audio, signal): Right channel. Unconnected mirrors Left.

If a patch has no Master Output, Voice Mix goes straight to the output. Per-voice signals can't connect here directly; they must pass through Voice Output and Voice Mix.

#### Variable (type 56415247)

Outputs the value of one of the synth's variables: its controls in the Controls drawer and in the DAW.

Outputs:

- 0 **Value** (Control): The variable's current value, a constant that changes when you turn its control or the DAW automates it.

Create one by dragging a variable from the Variables panel onto the graph, from the canvas menu's *Variables* submenu, or with *Var* next to an input in the Inspector (which promotes that input to a variable and wires it up). One variable can feed any number of Variable nodes, in the voice section, the global section or both. The node title shows the variable's name; select the node to pick a different variable or edit the variable's settings. Variable nodes cost nothing to run.

#### MIDI Controls (type 4D494449)

What the MIDI controller's wheels, pedal and knobs are doing: pitch bend, mod wheel, aftertouch, expression, sustain and any controller number.

Inputs:

- 0 **CC** (Control, 0 to 127 whole, default 74): The controller number the CC output follows (0 to 127). 74 is often a "brightness" or cutoff knob; check your controller's manual for what its knobs send.
- 1 **Smooth** (Control, 0 to 1, default 0.01): Seconds to glide to a new value. MIDI controllers move in 128 steps, which can be heard on a filter cutoff or volume; a little smoothing hides them. 0 follows exactly.

Outputs:

- 0 **Pitch Bend** (Control): The pitch bend wheel, -1 (down) to 1 (up), 0 in the middle. Voice Input's Pitch is already bent; use this to bend something else, such as a filter.
- 1 **Mod Wheel** (Control): The mod wheel (CC 1), 0 to 1. Classic use: the amount of vibrato (LFO depth) or a filter's cutoff.
- 2 **Pressure** (Control): Channel pressure (aftertouch): how hard held keys are pressed down, 0 to 1. Not every keyboard sends it.
- 3 **Expression** (Control): The expression pedal (CC 11), 0 to 1. 1 until a controller sends it, so a patch that multiplies its volume by it isn't silent.
- 4 **Sustain** (Gate): 1 while the sustain pedal (CC 64) is down. The pedal already holds notes; this is for anything else.
- 5 **CC** (Control): The controller chosen by CC, 0 to 1.

Works in both sections: per voice and after Voice Mix. Every MIDI channel counts. In the standalone app, the bottom panel's piano has an on-screen pitch bend and mod wheel, and MIDI controllers connected to the computer play the synth. In a DAW, the plugin receives what the track sends.

The sustain pedal holds notes without this node: released keys keep sounding until the pedal goes up.

### Generators

Sound sources: oscillators, noise, FM, additive, sample playback and granular.

#### Oscillator (type 4F534320)

The classic band-limited oscillator: sine, saw, square (pulse) and triangle.

Inputs:

- 0 **Frequency** (Pitch, 0.01 to 20000 log, default 440): Pitch in Hz. Usually connected to Voice Input / Pitch, or to a Multiply for detuning and octave shifts.
- 1 **Waveform** (Control, choice: 0=Sine, 1=Saw, 2=Square, 3=Triangle; default 1): The wave shape. Can be modulated; the shape is chosen per sample.
- 2 **Pulse Width** (Control, 0.01 to 0.99, default 0.5): Duty cycle of the square wave (0.5 = square, smaller = thinner pulse). Modulate it with an LFO for pulse-width modulation. Only affects Square.

Outputs:

- 0 **Out** (Audio): The waveform, -1 to 1.

Saw and square are band-limited with PolyBLEP, so they stay clean at high pitches. A pulse width away from 0.5 gives the wave a DC offset (its average isn't zero), which a DC Blocker removes, as analog gear does.

#### Noise (type 4E4F4953)

White noise.

Outputs:

- 0 **Out** (Audio): Uniform white noise, -1 to 1.

Each voice gets its own uncorrelated noise stream. Filter it for wind, breath and percussion; mix a little into a pad or lead for air.

#### Wavetable Oscillator (type 57544F53)

Wavetable oscillator with smooth frame morphing, phase modulation and alias-free rendering.

Inputs:

- 0 **Frequency** (Pitch, 0.01 to 20000 log, default 440): Pitch in Hz.
- 1 **Position** (Control, 0 to 1, default 0): Where in the table to read, 0 (first frame) to 1 (last frame). The two nearest frames are crossfaded, so sweeping it morphs the timbre.
- 2 **Phase Mod** (Audio, signal): Added to the read phase, in cycles. Feed another oscillator here for FM/PM sounds (Serum's "FM from B"); a sine at 0.1-0.5 amplitude gives a growl.
- 3 **Amplitude** (Control, 0 to 2, default 1): Output level.
- 4 **Table** (Control, choice: 0=Basic Shapes, 1=Pulse Width, 2=Harmonic Sweep, 3=Vocal, 4=Sync; default 0): Built-in table to use when no WAV is loaded. Basic Shapes morphs sine → triangle → saw → square; Pulse Width narrows a pulse; Harmonic Sweep adds harmonics; Vocal has vowel-like spectra; Sync imitates hard sync.

Outputs:

- 0 **Out** (Audio): The oscillator.

**Loading your own tables**: select the node and click *Load WAV...* in the Inspector. Serum-style wavetables are recognised (their frame size is read from the file); otherwise each 2048 samples are one frame. The table is stored inside the project and the exported synth.

**Sound quality**: each frame is band-limited per octave when the table loads, rendering runs at twice the sample rate and returns through a steep half-band filter. Aliasing measures about -73 dB on a 3.5 kHz saw. This adds 63 samples of latency.

#### Unison Oscillator (type 554E4953)

Up to 16 detuned oscillators spread across the stereo field: supersaws and thick leads.

Inputs:

- 0 **Frequency** (Pitch, 0.01 to 20000 log, default 440): Pitch in Hz.
- 1 **Voices** (Control, 1 to 16 whole, default 7): Number of stacked oscillators.
- 2 **Detune** (Control, 0 to 100, default 20): Spread in cents; the outermost voices sit at plus and minus this value.
- 3 **Stereo Spread** (Control, 0 to 1, default 0.8): How far the voices are panned apart (0 = mono).
- 4 **Phase Random** (Control, 0 to 1, default 1): How much each voice's start phase is randomised per note. 1 sounds most natural; 0 makes every note start identically (punchier basses).
- 5 **Waveform** (Control, choice: 0=Saw, 1=Square, 2=Triangle, 3=Sine; default 0): Shape of every voice. Saw for supersaws.

Outputs:

- 0 **Left** (Audio): Left channel.
- 1 **Right** (Audio): Right channel.

The output is normalised by 1/√voices so changing Voices keeps a similar loudness. Voices fade in and out over 10 ms when the count changes, and pans are smoothed, so it can be automated without clicks. Feed Left and Right into separate filters and VCAs to keep the stereo image.

#### Sub Oscillator (type 5355424F)

A clean oscillator one or more octaves below the input frequency, for sub bass.

Inputs:

- 0 **Frequency** (Pitch, 0.01 to 20000 log, default 110): The reference pitch, usually Voice Input / Pitch.
- 1 **Octave** (Control, -4 to 1 whole, default -1): Octaves to shift, from 4 down to 1 up.
- 2 **Waveform** (Control, choice: 0=Sine, 1=Triangle, 2=Square; default 0): Sine for pure sub, triangle or square for more presence.
- 3 **Amplitude** (Control, 0 to 2, default 1): Output level.

Outputs:

- 0 **Out** (Audio): The sub.

Keep the sub clean: mix it in *after* any distortion on the main sound, and high-pass the main sound so the two don't fight.

#### FM Operator (type 464D4F50)

One FM operator: chain several to build DX-style FM synths.

Inputs:

- 0 **Frequency** (Pitch, 0.01 to 20000 log, default 440): Base pitch in Hz, multiplied by Ratio.
- 1 **Modulation Input** (Audio, signal): The modulating signal, usually another operator's Out.
- 2 **Modulation Index** (Control, 0 to 32, default 1): How strongly Modulation Input bends the phase (in radians per unit of input). Higher is brighter and harsher.
- 3 **Feedback** (Control, 0 to 1, default 0): Feeds the operator's own output back into its phase. Turns a sine into a saw-like wave.
- 4 **Waveform** (Control, choice: 0=Sine, 1=Half Sine, 2=Abs Sine, 3=Quarter Sine, 4=Triangle; default 0): Sine plus the classic OPL variants (half, absolute and quarter sine) and triangle.
- 5 **Ratio** (Control, 0.0625 to 32 log, default 1): Frequency multiplier. Integer ratios give harmonic tones; non-integers give bells and metal.
- 6 **Level** (Control, 0 to 2, default 1): Output level. Modulate it with an envelope to shape a modulator's brightness over time.
- 7 **Mode** (Control, choice: 0=Phase, 1=Linear; default 0): Phase is DX-style phase modulation (stable pitch). Linear is true through-zero FM, where the modulator changes the instantaneous frequency.

Outputs:

- 0 **Out** (Audio): The operator's output.

**Building an FM patch**: a modulator operator's Out goes into a carrier operator's Modulation Input, and only the carrier is heard. The modulator's Level (driven by an envelope multiplied by velocity) controls brightness, as in an electric piano. Operators are phase continuous, so changing pitch or ratio never clicks. Like hardware FM there is no oversampling, so very high indices alias.

#### FM Oscillator (type 464D4F53)

A complete two-operator FM voice in one node.

Inputs:

- 0 **Carrier Frequency** (Pitch, 0.01 to 20000 log, default 440): Pitch you hear, in Hz.
- 1 **Modulator Frequency** (Pitch, 0.01 to 20000 log, default 440): Frequency of the modulating sine, in Hz. Set it as a ratio of the carrier (for example via Multiply) for harmonic tones.
- 2 **Modulation Index** (Control, 0 to 32, default 2): Brightness. The sidebands follow the Bessel functions, so 0 is a pure sine and 2-5 is rich.

Outputs:

- 0 **Out** (Audio): sin(carrier phase + Index x sin(modulator phase)).

For more operators, feedback or envelopes per operator, use FM Operator nodes instead.

#### Additive Oscillator (type 4144444F)

Up to 64 sine partials shaped by spectral controls or by a loaded curve.

Inputs:

- 0 **Frequency** (Pitch, 0.01 to 20000 log, default 220): Fundamental pitch in Hz.
- 1 **Harmonics** (Control, 1 to 64 whole, default 32): How many partials to use.
- 2 **Tilt** (Control, -24 to 12, default -6): Spectral slope in dB per octave: -6 gives a saw spectrum, 0 is flat (very bright), -12 is mellow.
- 3 **Even** (Control, 0 to 1, default 1): Level of the even partials. 0 leaves odd partials only (square/clarinet-like).
- 4 **Stretch** (Control, -0.5 to 0.5, default 0): Moves partial n to n^(1 + Stretch) x Frequency. Small positive values give piano-like stretching; larger ones get metallic and bell-like.
- 5 **Phase Spread** (Control, 0 to 1, default 0): Blends partial phases from all zero to fixed random phases. The spectrum is the same but the waveform is less peaky.
- 6 **Amplitude** (Control, 0 to 2, default 1): Output level.

Outputs:

- 0 **Out** (Audio): The summed partials, never above Amplitude.

**Custom spectra**: load a curve (a WAV) with *Load WAV...*. Its samples become the amplitudes of partials 1, 2, 3 and so on, replacing Tilt and Even. The rock organ sample stores its drawbar registration this way.

Partials fade out between 0.40 and 0.45 x the sample rate, so nothing aliases and sweeps don't click. Each partial has its own phase, so pitch and stretch changes stay smooth.

#### Sample Player (type 534D504C)

Plays a loaded WAV sample with pitch, speed, looping, reverse and retriggering.

Inputs:

- 0 **Position** (Control, 0 to 1, default 0): Where playback starts, 0 (beginning) to 1 (end).
- 1 **Playback Speed** (Control, -4 to 4, default 1): Speed multiplier; negative plays in reverse.
- 2 **Pitch** (Control, -48 to 48, default 0): Transposition in semitones (on top of Playback Speed).
- 3 **Loop** (Control, choice: 0=Off, 1=Forward, 2=Ping-Pong; default 0): Off stops at the end; Forward jumps from Loop End back to Loop Start; Ping-Pong bounces between them.
- 4 **Trigger** (Trigger, signal): A rising edge restarts playback from Position.
- 5 **Loop Start** (Control, 0 to 1, default 0): Start of the loop region, 0 to 1 of the sample.
- 6 **Loop End** (Control, 0 to 1, default 1): End of the loop region, 0 to 1 of the sample.

Outputs:

- 0 **Left** (Audio): Left channel (a mono sample feeds both outputs).
- 1 **Right** (Audio): Right channel.

Load the sample with *Load WAV...* in the Inspector; it is stored in the project. Playback starts when the voice starts (in the global section, when the program loads) and on every Trigger. Retriggers crossfade from the old position over 3 ms, so they never click. Reverse playback from Position 0 starts at the end.

For a pitched instrument, set Pitch from the note: *Voice Input / Note → Scale Offset (Scale 1, Offset -60) → Pitch* plays the sample at its recorded pitch on middle C.

#### Plucked String (type 504C554B)

A physically modelled plucked string (Karplus-Strong): guitars, lutes, harps, pizzicato.

Inputs:

- 0 **Frequency** (Pitch, 20 to 5000 log, default 220): Pitch in Hz, usually Voice Input / Pitch.
- 1 **Gate** (Gate, signal): A rising edge plucks the string again; when it falls, the string rings out over Release. Connect Voice Input / Gate.
- 2 **Decay** (Control, 0.05 to 30 log, default 3): Seconds for the open string to fall by 60 dB. Long for harps and guitars, short for pizzicato.
- 3 **Release** (Control, 0 to 5, default 0): Seconds to die away after the gate falls, like a hand muting the string. 0 lets it ring on with Decay.
- 4 **Brightness** (Control, 0 to 1, default 0.7): Pick hardness and how slowly high harmonics fade. Low is a soft, thumb-like pluck; high is a bright plectrum.
- 5 **Pick Position** (Control, 0.02 to 0.98, default 0.15): Where along the string it's plucked, 0 to 1. Near 0.1 is bright and twangy (near the bridge); 0.5 (the middle) is hollow, with no even harmonics.
- 6 **Level** (Control, 0 to 2, default 1): Output level.

Outputs:

- 0 **Out** (Audio): The string's vibration.

A burst of noise one period long excites a delay loop of exactly one period, as when a plectrum releases a string. Each pass through the loop loses a little energy and a little more of the high harmonics, so the tone starts bright and mellows, like a real string. The loop's fractional delay and filter delay are compensated, so the string is in tune at every pitch and sample rate. It plucks when the voice starts and on every rising Gate edge.

The string has no body. Shape it with EQ peaks (a guitar body resonates around 100-250 Hz, a lute or violin higher), and drive it into distortion for electric guitars. See the guitar, lute and harp samples.

#### Granular Oscillator (type 4752414E)

A grain cloud from a loaded sample: textures, pads and time-stretched sound.

Inputs:

- 0 **Position** (Control, 0 to 1, default 0.5): Where in the sample grains are read, 0 to 1. Move it slowly to scan through the sound.
- 1 **Grain Size** (Control, 5 to 1000 log, default 80): Length of each grain in milliseconds.
- 2 **Grain Density** (Control, 1 to 500 log, default 30): Grains started per second.
- 3 **Pitch** (Control, -48 to 48, default 0): Transposition of every grain in semitones.
- 4 **Randomness** (Control, 0 to 1, default 0.2): Jitter for grain timing, position and pitch. 0 is regular and tonal; 1 is a scattered cloud.
- 5 **Spread** (Control, 0 to 1, default 0.5): Random stereo placement per grain.
- 6 **Seed** (Control, 0 to 65535 whole, default 0): 0 makes a different cloud on every note; any other value repeats exactly.
- 7 **Amplitude** (Control, 0 to 2, default 1): Output level.

Outputs:

- 0 **Left** (Audio): Left channel.
- 1 **Right** (Audio): Right channel.

Up to 64 grains overlap, each with its own read position, pitch and pan under a smooth (Hann) window. The output is scaled so that changing density keeps a similar loudness. Load the source sound with *Load WAV...*.

### Modulators

Signals that move other parameters over time: envelopes, LFOs, random sources and followers.

#### ADSR (type 41445352)

Attack-decay-sustain-release envelope generator driven by a gate signal.

Inputs:

- 0 **Gate** (Gate, 0 to 1, default 0): The envelope starts when this rises above 0.5 and releases when it falls. Connect Voice Input / Gate (or any gate or LFO).
- 1 **Attack** (Control, 0.0005 to 10 log, default 0.01): Time in seconds to rise from 0 to full scale.
- 2 **Decay** (Control, 0.0005 to 10 log, default 0.25): Time in seconds to fall from full scale to the sustain level.
- 3 **Sustain** (Control, 0 to 1, default 0.7): Level held while the gate stays on, 0 to 1.
- 4 **Release** (Control, 0.0005 to 20 log, default 0.3): Time in seconds to fall to 0 after the gate turns off.
- 5 **Mode** (Control, choice: 0=Gated, 1=One Shot; default 0): Gated holds the sustain level while the gate is on. One Shot runs attack, decay and release on every trigger and ignores gate-off (drums, plucks).
- 6 **Retrigger** (Control, choice: 0=From Current, 1=Reset, 2=Legato; default 0): What a new gate does while the envelope is still active. From Current restarts the attack from the current level; Reset ramps to 0 in 1.5 ms first (no click); Legato carries on without restarting.
- 7 **Attack Curve** (Control, -1 to 1, default 0): Shape of the attack. 0 is linear, positive is exponential (fast start), negative is logarithmic (slow start).
- 8 **Decay/Release Shape** (Control, 0 to 1, default 0): 0 gives exponential decay and release (natural), 1 gives linear.

Outputs:

- 0 **Env** (Control): The envelope, 0 to 1.

Decay and release are exponential by default, reaching about 99.3% of the way to their target in the set time. Times are smoothed over 20 ms, so automating them never makes the slope jump. The envelope reacts to its Gate signal rather than to notes, so any gate source works: an LFO square, a Comparator, a Gate detector.

Typical uses: multiply an audio signal by Env for a VCA; feed Env through Scale Offset into a filter cutoff for a filter envelope.

#### LFO (type 4C464F20)

Low-frequency oscillator for modulation, with seven shapes, reset and a cycle trigger.

Inputs:

- 0 **Rate** (Control, 0.01 to 2000 log, default 2): Cycles per second. Goes up to audio rate. For tempo sync, connect a Tempo node's Rate.
- 1 **Depth** (Control, 0 to 1, default 1): Output amount.
- 2 **Phase** (Control, 0 to 1, default 0): Phase offset, 0 to 1 of a cycle. Also where a reset starts.
- 3 **Waveform** (Control, choice: 0=Sine, 1=Triangle, 2=Saw, 3=Reverse Saw, 4=Square, 5=Sample & Hold, 6=Random Smooth; default 0): Sine, Triangle, Saw (rising), Reverse Saw (falling), Square, Sample & Hold (a new random step each cycle) or Random Smooth (glides between random values).
- 4 **Reset** (Trigger, signal): A rising edge restarts the cycle at Phase. Connect Voice Input / Gate to start every note at the same point (wobbles, growls).
- 5 **Polarity** (Control, choice: 0=Bipolar, 1=Unipolar; default 0): Bipolar swings -Depth to +Depth; Unipolar swings 0 to Depth (best for driving 0-to-1 parameters).
- 6 **Seed** (Control, 0 to 65535 whole, default 0): For the random shapes: 0 gives a different sequence each note, other values repeat exactly (and restart on Reset).

Outputs:

- 0 **Out** (Control): The modulation signal.
- 1 **Cycle** (Trigger): A one-sample trigger at the start of every cycle.

In a voice section each note has its own LFO that starts with the note; put the LFO after Voice Mix if all voices should share one. The shapes are not band-limited: it's a modulator, not a sound source.

#### Sample & Hold (type 534E4820)

Grabs the input's value on each trigger and holds it until the next.

Inputs:

- 0 **In** (Control, -1 to 1, default 0): The value to sample, often Noise or a fast LFO.
- 1 **Trigger** (Trigger, signal): A rising edge samples In.

Outputs:

- 0 **Out** (Control): The held value.

The first sample of a note is taken too, so Out starts at In instead of 0. Classic use: *Noise → Sample & Hold*, triggered by an LFO's Cycle, into a filter cutoff for random stepped filter movement.

#### Random Generator (type 524E4447)

Random values at a set rate within a range, stepped or smoothly gliding.

Inputs:

- 0 **Rate** (Control, 0.01 to 1000 log, default 4): New values per second.
- 1 **Minimum** (Control, -20000 to 20000, default 0): Lowest value produced.
- 2 **Maximum** (Control, -20000 to 20000, default 1): Highest value produced.
- 3 **Seed** (Control, 0 to 65535 whole, default 0): 0 gives a different sequence each note; other values repeat exactly.
- 4 **Smooth** (Control, 0 to 1, default 0): Fraction of each period spent gliding to the new value. 0 is stepped, 1 glides all the time.

Outputs:

- 0 **Out** (Control): The random value.
- 1 **Trigger** (Trigger): Fires each time a new value is chosen.

Good for organic movement: slow random drift on a pad's filter, random panning, or random pitch for analog-style instability (small ranges into a Multiply on the pitch).

#### Slew Limiter (type 534C4557)

Limits how fast a signal can change: glide, smoothing, and shaped envelopes.

Inputs:

- 0 **In** (Control, -1 to 1, default 0): The signal to slow down.
- 1 **Rise** (Control, 0 to 10, default 0.1): Time in seconds for upward movement (0 = instant).
- 2 **Fall** (Control, 0 to 10, default 0.1): Time in seconds for downward movement (0 = instant).
- 3 **Mode** (Control, choice: 0=Linear, 1=Exponential; default 0): Linear moves at most 1 unit per Rise/Fall seconds. Exponential is a one-pole lag with that time constant, independent of the signal's scale (best for pitch in Hz).

Outputs:

- 0 **Out** (Control): The slowed signal.

Separate rise and fall make it useful on gates too: a gate through a Slew Limiter is a quick attack/release envelope. Each voice starts from its input's first value, so it can't glide from the previous note's pitch: portamento isn't possible yet.

#### Envelope Follower (type 454E5646)

Turns an audio signal's loudness into a control signal.

Inputs:

- 0 **In** (Audio, signal): The audio to measure.
- 1 **Attack** (Control, 0.0001 to 1 log, default 0.005): How quickly the level rises when the input gets louder.
- 2 **Release** (Control, 0.001 to 5 log, default 0.1): How quickly the level falls when the input gets quieter.
- 3 **Mode** (Control, choice: 0=Peak, 1=RMS; default 0): Peak follows the waveform's peaks (a sine reads its amplitude); RMS follows average power (a sine reads amplitude / √2).

Outputs:

- 0 **Out** (Control): The level, 0 and up.

Use it for auto-wah (level into a filter cutoff), ducking (inverted level into a gain), or to make one sound's dynamics drive another.

#### Tempo (type 544D504F)

The tempo as a rate or a time at a note length, for tempo-synced LFOs and delays.

Inputs:

- 0 **Division** (Control, choice: 0=4 bars, 1=2 bars, 2=1 bar, 3=1/2, 4=1/2 dotted, 5=1/2 triplet, 6=1/4, 7=1/4 dotted, 8=1/4 triplet, 9=1/8, 10=1/8 dotted, 11=1/8 triplet, 12=1/16, 13=1/16 dotted, 14=1/16 triplet, 15=1/32; default 6): The note length: from 4 bars to 1/32, with dotted (1.5 times as long) and triplet (2/3 as long) lengths. Bars are 4 beats.

Outputs:

- 0 **Rate** (Control): One cycle per Division, in Hz. Connect to an LFO's Rate (1/4 at 140 BPM is 2.333 Hz).
- 1 **Time** (Control): The Division's length in seconds. Connect to a Delay's Time (1/8 dotted at 120 BPM is 0.375 s).
- 2 **BPM** (Control): The tempo in beats per minute.
- 3 **Beat Phase** (Control): A ramp from 0 to 1 over each Division, in step with the song's position: 0 on each beat (or bar) of the timeline. It stays still while the DAW is stopped.
- 4 **Playing** (Gate): 1 while the DAW is playing. In the app it's always 1.
- 5 **Track Playing** (Gate): 1 while the song plays: in the app, while the track plays (not while stopped or counting in); in a DAW, while it plays (as Playing). Use it for sounds that belong to the song rather than to the notes, such as wind or rain: multiply them by it, through a [Slew Limiter](nodes/modulators.md#slew-limiter) to fade them in and out. Added in 1.4.

In a DAW, the tempo and position come from the project, so the plugin follows tempo changes. In the standalone app, set the tempo in the transport bar, along the bottom of the window. While the song plays, Beat Phase follows its position from bar 1; while it's stopped, Beat Phase keeps counting (from bar 1 again after Stop), so tempo-synced sounds keep moving while you play.

An LFO driven by Rate follows the tempo but starts with each note (or freely, without a Reset). To lock an LFO to the song's beat instead, connect Beat Phase to the LFO's Phase and a Constant of 0 to its Rate, so the LFO doesn't move by itself (the Rate knob stops at 0.01 Hz, which would slowly drift off the beat). The `trance_gate_pad` sample gates a pad this way.

### Filters

Tone shaping: lowpass, highpass, resonant, vowel, comb and EQ.

#### Filter (type 53564620)

State-variable filter with simultaneous lowpass, bandpass and highpass outputs.

Inputs:

- 0 **In** (Audio, -1 to 1, default 0): The signal to filter.
- 1 **Cutoff** (Pitch, 20 to 20000 log, default 2000): Cutoff frequency in Hz. Can be modulated at audio rate.
- 2 **Resonance** (Control, 0 to 1, default 0.2): Emphasis at the cutoff, 0 to 1.

Outputs:

- 0 **Low** (Audio): Lowpass output (12 dB/octave).
- 1 **Band** (Audio): Bandpass output.
- 2 **High** (Audio): Highpass output (12 dB/octave).

A zero-delay-feedback (TPT) state-variable filter, stable under fast modulation. For more modes and drive use the Multimode Filter; for a classic analog sound, the Ladder Filter.

Note that In is not a signal-only input: when unconnected it becomes a parameter (a constant), which is rarely useful.

#### Ladder Filter (type 4C414452)

A Moog-style 4-pole transistor ladder filter with drive and self-oscillation.

Inputs:

- 0 **In** (Audio, signal): The signal to filter.
- 1 **Cutoff** (Pitch, 20 to 20000 log, default 1000): Cutoff frequency in Hz. Can be modulated at audio rate.
- 2 **Resonance** (Control, 0 to 1, default 0.3): Feedback around the ladder. It self-oscillates (rings as a sine at the cutoff) above about 0.95.
- 3 **Drive** (Control, -24 to 36, default 0): Gain in dB into the soft-clipping input stage. 0 dB is nearly clean; more drive saturates.
- 4 **Filter Mode** (Control, choice: 0=LP 24, 1=LP 12, 2=BP, 3=HP 12, 4=HP 24; default 0): LP 24 (classic Moog), LP 12, BP, HP 12 or HP 24, all mixed from the four stages.

Outputs:

- 0 **Out** (Audio): The filtered signal.

Each of the four stages saturates like the transistors of the analog circuit, and the whole loop is solved without the usual one-sample delay, so resonance stays in tune up to high cutoffs. As in the original, turning up resonance thins the bass in the lowpass modes, and self-oscillation is fairly quiet (about 0.1). It isn't oversampled, so extreme drive near the top of the range can alias slightly.

This is the filter for acid basslines (high resonance, snappy envelope), warm pads and leads.

#### Comb Filter (type 434F4D42)

A tuned feedback comb: metallic resonances, flanging and physical-modelling tones.

Inputs:

- 0 **In** (Audio, signal): The signal to filter.
- 1 **Delay Time** (Control, 0.1 to 100 log, default 5): The delay in milliseconds. The resonance is at 1000 / Delay Time Hz and its harmonics.
- 2 **Feedback** (Control, -0.99 to 0.99, default 0.7): How long the resonance rings. Negative feedback gives odd harmonics only, an octave lower.
- 3 **Damping** (Control, 0 to 1, default 0.2): Lowpass inside the loop, so high harmonics die faster (more natural, string-like).

Outputs:

- 0 **Out** (Audio): The input plus the comb's resonance.

Delay changes made with the knob glide over 5 ms instead of clicking; a connected signal is followed exactly, so it can be swept by an LFO. With feedback close to ±0.99 a resonance can be up to 100 times louder than the input, so follow it with a gain stage if needed.

#### Formant Filter (type 46524D54)

Five-band vowel filter that morphs continuously between A, E, I, O and U.

Inputs:

- 0 **In** (Audio, signal): The signal to filter; bright, harmonic sources (saws, distorted sounds) work best.
- 1 **Vowel Position** (Control, 0 to 4, default 0): 0 = A, 1 = E, 2 = I, 3 = O, 4 = U; in-between values morph.
- 2 **Formant Shift** (Control, -24 to 24, default 0): Moves all formants up or down in semitones (a smaller or larger "mouth").
- 3 **Resonance** (Control, 0 to 1, default 0.5): Bandwidth of the formants: 0 wide and soft, 0.5 natural, 1 narrow and whistling.

Outputs:

- 0 **Out** (Audio): The vowel-shaped signal.

Uses the first five formants of a tenor voice. Because of the vowel order, a sweep from A to U passes through E, I and O. For a direct "u-a" movement, use band-passes swept together instead, as the dubstep growl samples do. Broadband input comes out quieter, because only the formant regions pass.

#### Multimode Filter (type 4D4D464C)

State-variable filter with six selectable modes, drive, and all outputs at once.

Inputs:

- 0 **In** (Audio, signal): The signal to filter.
- 1 **Cutoff** (Pitch, 20 to 20000 log, default 1000): Cutoff frequency in Hz. Can be modulated at audio rate.
- 2 **Resonance** (Control, 0 to 1, default 0.2): Emphasis at the cutoff, from Q 0.5 to about 100.
- 3 **Mode** (Control, choice: 0=Low, 1=Band, 2=High, 3=Notch, 4=Peak, 5=All-pass; default 0): Which response goes to Out: Low, Band, High, Notch, Peak or All-pass.
- 4 **Drive** (Control, -24 to 36, default 0): Gain in dB into a soft clipper before the filter.

Outputs:

- 0 **Out** (Audio): The response selected by Mode.
- 1 **Low** (Audio): Lowpass output (12 dB/octave).
- 2 **Band** (Audio): Bandpass output (its peak gain rises with resonance).
- 3 **High** (Audio): Highpass output (12 dB/octave).
- 4 **Notch** (Audio): Notch output.

All outputs come from one filter, so using several of them costs nothing extra.

#### Parametric EQ (type 50455120)

One EQ band (peak, shelves, pass filters, notch) that stays smooth when modulated.

Inputs:

- 0 **In** (Audio, signal): The signal to equalise.
- 1 **Frequency** (Pitch, 20 to 20000 log, default 1000): Centre or corner frequency in Hz.
- 2 **Gain** (Control, -24 to 24, default 0): Boost or cut in dB (Peak and the shelves).
- 3 **Q** (Control, 0.1 to 18 log, default 0.707): Bandwidth for Peak, Band-pass and Notch; slope for the shelves; resonance for the pass filters (0.707 is flat).
- 4 **Filter Type** (Control, choice: 0=Peak, 1=Low Shelf, 2=High Shelf, 3=Low-pass, 4=High-pass, 5=Band-pass, 6=Notch; default 0): Peak, Low Shelf, High Shelf, Low-pass, High-pass, Band-pass or Notch.

Outputs:

- 0 **Out** (Audio): The equalised signal.

It stays clean while Frequency, Gain or Q are modulated, so it doubles as a sweepable resonant filter: a Peak band with high Gain and Q swept by an LFO makes a vowel-like formant. The pass filters are 12 dB/octave; chain two for 24.

### Distortion

Nonlinear processing. Every distortion node except the Bitcrusher runs at twice the sample rate with anti-aliasing (63 samples of latency); see [Sound quality and latency](concepts/quality.md).

#### Saturation (type 53415455)

Drive into one of six saturation curves, alias-free.

Inputs:

- 0 **In** (Audio, signal): The signal to saturate.
- 1 **Drive** (Control, -24 to 48, default 12): Gain in dB into the curve. Higher is more distorted.
- 2 **Curve** (Control, choice: 0=Soft Clip, 1=Hard Clip, 2=Tanh, 3=Arctangent, 4=Cubic, 5=Asymmetric; default 2): Soft Clip (gentle), Hard Clip (aggressive), Tanh (warm), Arctangent, Cubic (smooth, flat above its knee) or Asymmetric (adds even harmonics, tube-like).
- 3 **Mix** (Control, 0 to 1, default 1): Dry/wet balance: 0 is the clean input, 1 fully saturated.

Outputs:

- 0 **Out** (Audio): The saturated signal.

Small signals pass at unity for every curve, so Drive sets how hard you push into it. See [Anti-aliasing](concepts/quality.md) for how the distortion nodes stay clean.

#### Waveshaper (type 57534850)

Transfer-curve distortion with four morphing curve families, or your own curve.

Inputs:

- 0 **In** (Audio, signal): The signal to shape.
- 1 **Drive** (Control, -24 to 36, default 0): Gain in dB into the curve.
- 2 **Shape** (Control, 0 to 1, default 0.3): Morphs within the chosen family (see the table below); can be modulated.
- 3 **Bias** (Control, -1 to 1, default 0): Offset added before the curve. It makes the curve asymmetric, adding even harmonics; the resulting DC is removed.
- 4 **Mix** (Control, 0 to 1, default 1): Dry/wet balance.
- 5 **Curve** (Control, choice: 0=Sine Fold, 1=Chebyshev, 2=Power, 3=Staircase, 4=Custom; default 0): Sine Fold, Chebyshev, Power, Staircase, or Custom (your loaded curve).

Outputs:

- 0 **Out** (Audio): The shaped signal.

| Curve | Shape sweeps |
|---|---|
| Sine Fold | from soft saturation up to four folds |
| Chebyshev | which harmonic a full-scale sine turns into (1st to 8th) |
| Power | from clean to a hard knee |
| Staircase | a smoothed quantiser with 2 to 16 steps |

**Custom curves**: load a WAV with *Load WAV...*; its samples are the output values for inputs from -1 to 1. Without a loaded curve, Custom passes the signal through unchanged.

#### Wavefolder (type 57464C44)

West-coast wavefolding: the signal is reflected back each time it crosses ±1.

Inputs:

- 0 **In** (Audio, signal): The signal to fold.
- 1 **Fold Amount** (Control, 0 to 1, default 0.3): Gain into the folder, 1x to 16x. More gain means more folds and a brighter sound.
- 2 **Symmetry** (Control, -0.9 to 0.9, default 0): Folds the positive and negative halves by different amounts, adding even harmonics.
- 3 **Bias** (Control, -1 to 1, default 0): Offset before folding.
- 4 **Mix** (Control, 0 to 1, default 1): Dry/wet balance.
- 5 **Fold Type** (Control, choice: 0=Triangle, 1=Sine; default 0): Triangle (sharp folds) or Sine (smoother, Buchla-like).

Outputs:

- 0 **Out** (Audio): The folded signal.

Unlike clipping, folding keeps adding harmonics as you push harder, so sweeping Fold Amount with an envelope gives an animated brightness. At Fold Amount 0, signals below full scale pass through unchanged.

#### Bitcrusher (type 42435253)

Lo-fi bit-depth and sample-rate reduction.

Inputs:

- 0 **In** (Audio, signal): The signal to crush.
- 1 **Bit Depth** (Control, 1 to 24, default 8): Resolution. 24 is transparent, 8 is classic lo-fi, 1-3 is extreme. Fractional values sweep smoothly.
- 2 **Sample Rate** (Control, 100 to 96000 log, default 8000): The reduced sample rate in Hz. Lower values alias more.
- 3 **Dither** (Control, choice: 0=Off, 1=On; default 0): Adds a little noise before quantising, which smooths low bit depths.
- 4 **Mix** (Control, 0 to 1, default 1): Dry/wet balance.

Outputs:

- 0 **Out** (Audio): The crushed signal.

The aliasing is the point here, so this node is deliberately not oversampled. Because the rate is set in Hz, it sounds the same at any host sample rate.

#### Ring Modulator (type 52494E47)

Multiplies two audio signals: sum and difference tones, metallic and bell-like.

Inputs:

- 0 **Carrier** (Audio, signal): The main signal.
- 1 **Modulator** (Audio, signal): The signal it is multiplied by.
- 2 **Mix** (Control, 0 to 1, default 1): 0 is the carrier alone, 1 the product.

Outputs:

- 0 **Out** (Audio): Carrier x Modulator.

Two sines at 1000 Hz and 300 Hz become 700 Hz and 1300 Hz; the originals disappear. It's computed at twice the sample rate, so sum frequencies above Nyquist don't fold back.

#### Frequency Shifter (type 46534846)

Shifts every frequency by the same number of Hz (not a pitch shifter).

Inputs:

- 0 **In** (Audio, signal): The signal to shift.
- 1 **Shift** (Control, -5000 to 5000, default 100): Hz added to every component; negative values shift down.
- 2 **Mix** (Control, 0 to 1, default 1): Dry/wet balance.

Outputs:

- 0 **Out** (Audio): Shifted up by Shift.
- 1 **Mirror** (Audio): Shifted the other way (down by Shift).

Every partial moves by the same amount, so harmonic sounds become inharmonic: small shifts (1-10 Hz) give phasing and beating, large ones are metallic and robotic. It uses a Hilbert transformer for single-sideband modulation; the unwanted sideband is at least 44 dB down from 100 Hz to 15 kHz. No latency.

#### Rectifier (type 52454354)

Full- or half-wave rectification for audio: octave-up and gritty tones.

Inputs:

- 0 **In** (Audio, signal): The signal to rectify.
- 1 **Mode** (Control, choice: 0=Full, 1=Half; default 0): Full (|x|, an octave up for simple waves) or Half (removes the negative half).
- 2 **Mix** (Control, 0 to 1, default 1): Dry/wet balance.

Outputs:

- 0 **Out** (Audio): The rectified signal, with the DC removed.

For control signals where the DC matters, use the Audio Rectifier (Utility) instead.

#### Dynamic Distortion (type 44445354)

A distortion whose character morphs with one control, for moving bass timbres.

Inputs:

- 0 **In** (Audio, signal): The signal to distort.
- 1 **Drive** (Control, -24 to 48, default 12): Gain in dB into the curve.
- 2 **Modulation** (Control, 0 to 1, default 0): Morphs the curve from warm tanh (0) through asymmetric (1/3) and sine folding (2/3) to hard triangle folding (1). Connect an LFO or envelope.
- 3 **Mix** (Control, 0 to 1, default 1): Dry/wet balance.

Outputs:

- 0 **Out** (Audio): The distorted signal.

The curves crossfade smoothly, so fast modulation stays clean. At Modulation 0 it is identical to Saturation's Tanh curve.

### Effects

Time-based effects and dynamics. Most belong in the global section, after Voice Mix, so they run once for all voices.

#### Delay (type 444C4159)

Echo with feedback, damping and smooth, modulatable delay time.

Inputs:

- 0 **In** (Audio, signal): The signal to delay.
- 1 **Time** (Control, 0.001 to 4 log, default 0.35): Delay time in seconds. For tempo sync, connect a Tempo node's Time.
- 2 **Feedback** (Control, -0.98 to 0.98, default 0.4): How much of each echo feeds back. Negative values flip the polarity of alternate echoes.
- 3 **Mix** (Control, 0 to 1, default 0.35): Dry/wet balance.
- 4 **Damping** (Control, 0 to 1, default 0.3): Lowpass in the feedback path, so each repeat is darker than the last.

Outputs:

- 0 **Out** (Audio): The input plus its echoes.

Turning the Time knob glides over 50 ms, like a tape delay, instead of clicking. A connected signal (for example a slow LFO) is followed exactly, which gives chorus-like warble. Memory is reserved for 4 seconds, so put long delays in the global section rather than per voice. For stereo ping-pong, use two Delays with different times on the left and right channels.

#### Chorus (type 43484F52)

Classic chorus from modulated delay voices, mono in, stereo out.

Inputs:

- 0 **In** (Audio, signal): The signal to thicken.
- 1 **Rate** (Control, 0.01 to 10 log, default 0.8): Speed of the modulation in Hz.
- 2 **Depth** (Control, 0 to 1, default 0.5): How far the delay sweeps (up to ±5 ms).
- 3 **Voices** (Control, 1 to 4 whole, default 2): Delay voices per side; more voices are thicker.
- 4 **Stereo** (Control, 0 to 1, default 1): 0 is mono, 1 sweeps the left and right sides 90° apart for width.
- 5 **Mix** (Control, 0 to 1, default 0.5): Dry/wet balance.

Outputs:

- 0 **Left** (Audio): Left channel.
- 1 **Right** (Audio): Right channel.

At high Rate and low Depth it imitates a rotary speaker; at low Rate and moderate Depth, a classic ensemble.

#### Flanger (type 464C4E47)

The jet-swoosh comb sweep of a short modulated delay with feedback.

Inputs:

- 0 **In** (Audio, signal): The signal to flange.
- 1 **Rate** (Control, 0.01 to 10 log, default 0.25): Sweep speed in Hz.
- 2 **Depth** (Control, 0 to 1, default 0.7): Sweep range (up to about 8 ms).
- 3 **Feedback** (Control, -0.95 to 0.95, default 0.5): Resonance of the comb; negative values give a hollower sound.
- 4 **Mix** (Control, 0 to 1, default 0.5): Dry/wet balance; 0.5 gives the deepest notches.

Outputs:

- 0 **Out** (Audio): The flanged signal.

Works best on bright, sustained sounds: noise, pads, distorted leads, drums.

#### Phaser (type 50484153)

A chain of all-pass filters swept by an LFO: soft, swirling notches.

Inputs:

- 0 **In** (Audio, signal): The signal to phase.
- 1 **Rate** (Control, 0.01 to 10 log, default 0.3): Sweep speed in Hz.
- 2 **Depth** (Control, 0 to 1, default 0.7): Sweep range, up to ±3 octaves around Center.
- 3 **Stages** (Control, 2 to 12 whole, default 4): Number of all-pass stages; more stages give more notches.
- 4 **Feedback** (Control, -0.95 to 0.95, default 0.5): Resonance; negative values move the peaks.
- 5 **Mix** (Control, 0 to 1, default 0.5): Dry/wet balance; 0.5 gives the classic notches.
- 6 **Center** (Pitch, 50 to 10000 log, default 800): Centre frequency of the sweep in Hz.

Outputs:

- 0 **Out** (Audio): The phased signal.

Slow phasing (0.1-0.3 Hz) on a Reese bass or pad adds slow movement without changing the tone much.

#### Reverb (type 52565242)

Smooth stereo algorithmic reverb (an 8-line feedback delay network).

Inputs:

- 0 **In** (Audio, signal): Left (or mono) input.
- 1 **In Right** (Audio, signal): Right input. Left and right are mixed to mono before the reverb, and the output is stereo.
- 2 **Size** (Control, 0 to 1, default 0.6): Room size; scales all the delay lengths.
- 3 **Decay** (Control, 0.1 to 30 log, default 2.5): Seconds for the tail to fall by 60 dB (RT60).
- 4 **Damping** (Control, 0 to 1, default 0.4): How much faster high frequencies decay than lows; higher is darker.
- 5 **Width** (Control, 0 to 1, default 1): Stereo width of the tail; 0 is mono.
- 6 **Mix** (Control, 0 to 1, default 0.3): Dry/wet balance.
- 7 **Pre-Delay** (Control, 0 to 200, default 10): Gap in milliseconds before the reverb starts; keeps the dry sound clear.

Outputs:

- 0 **Left** (Audio): Left output.
- 1 **Right** (Audio): Right output.

The input is diffused by four all-pass filters, then circulates through eight slowly modulated delay lines mixed by a lossless matrix, for a dense tail without metallic ringing. Always put it in the global section; per voice it would cost sixteen reverbs. Decay and Damping update once per block.

#### Compressor (type 434F4D50)

Stereo-linked feed-forward compressor with soft knee, peak or RMS detection and sidechain.

Inputs:

- 0 **In** (Audio, signal): Left (or mono) input.
- 1 **In Right** (Audio, signal): Right input; both channels always get the same gain, so the stereo image holds.
- 2 **Sidechain** (Audio, signal): External detector signal, used when Sidechain Source is External (for example a kick, for ducking).
- 3 **Threshold** (Control, -60 to 0, default -18): Level in dB above which gain reduction starts.
- 4 **Ratio** (Control, 1 to 100 log, default 4): How strongly levels above the threshold are reduced (4 means 4 dB in gives 1 dB out). 20 and up is limiting.
- 5 **Attack** (Control, 0.0001 to 1 log, default 0.01): How fast the compressor reacts, in seconds.
- 6 **Release** (Control, 0.005 to 5 log, default 0.1): How fast it recovers, in seconds.
- 7 **Knee** (Control, 0 to 24, default 6): Width in dB of the soft transition around the threshold; 0 is a hard knee.
- 8 **Makeup Gain** (Control, -12 to 36, default 0): Gain in dB added after compression.
- 9 **Detection** (Control, choice: 0=Peak, 1=RMS; default 0): Peak reacts to waveform peaks (punchy, controlling); RMS to average loudness (smoother, musical).
- 10 **Sidechain Source** (Control, choice: 0=Internal, 1=External; default 0): Internal detects from the inputs; External from Sidechain.

Outputs:

- 0 **Out** (Audio): Left output.
- 1 **Out Right** (Audio): Right output.
- 2 **Gain Reduction** (Control): Current reduction in dB (0 or more). Use it to drive other modulation, such as ducking a filter.

Attack and Release update once per block.

#### Limiter (type 4C494D54)

Lookahead brickwall limiter: no sample ever exceeds the ceiling.

Inputs:

- 0 **In** (Audio, signal): Left (or mono) input.
- 1 **In Right** (Audio, signal): Right input (stereo-linked).
- 2 **Ceiling** (Control, -24 to 0, default -0.3): Maximum output level in dB.
- 3 **Release** (Control, 0.001 to 2 log, default 0.05): How fast the gain recovers after a peak, in seconds.

Outputs:

- 0 **Out** (Audio): Left output.
- 1 **Out Right** (Audio): Right output.
- 2 **Gain Reduction** (Control): Current reduction in dB.

It looks 3 ms ahead and moves the gain smoothly, so peaks are caught without clicks. This adds latency: 143 samples at 48 kHz. It limits sample peaks; peaks between samples can still exceed the ceiling slightly after digital-to-analog conversion, so leave -0.3 to -1 dB. End the global section of every loud patch with one.

#### Multiband Compressor (type 4D424350)

OTT-style three-band upward and downward compressor, for the dense "in your face" texture of modern bass.

Inputs:

- 0 **In** (Audio, signal): Left (or mono) input.
- 1 **In Right** (Audio, signal): Right input (stereo-linked).
- 2 **Depth** (Control, 0 to 1, default 1): Amount of the effect; 0 bypasses it (the bands sum back to the original).
- 3 **Time** (Control, 0 to 1, default 0.3): Speed: 0 is fast and aggressive, 1 slow and smooth.
- 4 **Upward** (Control, 0 to 1, default 1): Amount of upward compression (quiet details brought up).
- 5 **Downward** (Control, 0 to 1, default 1): Amount of downward compression (loud parts brought down).
- 6 **Low Split** (Control, 40 to 1000 log, default 120): Crossover between the low and mid bands, in Hz.
- 7 **High Split** (Control, 500 to 10000 log, default 2500): Crossover between the mid and high bands, in Hz.
- 8 **Low Gain** (Control, -24 to 24, default 0): Trim for the low band, in dB.
- 9 **Mid Gain** (Control, -24 to 24, default 0): Trim for the mid band, in dB.
- 10 **High Gain** (Control, -24 to 24, default 0): Trim for the high band, in dB (a few dB of boost is the classic OTT brightness).
- 11 **Output Gain** (Control, -24 to 24, default 0): Make-up gain for the sum, in dB.

Outputs:

- 0 **Out** (Audio): Left output.
- 1 **Out Right** (Audio): Right output.

Each band is compressed down at 6:1 above -24 dB and lifted at 3:1 below -36 dB, by up to 24 dB. Nothing below -80 dB is lifted, so silence stays silent. Heavy settings squash a full-scale sound by about 20 dB, so use Output Gain as make-up (around +12 to +18 dB), as with Xfer's OTT. No latency. The bass samples use it on the growl layer, not on the sub.

### Math and logic

Arithmetic, mapping and logic for building modulation. Every pin carries a plain number, so these work on audio and control signals alike.

#### Add (type 41444420)

Adds two signals: A + B.

Inputs:

- 0 **A** (Control, -20000 to 20000, default 0): First value or signal.
- 1 **B** (Control, -20000 to 20000, default 0): Second value or signal.

Outputs:

- 0 **Out** (Control): A + B.

Use it to mix two audio signals, or to add an offset to a control signal (for example a base cutoff plus an envelope).

#### Multiply (type 4D554C20)

Multiplies two signals: A x B.

Inputs:

- 0 **A** (Control, -10 to 10, default 1): First value or signal.
- 1 **B** (Control, -10 to 10, default 1): Second value or signal.

Outputs:

- 0 **Out** (Control): A x B.

The most-used utility in modular patching: a VCA (audio x envelope), modulation depth (LFO x amount), velocity sensitivity (envelope x velocity), and pitch ratios (Pitch x 2 = an octave up, x 1.005 = slightly detuned).

#### Scale Offset (type 53434F46)

In x Scale + Offset: maps a signal into a new range.

Inputs:

- 0 **In** (Control, -20000 to 20000, default 0): The signal to map.
- 1 **Scale** (Control, -20000 to 20000, default 1): Multiplier.
- 2 **Offset** (Control, -20000 to 20000, default 0): Added after scaling.

Outputs:

- 0 **Out** (Control): In x Scale + Offset.

The standard way to turn a 0-to-1 modulator into a parameter range. A filter envelope from 300 Hz to 5 kHz is *ADSR → Scale Offset (Scale 4700, Offset 300) → Cutoff*. A unipolar LFO into a vowel from 1 to 3 is Scale 2, Offset 1.

#### Constant (type 434E5354)

Outputs a fixed value.

Inputs:

- 0 **Value** (Control, -20000 to 20000, default 1): The value to output.

Outputs:

- 0 **Out** (Control): The value.

Handy when one value should feed several inputs at once: connect the Constant to all of them, then change the single Value. To turn it from the Controls drawer or automate it from a DAW, use a [variable](concepts/parameters.md) instead (promote the input with **Var** in the Inspector).

#### Note To Freq (type 4E324620)

Converts a MIDI note number (plus a semitone offset) to a frequency in Hz.

Inputs:

- 0 **Note** (Control, 0 to 127, default 60): MIDI note number; fractional values are fine (60.5 is a quarter tone above middle C).
- 1 **Semitones** (Control, -48 to 48, default 0): Transposition added to Note, in semitones.

Outputs:

- 0 **Frequency** (Pitch): 440 x 2^((Note + Semitones - 69) / 12) Hz.

Connect Voice Input / Note to transpose an oscillator by intervals (Semitones 7 = a fifth up), or a Constant for a fixed drone pitch.

#### Attenuverter (type 41544E56)

In x Amount + Offset, with Amount from -1 to 1: scale, invert and offset a modulator.

Inputs:

- 0 **In** (Control, -1 to 1, default 0): The signal to scale.
- 1 **Amount** (Control, -1 to 1, default 1): Scaling; negative values invert.
- 2 **Offset** (Control, -1 to 1, default 0): Added after scaling.

Outputs:

- 0 **Out** (Control): In x Amount + Offset.

The same maths as Scale Offset, with knob ranges suited to modulation depth. Use it between a modulator and its destination to dial in how much and in which direction.

#### Min / Max (type 4D4E4D58)

The smaller and the larger of two signals.

Inputs:

- 0 **A** (Control, -1 to 1, default 0): First signal.
- 1 **B** (Control, -1 to 1, default 0): Second signal.

Outputs:

- 0 **Min** (Control): The smaller of A and B.
- 1 **Max** (Control): The larger of A and B.

Max with 0 is a half-wave rectifier; Min and Max together build clipping and logic.

#### Clamp (type 434C4D50)

Keeps a signal between two limits.

Inputs:

- 0 **In** (Control, -1 to 1, default 0): The signal to limit.
- 1 **Minimum** (Control, -20000 to 20000, default -1): Lower bound.
- 2 **Maximum** (Control, -20000 to 20000, default 1): Upper bound (the bounds may be given in either order).

Outputs:

- 0 **Out** (Control): In, limited to the range.

Use it to keep modulation within safe ranges, for example a cutoff that must never go below 50 Hz.

#### Divide (type 44495620)

Divides two signals: A / B.

Inputs:

- 0 **A** (Control, -20000 to 20000, default 1): The dividend.
- 1 **B** (Control, -20000 to 20000, default 1): The divisor. When it is close to zero, the output is 0.

Outputs:

- 0 **Out** (Control): A / B.

Turns a frequency into a period: *Constant (1000) → A*, *Voice Input / Pitch → B* gives the period in milliseconds, which tunes a Comb Filter or a Delay to the note.

#### Absolute (type 41425320)

The absolute value: |In|.

Inputs:

- 0 **In** (Control, -1 to 1, default 0): The signal.

Outputs:

- 0 **Out** (Control): |In|.

For audio use the Rectifier (Distortion), which is alias-free and removes the DC.

#### Invert (type 494E5620)

Flips the sign: -In.

Inputs:

- 0 **In** (Control, -1 to 1, default 0): The signal.

Outputs:

- 0 **Out** (Control): -In.

To flip a unipolar 0-to-1 signal into 1-to-0 instead, use Scale Offset with Scale -1 and Offset 1.

#### Quantizer (type 514E545A)

Rounds a signal to steps of 1 / Divisions.

Inputs:

- 0 **In** (Control, -1 to 1, default 0): The signal to quantise.
- 1 **Divisions** (Control, 0 to 128, default 12): Steps per unit. 0 or less passes the input through.

Outputs:

- 0 **Out** (Control): The rounded signal.

On Voice Input / Note (or any value in semitones) with 1 division it snaps to whole semitones; with an LFO it creates stepped, staircase modulation.

#### Comparator (type 434D5052)

A gate that is on while A is greater than B.

Inputs:

- 0 **A** (Control, -1 to 1, default 0): The signal to test.
- 1 **B** (Control, -1 to 1, default 0): The threshold to compare against.

Outputs:

- 0 **Out** (Gate): 1 while A > B, otherwise 0.

Turn an LFO into a rhythmic gate (*LFO → Comparator → ADSR Gate*), or use B as a moving threshold.

#### Gate (type 47415445)

Turns any signal into a clean gate, with hysteresis against chatter.

Inputs:

- 0 **In** (Control, -1 to 1, default 0): The signal to watch.
- 1 **Threshold** (Control, -1 to 1, default 0.5): Level above which the gate turns on.
- 2 **Hysteresis** (Control, 0 to 1, default 0.01): The gate turns off only below Threshold - Hysteresis, so noise around the threshold doesn't flicker it.

Outputs:

- 0 **Out** (Gate): 1 while on, 0 while off.

A Schmitt trigger. Use it to derive gates from envelopes, LFOs or audio levels (with an Envelope Follower).

#### Trigger (type 54524947)

A one-sample trigger each time a signal crosses a threshold upward.

Inputs:

- 0 **In** (Control, -1 to 1, default 0): The signal to watch.
- 1 **Threshold** (Control, -1 to 1, default 0.5): Crossing level.
- 2 **Hysteresis** (Control, 0 to 1, default 0.01): The signal must fall below Threshold - Hysteresis before it can trigger again.

Outputs:

- 0 **Out** (Trigger): A single-sample pulse on each upward crossing.

Uses the same Schmitt trigger as Gate. Feed it to LFO Reset, Sample & Hold or Sample Player Trigger.

### Utilities

Mixing, stereo tools, gain and clean-up.

#### Soft Clipper (type 53434C50)

Transparent below a threshold, then rounds peaks off smoothly up to 0 dBFS.

Inputs:

- 0 **In** (Audio, signal): The signal to protect.
- 1 **Threshold** (Control, -24 to 0, default -1): Level in dB where clipping begins. 0 dB is a hard clip at full scale.

Outputs:

- 0 **Out** (Audio): The clipped signal, never above 0 dBFS.

Put it before a Limiter at the end of a loud patch: it shaves peaks with a little warmth so the limiter works less. Like the distortion nodes it runs at 2x with anti-aliasing, adding 63 samples of latency.

#### Mixer 4 (type 4D495834)

Four-channel mixer with level and pan per channel and a master level.

Inputs:

- 0 **In 1** (Audio, signal): Channel 1 input.
- 1 **Level 1** (Control, 0 to 2, default 1): Channel 1 level (1 = unity).
- 2 **Pan 1** (Control, -1 to 1, default 0): Channel 1 position, -1 (left) to 1 (right).
- 3 **In 2** (Audio, signal): Channel 2 input.
- 4 **Level 2** (Control, 0 to 2, default 1): Channel 2 level (1 = unity).
- 5 **Pan 2** (Control, -1 to 1, default 0): Channel 2 position, -1 (left) to 1 (right).
- 6 **In 3** (Audio, signal): Channel 3 input.
- 7 **Level 3** (Control, 0 to 2, default 1): Channel 3 level (1 = unity).
- 8 **Pan 3** (Control, -1 to 1, default 0): Channel 3 position, -1 (left) to 1 (right).
- 9 **In 4** (Audio, signal): Channel 4 input.
- 10 **Level 4** (Control, 0 to 2, default 1): Channel 4 level (1 = unity).
- 11 **Pan 4** (Control, -1 to 1, default 0): Channel 4 position, -1 (left) to 1 (right).
- 12 **Master** (Control, 0 to 2, default 1): Overall output level.

Outputs:

- 0 **Left** (Audio): Left mix.
- 1 **Right** (Audio): Right mix.

Each channel is mono. Panning uses a balance law: at the centre the channel reaches both sides at full level, and panning turns down the opposite side. Put a stereo source on two channels panned hard left and right. Levels, pans and the master are smoothed over 10 ms. Chain mixers for more channels, or use Mixer 8.

#### Mixer 8 (type 4D495838)

Eight-channel mixer with level and pan per channel and a master level.

Inputs:

- 0 **In 1** (Audio, signal): Channel 1 input.
- 1 **Level 1** (Control, 0 to 2, default 1): Channel 1 level (1 = unity).
- 2 **Pan 1** (Control, -1 to 1, default 0): Channel 1 position, -1 (left) to 1 (right).
- 3 **In 2** (Audio, signal): Channel 2 input.
- 4 **Level 2** (Control, 0 to 2, default 1): Channel 2 level (1 = unity).
- 5 **Pan 2** (Control, -1 to 1, default 0): Channel 2 position, -1 (left) to 1 (right).
- 6 **In 3** (Audio, signal): Channel 3 input.
- 7 **Level 3** (Control, 0 to 2, default 1): Channel 3 level (1 = unity).
- 8 **Pan 3** (Control, -1 to 1, default 0): Channel 3 position, -1 (left) to 1 (right).
- 9 **In 4** (Audio, signal): Channel 4 input.
- 10 **Level 4** (Control, 0 to 2, default 1): Channel 4 level (1 = unity).
- 11 **Pan 4** (Control, -1 to 1, default 0): Channel 4 position, -1 (left) to 1 (right).
- 12 **In 5** (Audio, signal): Channel 5 input.
- 13 **Level 5** (Control, 0 to 2, default 1): Channel 5 level (1 = unity).
- 14 **Pan 5** (Control, -1 to 1, default 0): Channel 5 position, -1 (left) to 1 (right).
- 15 **In 6** (Audio, signal): Channel 6 input.
- 16 **Level 6** (Control, 0 to 2, default 1): Channel 6 level (1 = unity).
- 17 **Pan 6** (Control, -1 to 1, default 0): Channel 6 position, -1 (left) to 1 (right).
- 18 **In 7** (Audio, signal): Channel 7 input.
- 19 **Level 7** (Control, 0 to 2, default 1): Channel 7 level (1 = unity).
- 20 **Pan 7** (Control, -1 to 1, default 0): Channel 7 position, -1 (left) to 1 (right).
- 21 **In 8** (Audio, signal): Channel 8 input.
- 22 **Level 8** (Control, 0 to 2, default 1): Channel 8 level (1 = unity).
- 23 **Pan 8** (Control, -1 to 1, default 0): Channel 8 position, -1 (left) to 1 (right).
- 24 **Master** (Control, 0 to 2, default 1): Overall output level.

Outputs:

- 0 **Left** (Audio): Left mix.
- 1 **Right** (Audio): Right mix.

The same as Mixer 4 with eight channels.

#### Panner (type 50414E20)

Places a mono signal in the stereo field.

Inputs:

- 0 **In** (Audio, signal): The mono signal.
- 1 **Pan** (Control, -1 to 1, default 0): Position, -1 (left) to 1 (right).
- 2 **Law** (Control, choice: 0=Equal Power, 1=Linear, 2=Balance; default 0): Equal Power keeps loudness constant (-3 dB per side at the centre); Linear is -6 dB at the centre; Balance keeps the centre at full level and only turns down the far side.

Outputs:

- 0 **Left** (Audio): Left channel.
- 1 **Right** (Audio): Right channel.

Modulate Pan with an LFO for auto-pan.

#### Crossfader (type 58464144)

Blends between two signals.

Inputs:

- 0 **A** (Audio, signal): First signal (Mix = 0).
- 1 **B** (Audio, signal): Second signal (Mix = 1).
- 2 **Mix** (Control, 0 to 1, default 0.5): Blend position.
- 3 **Curve** (Control, choice: 0=Linear, 1=Equal Power; default 0): Linear keeps correlated signals (two versions of the same sound) at a constant level; Equal Power keeps unrelated signals at a constant loudness.

Outputs:

- 0 **Out** (Audio): The blend.

Exactly A at Mix 0 and exactly B at Mix 1.

#### Stereo Width (type 57494445)

Narrows or widens a stereo signal (mid/side).

Inputs:

- 0 **Left** (Audio, signal): Left input.
- 1 **Right** (Audio, signal): Right input.
- 2 **Width** (Control, 0 to 2, default 1): 0 is mono, 1 unchanged, 2 extra wide.

Outputs:

- 0 **Left** (Audio): Left output.
- 1 **Right** (Audio): Right output.

Widening boosts the side signal: check the result in mono, and keep bass narrow.

#### Mid-Side Encoder (type 4D53454E)

Converts left/right into mid (the sum) and side (the difference).

Inputs:

- 0 **Left** (Audio, signal): Left input.
- 1 **Right** (Audio, signal): Right input.

Outputs:

- 0 **Mid** (Audio): (L + R) / 2: what both channels share.
- 1 **Side** (Audio): (L - R) / 2: what differs between them.

Process mid and side separately (for example distort only the mid, or high-pass the side), then decode with the Mid-Side Decoder.

#### Mid-Side Decoder (type 4D534445)

Converts mid and side back into left and right.

Inputs:

- 0 **Mid** (Audio, signal): Mid input.
- 1 **Side** (Audio, signal): Side input.

Outputs:

- 0 **Left** (Audio): Mid + Side.
- 1 **Right** (Audio): Mid - Side.

The exact inverse of the Mid-Side Encoder.

#### DC Blocker (type 4443424C)

Removes DC offset (5 Hz high-pass).

Inputs:

- 0 **In** (Audio, signal): The signal.

Outputs:

- 0 **Out** (Audio): The signal without DC.

Use it after anything that can shift a wave's average: pulse waves with modulated width, asymmetric distortion, rectification, offsets.

#### High-pass DC Filter (type 48504443)

A clean 12 dB/octave high-pass for cleaning up the low end.

Inputs:

- 0 **In** (Audio, signal): The signal.
- 1 **Cutoff** (Control, 1 to 1000 log, default 20): Corner frequency in Hz (-3 dB point).

Outputs:

- 0 **Out** (Audio): The filtered signal.

A Butterworth high-pass, flat above the cutoff. Use it to remove rumble, or to keep a bass's mid layer out of the sub's range (two in series give 24 dB/octave).

#### Stereo Balance (type 42414C4E)

Shifts a stereo signal left or right.

Inputs:

- 0 **Left** (Audio, signal): Left input.
- 1 **Right** (Audio, signal): Right input.
- 2 **Balance** (Control, -1 to 1, default 0): -1 is left only, 0 unchanged, 1 right only.

Outputs:

- 0 **Left** (Audio): Left output.
- 1 **Right** (Audio): Right output.

Turns down the opposite channel linearly; the centre is unity.

#### Utility Gain (type 4741494E)

A smoothed gain stage in dB.

Inputs:

- 0 **In** (Audio, signal): The signal.
- 1 **Gain** (Control, -60 to 24, default 0): Gain in dB.

Outputs:

- 0 **Out** (Audio): The scaled signal.

Use one at the start of a global chain to make headroom for several voices, or to trim layers. Changes are smoothed over 5 ms.

#### Audio Rectifier (type 41524543)

Rectification that keeps the DC: for envelopes and control signals.

Inputs:

- 0 **In** (Audio, signal): The signal.
- 1 **Mode** (Control, choice: 0=Full, 1=Half; default 0): Full (|x|) or Half (max(x, 0)).

Outputs:

- 0 **Out** (Audio): The rectified signal.

Not oversampled and not DC-blocked, so it's meant for control use: rectify audio and smooth it to make an envelope, or fold an LFO. For an audio effect use the Rectifier (Distortion).
