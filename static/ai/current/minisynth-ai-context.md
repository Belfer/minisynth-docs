
# MiniSynth: context for writing synths

You are helping someone make a synthesizer for **MiniSynth**, a modular, polyphonic software synth (a standalone app and a VST3/VST2 plugin). A MiniSynth synth is a single text file, a `.msy`, that describes a graph of nodes. Read this whole file, then write a complete `.msy` for what the user asks for. The user opens it with **File > Open Project** (in the app or the plugin) and can fix anything in the graph editor, so a good starting point is more useful than a perfect one, but aim for a file that loads and plays without errors.

Reply with the complete file in one code block, then a short list of the controls (variables) you made. Explain your sound-design choices briefly if it helps.

## How MiniSynth works

- **Two sections:**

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
| `group` | Optional section on the Controls tab, e.g. `"Filter"`. |
| `choices` | Choice only: option labels separated by `|`. |
| `values` | Choice only: what each option sends, separated by `|`, same order as `choices`. To drive a choice input (like Waveform), use that input's option positions. |
| `automatable` | `1` to make it a DAW parameter, `0` not to. |
| `slot` | The DAW parameter number, 0 to 127, unique per variable. Give automatable variables slots 0, 1, 2... in order. |

To use a variable, add a Variable node (`node <id> 56415247 <x> <y>`), bind it (`bind <node id> <variable id>`) and link its output 0 to the inputs it controls. One variable can feed several inputs. Give a synth 4 to 10 variables for the things a player would want to change: tone (cutoff, brightness), envelope (attack, release), character (drive, detune, waveform), effects (reverb or delay mix) and output volume.

## Rules for a synth that works

1. Exactly one *Voice Output* (and usually one *Voice Input*). For effects after the voices, one *Voice Mix* and one *Master Output*; with no Master Output, the voices go straight to the output.
2. Every sound must be shaped by an envelope: multiply the voice's audio by an ADSR (driven by Voice Input's Gate) before Voice Output, or notes never stop.
3. Connect oscillator frequencies to Voice Input's Pitch (output 0), directly or through a Multiply for octaves and detune (0.5 = an octave down, 1.003 = a few cents sharp).
4. Levels add up: several voices and layers sum. Start the global section with a *Utility Gain* of about -6 to -12 dB, and end it with a *Limiter* (ceiling -1 dB) before Master Output.
5. Voice Output's Right (input 1) can be left unconnected for a mono voice (it mirrors Left). Stereo nodes have Left and Right outputs; connect both onward. Their inputs vary: *Chorus* takes one mono *In* and makes it stereo, so feed it a mono signal (or the left channel); *Reverb* takes *In* and *In Right* (leave *In Right* unconnected for a mono source); *Limiter* and *Multiband Compressor* take *In* and *In Right* and keep the channels linked. Nodes with a single *Out* are mono: use one per channel for a stereo signal.
6. Filter cutoffs, envelope times and LFO rates are in Hz and seconds, not 0 to 1. Check each input's range below.
7. Keep every value inside its input's range, and choice values to the listed options.
8. Use a *Scale Offset* (out = in x Scale + Offset) to turn an envelope or LFO (0 to 1, or -1 to 1) into a cutoff in Hz or a pitch ratio.
9. Don't make cycles: a node can't depend on its own output.

The user can check a file before opening it: `mini_synth --check synth.msy` prints any errors and warnings.

## Patterns

**Filter envelope** (a pluck or brass "wah"): ADSR (Gate from Voice Input) -> Scale Offset (Scale 3000, Offset 300) -> Filter Cutoff.

**Plucks and stabs**: an amp ADSR with a fast attack (0.002), the decay setting the length (0.2 to 0.6 s), Sustain 0 and a short release (0.1). The ADSR's default mode (Gated) is right; the note fades out during the decay even if the key is held.

**Vibrato**: LFO (Rate 5, Depth 1) -> Scale Offset (Scale 0.005, Offset 1) -> Multiply B; Voice Input Pitch -> Multiply A; Multiply -> Oscillator Frequency.

**Detuned layers**: Voice Input Pitch -> Multiply (B 1.004) -> second Oscillator; mix both with a Mixer 4 or Add.

**Sub oscillator**: Sub Oscillator (Octave -1) on Voice Input Pitch, mixed in under the main sound.

**Velocity**: Voice Input Velocity (output 2) -> Multiply with the envelope, so harder notes are louder.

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
node 6 4F534320 260 40  # Oscillator
value 6 0 440  # Frequency
value 6 1 1  # Waveform
value 6 2 0.5  # Pulse Width
node 11 41445352 480 300  # ADSR
value 11 0 0  # Gate
value 11 1 0.00999999978  # Attack
value 11 2 0.25  # Decay
value 11 3 0.699999988  # Sustain
value 11 4 0.300000012  # Release
value 11 5 0  # Mode
value 11 6 0  # Retrigger
value 11 7 0  # Attack Curve
value 11 8 0  # Decay/Release Shape
node 22 53564620 480 40  # Filter
value 22 0 0  # In
value 22 1 2000  # Cutoff
value 22 2 0.200000003  # Resonance
node 29 4D554C20 700 160  # Multiply
value 29 0 1  # A
value 29 1 1  # B
node 33 564F5554 900 160  # Voice Output
value 33 0 0  # Left
value 33 1 0  # Right
node 42 564D4958 480 560  # Voice Mix
node 45 4D554C20 700 560  # Multiply
value 45 0 1  # A
value 45 1 1  # B
node 49 4D4F5554 900 560  # Master Output
value 49 0 0  # Left
value 49 1 0  # Right
node 54 56415247 20 40  # Variable
bind 54 1
node 57 56415247 260 180  # Variable
bind 57 2
node 60 56415247 260 250  # Variable
bind 60 3
node 63 56415247 260 330  # Variable
bind 63 4
node 66 56415247 260 400  # Variable
bind 66 5
node 69 56415247 480 640  # Variable
bind 69 6
link 1 0 6 0
link 1 1 11 0
link 6 0 22 0
link 22 0 29 0
link 11 0 29 1
link 29 0 33 0
link 42 0 45 0
link 45 0 49 0
link 54 0 6 1
link 57 0 22 1
link 60 0 22 2
link 63 0 11 1
link 66 0 11 4
link 69 0 45 1
```

## Every node

Each node lists its **type** (the hex value for `node` lines), then its inputs and outputs **by index**. *Signal* inputs are silent when unconnected and take no `value`. Ranges are the input's control range; choices are listed as `position=label`.

### Inputs and outputs

The boundary nodes that connect a patch to the notes you play and to the speakers. See [Voices and the global section](concepts/sections.md).

#### Voice Input (type 56494E50)

The start of the per-voice section: what the note being played is.

Outputs:

Every node that a Voice Output depends on runs once per playing voice, so each note has its own oscillators, envelopes and filters. Only one Voice Input is needed; connect its outputs to as many nodes as you like.

#### Voice Output (type 564F5554)

The end of the per-voice section: each voice's sound, summed with all other voices into Voice Mix.

Inputs:

A patch needs a Voice Output, a Master Output, or both. Only one of each is allowed.

#### Voice Mix (type 564D4958)

The start of the global section: the sum of all voices.

Outputs:

Nodes after Voice Mix run once per audio block, not once per voice. This is where shared effects belong (reverb, delay, bus compression, limiting), so they cost the same whether one note or sixteen are playing. Several voices add up, so start the global chain with a gain reduction (for example a Utility Gain at -6 to -12 dB) and end it with a Limiter.

#### Master Output (type 4D4F5554)

The instrument's final output.

Inputs:

If a patch has no Master Output, Voice Mix goes straight to the output. Per-voice signals can't connect here directly; they must pass through Voice Output and Voice Mix.

#### Variable (type 56415247)

Outputs the value of one of the synth's variables: its controls on the Controls tab and in the DAW.

Outputs:

Create one by dragging a variable from the Variables panel onto the graph, from the canvas menu's *Variables* submenu, or with *Var* next to an input in the Inspector (which promotes that input to a variable and wires it up). One variable can feed any number of Variable nodes, in the voice section, the global section or both. The node title shows the variable's name; select the node to pick a different variable or edit the variable's settings. Variable nodes cost nothing to run.

### Generators

Sound sources: oscillators, noise, FM, additive, sample playback and granular.

#### Oscillator (type 4F534320)

The classic band-limited oscillator: sine, saw, square (pulse) and triangle.

Inputs:

Outputs:

Saw and square are band-limited with PolyBLEP, so they stay clean at high pitches. A pulse width away from 0.5 gives the wave a DC offset (its average isn't zero), which a DC Blocker removes, as analog gear does.

#### Noise (type 4E4F4953)

White noise.

Outputs:

Each voice gets its own uncorrelated noise stream. Filter it for wind, breath and percussion; mix a little into a pad or lead for air.

#### Wavetable Oscillator (type 57544F53)

Wavetable oscillator with smooth frame morphing, phase modulation and alias-free rendering.

Inputs:

Outputs:

**Loading your own tables**: select the node and click *Load WAV...* in the Inspector. Serum-style wavetables are recognised (their frame size is read from the file); otherwise each 2048 samples are one frame. The table is stored inside the project and the exported synth.

**Sound quality**: each frame is band-limited per octave when the table loads, rendering runs at twice the sample rate and returns through a steep half-band filter. Aliasing measures about -73 dB on a 3.5 kHz saw. This adds 63 samples of latency.

#### Unison Oscillator (type 554E4953)

Up to 16 detuned oscillators spread across the stereo field: supersaws and thick leads.

Inputs:

Outputs:

The output is normalised by 1/√voices so changing Voices keeps a similar loudness. Voices fade in and out over 10 ms when the count changes, and pans are smoothed, so it can be automated without clicks. Feed Left and Right into separate filters and VCAs to keep the stereo image.

#### Sub Oscillator (type 5355424F)

A clean oscillator one or more octaves below the input frequency, for sub bass.

Inputs:

Outputs:

Keep the sub clean: mix it in *after* any distortion on the main sound, and high-pass the main sound so the two don't fight.

#### FM Operator (type 464D4F50)

One FM operator: chain several to build DX-style FM synths.

Inputs:

Outputs:

**Building an FM patch**: a modulator operator's Out goes into a carrier operator's Modulation Input, and only the carrier is heard. The modulator's Level (driven by an envelope multiplied by velocity) controls brightness, as in an electric piano. Operators are phase continuous, so changing pitch or ratio never clicks. Like hardware FM there is no oversampling, so very high indices alias.

#### FM Oscillator (type 464D4F53)

A complete two-operator FM voice in one node.

Inputs:

Outputs:

For more operators, feedback or envelopes per operator, use FM Operator nodes instead.

#### Additive Oscillator (type 4144444F)

Up to 64 sine partials shaped by spectral controls or by a loaded curve.

Inputs:

Outputs:

**Custom spectra**: load a curve (a WAV) with *Load WAV...*. Its samples become the amplitudes of partials 1, 2, 3 and so on, replacing Tilt and Even. The rock organ sample stores its drawbar registration this way.

Partials fade out between 0.40 and 0.45 x the sample rate, so nothing aliases and sweeps don't click. Each partial has its own phase, so pitch and stretch changes stay smooth.

#### Sample Player (type 534D504C)

Plays a loaded WAV sample with pitch, speed, looping, reverse and retriggering.

Inputs:

Outputs:

Load the sample with *Load WAV...* in the Inspector; it is stored in the project. Playback starts when the voice starts (in the global section, when the program loads) and on every Trigger. Retriggers crossfade from the old position over 3 ms, so they never click. Reverse playback from Position 0 starts at the end.

For a pitched instrument, set Pitch from the note: *Voice Input / Note → Scale Offset (Scale 1, Offset -60) → Pitch* plays the sample at its recorded pitch on middle C.

#### Plucked String (type 504C554B)

A physically modelled plucked string (Karplus-Strong): guitars, lutes, harps, pizzicato.

Inputs:

Outputs:

A burst of noise one period long excites a delay loop of exactly one period, as when a plectrum releases a string. Each pass through the loop loses a little energy and a little more of the high harmonics, so the tone starts bright and mellows, like a real string. The loop's fractional delay and filter delay are compensated, so the string is in tune at every pitch and sample rate. It plucks when the voice starts and on every rising Gate edge.

The string has no body. Shape it with EQ peaks (a guitar body resonates around 100-250 Hz, a lute or violin higher), and drive it into distortion for electric guitars. See the guitar, lute and harp samples.

#### Granular Oscillator (type 4752414E)

A grain cloud from a loaded sample: textures, pads and time-stretched sound.

Inputs:

Outputs:

Up to 64 grains overlap, each with its own read position, pitch and pan under a smooth (Hann) window. The output is scaled so that changing density keeps a similar loudness. Load the source sound with *Load WAV...*.

### Modulators

Signals that move other parameters over time: envelopes, LFOs, random sources and followers.

#### ADSR (type 41445352)

Attack-decay-sustain-release envelope generator driven by a gate signal.

Inputs:

Outputs:

Decay and release are exponential by default, reaching about 99.3% of the way to their target in the set time. Times are smoothed over 20 ms, so automating them never makes the slope jump. The envelope reacts to its Gate signal rather than to notes, so any gate source works: an LFO square, a Comparator, a Gate detector.

Typical uses: multiply an audio signal by Env for a VCA; feed Env through Scale Offset into a filter cutoff for a filter envelope.

#### LFO (type 4C464F20)

Low-frequency oscillator for modulation, with seven shapes, reset and a cycle trigger.

Inputs:

Outputs:

In a voice section each note has its own LFO that starts with the note; put the LFO after Voice Mix if all voices should share one. The shapes are not band-limited: it's a modulator, not a sound source.

#### Sample & Hold (type 534E4820)

Grabs the input's value on each trigger and holds it until the next.

Inputs:

Outputs:

The first sample of a note is taken too, so Out starts at In instead of 0. Classic use: *Noise → Sample & Hold*, triggered by an LFO's Cycle, into a filter cutoff for random stepped filter movement.

#### Random Generator (type 524E4447)

Random values at a set rate within a range, stepped or smoothly gliding.

Inputs:

Outputs:

Good for organic movement: slow random drift on a pad's filter, random panning, or random pitch for analog-style instability (small ranges into a Multiply on the pitch).

#### Slew Limiter (type 534C4557)

Limits how fast a signal can change: glide, smoothing, and shaped envelopes.

Inputs:

Outputs:

Separate rise and fall make it useful on gates too: a gate through a Slew Limiter is a quick attack/release envelope. Each voice starts from its input's first value, so it can't glide from the previous note's pitch: portamento isn't possible yet.

#### Envelope Follower (type 454E5646)

Turns an audio signal's loudness into a control signal.

Inputs:

Outputs:

Use it for auto-wah (level into a filter cutoff), ducking (inverted level into a gain), or to make one sound's dynamics drive another.

### Filters

Tone shaping: lowpass, highpass, resonant, vowel, comb and EQ.

#### Filter (type 53564620)

State-variable filter with simultaneous lowpass, bandpass and highpass outputs.

Inputs:

Outputs:

A zero-delay-feedback (TPT) state-variable filter, stable under fast modulation. For more modes and drive use the Multimode Filter; for a classic analog sound, the Ladder Filter.

Note that In is not a signal-only input: when unconnected it becomes a parameter (a constant), which is rarely useful.

#### Ladder Filter (type 4C414452)

A Moog-style 4-pole transistor ladder filter with drive and self-oscillation.

Inputs:

Outputs:

Each of the four stages saturates like the transistors of the analog circuit, and the whole loop is solved without the usual one-sample delay, so resonance stays in tune up to high cutoffs. As in the original, turning up resonance thins the bass in the lowpass modes, and self-oscillation is fairly quiet (about 0.1). It isn't oversampled, so extreme drive near the top of the range can alias slightly.

This is the filter for acid basslines (high resonance, snappy envelope), warm pads and leads.

#### Comb Filter (type 434F4D42)

A tuned feedback comb: metallic resonances, flanging and physical-modelling tones.

Inputs:

Outputs:

Delay changes made with the knob glide over 5 ms instead of clicking; a connected signal is followed exactly, so it can be swept by an LFO. With feedback close to ±0.99 a resonance can be up to 100 times louder than the input, so follow it with a gain stage if needed.

#### Formant Filter (type 46524D54)

Five-band vowel filter that morphs continuously between A, E, I, O and U.

Inputs:

Outputs:

Uses the first five formants of a tenor voice. Because of the vowel order, a sweep from A to U passes through E, I and O. For a direct "u-a" movement, use band-passes swept together instead, as the dubstep growl samples do. Broadband input comes out quieter, because only the formant regions pass.

#### Multimode Filter (type 4D4D464C)

State-variable filter with six selectable modes, drive, and all outputs at once.

Inputs:

Outputs:

All outputs come from one filter, so using several of them costs nothing extra.

#### Parametric EQ (type 50455120)

One EQ band (peak, shelves, pass filters, notch) that stays smooth when modulated.

Inputs:

Outputs:

It stays clean while Frequency, Gain or Q are modulated, so it doubles as a sweepable resonant filter: a Peak band with high Gain and Q swept by an LFO makes a vowel-like formant. The pass filters are 12 dB/octave; chain two for 24.

### Distortion

Nonlinear processing. Every distortion node except the Bitcrusher runs at twice the sample rate with anti-aliasing (63 samples of latency); see [Sound quality and latency](concepts/quality.md).

#### Saturation (type 53415455)

Drive into one of six saturation curves, alias-free.

Inputs:

Outputs:

Small signals pass at unity for every curve, so Drive sets how hard you push into it. See [Anti-aliasing](concepts/quality.md) for how the distortion nodes stay clean.

#### Waveshaper (type 57534850)

Transfer-curve distortion with four morphing curve families, or your own curve.

Inputs:

Outputs:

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

Outputs:

Unlike clipping, folding keeps adding harmonics as you push harder, so sweeping Fold Amount with an envelope gives an animated brightness. At Fold Amount 0, signals below full scale pass through unchanged.

#### Bitcrusher (type 42435253)

Lo-fi bit-depth and sample-rate reduction.

Inputs:

Outputs:

The aliasing is the point here, so this node is deliberately not oversampled. Because the rate is set in Hz, it sounds the same at any host sample rate.

#### Ring Modulator (type 52494E47)

Multiplies two audio signals: sum and difference tones, metallic and bell-like.

Inputs:

Outputs:

Two sines at 1000 Hz and 300 Hz become 700 Hz and 1300 Hz; the originals disappear. It's computed at twice the sample rate, so sum frequencies above Nyquist don't fold back.

#### Frequency Shifter (type 46534846)

Shifts every frequency by the same number of Hz (not a pitch shifter).

Inputs:

Outputs:

Every partial moves by the same amount, so harmonic sounds become inharmonic: small shifts (1-10 Hz) give phasing and beating, large ones are metallic and robotic. It uses a Hilbert transformer for single-sideband modulation; the unwanted sideband is at least 44 dB down from 100 Hz to 15 kHz. No latency.

#### Rectifier (type 52454354)

Full- or half-wave rectification for audio: octave-up and gritty tones.

Inputs:

Outputs:

For control signals where the DC matters, use the Audio Rectifier (Utility) instead.

#### Dynamic Distortion (type 44445354)

A distortion whose character morphs with one control, for moving bass timbres.

Inputs:

Outputs:

The curves crossfade smoothly, so fast modulation stays clean. At Modulation 0 it is identical to Saturation's Tanh curve.

### Effects

Time-based effects and dynamics. Most belong in the global section, after Voice Mix, so they run once for all voices.

#### Delay (type 444C4159)

Echo with feedback, damping and smooth, modulatable delay time.

Inputs:

Outputs:

Turning the Time knob glides over 50 ms, like a tape delay, instead of clicking. A connected signal (for example a slow LFO) is followed exactly, which gives chorus-like warble. Memory is reserved for 4 seconds, so put long delays in the global section rather than per voice. For stereo ping-pong, use two Delays with different times on the left and right channels.

#### Chorus (type 43484F52)

Classic chorus from modulated delay voices, mono in, stereo out.

Inputs:

Outputs:

At high Rate and low Depth it imitates a rotary speaker; at low Rate and moderate Depth, a classic ensemble.

#### Flanger (type 464C4E47)

The jet-swoosh comb sweep of a short modulated delay with feedback.

Inputs:

Outputs:

Works best on bright, sustained sounds: noise, pads, distorted leads, drums.

#### Phaser (type 50484153)

A chain of all-pass filters swept by an LFO: soft, swirling notches.

Inputs:

Outputs:

Slow phasing (0.1-0.3 Hz) on a Reese bass or pad adds slow movement without changing the tone much.

#### Reverb (type 52565242)

Smooth stereo algorithmic reverb (an 8-line feedback delay network).

Inputs:

Outputs:

The input is diffused by four all-pass filters, then circulates through eight slowly modulated delay lines mixed by a lossless matrix, for a dense tail without metallic ringing. Always put it in the global section; per voice it would cost sixteen reverbs. Decay and Damping update once per block.

#### Compressor (type 434F4D50)

Stereo-linked feed-forward compressor with soft knee, peak or RMS detection and sidechain.

Inputs:

Outputs:

Attack and Release update once per block.

#### Limiter (type 4C494D54)

Lookahead brickwall limiter: no sample ever exceeds the ceiling.

Inputs:

Outputs:

It looks 3 ms ahead and moves the gain smoothly, so peaks are caught without clicks. This adds latency: 143 samples at 48 kHz. It limits sample peaks; peaks between samples can still exceed the ceiling slightly after digital-to-analog conversion, so leave -0.3 to -1 dB. End the global section of every loud patch with one.

#### Multiband Compressor (type 4D424350)

OTT-style three-band upward and downward compressor, for the dense "in your face" texture of modern bass.

Inputs:

Outputs:

Each band is compressed down at 6:1 above -24 dB and lifted at 3:1 below -36 dB, by up to 24 dB. Nothing below -80 dB is lifted, so silence stays silent. Heavy settings squash a full-scale sound by about 20 dB, so use Output Gain as make-up (around +12 to +18 dB), as with Xfer's OTT. No latency. The bass samples use it on the growl layer, not on the sub.

### Math and logic

Arithmetic, mapping and logic for building modulation. Every pin carries a plain number, so these work on audio and control signals alike.

#### Add (type 41444420)

Adds two signals: A + B.

Inputs:

Outputs:

Use it to mix two audio signals, or to add an offset to a control signal (for example a base cutoff plus an envelope).

#### Multiply (type 4D554C20)

Multiplies two signals: A x B.

Inputs:

Outputs:

The most-used utility in modular patching: a VCA (audio x envelope), modulation depth (LFO x amount), velocity sensitivity (envelope x velocity), and pitch ratios (Pitch x 2 = an octave up, x 1.005 = slightly detuned).

#### Scale Offset (type 53434F46)

In x Scale + Offset: maps a signal into a new range.

Inputs:

Outputs:

The standard way to turn a 0-to-1 modulator into a parameter range. A filter envelope from 300 Hz to 5 kHz is *ADSR → Scale Offset (Scale 4700, Offset 300) → Cutoff*. A unipolar LFO into a vowel from 1 to 3 is Scale 2, Offset 1.

#### Constant (type 434E5354)

Outputs a fixed value you can automate.

Inputs:

Outputs:

Handy when one parameter should drive several inputs at once: connect the Constant to all of them, then automate the single Value.

#### Note To Freq (type 4E324620)

Converts a MIDI note number (plus a semitone offset) to a frequency in Hz.

Inputs:

Outputs:

Connect Voice Input / Note to transpose an oscillator by intervals (Semitones 7 = a fifth up), or a Constant for a fixed drone pitch.

#### Attenuverter (type 41544E56)

In x Amount + Offset, with Amount from -1 to 1: scale, invert and offset a modulator.

Inputs:

Outputs:

The same maths as Scale Offset, with knob ranges suited to modulation depth. Use it between a modulator and its destination to dial in how much and in which direction.

#### Min / Max (type 4D4E4D58)

The smaller and the larger of two signals.

Inputs:

Outputs:

Max with 0 is a half-wave rectifier; Min and Max together build clipping and logic.

#### Clamp (type 434C4D50)

Keeps a signal between two limits.

Inputs:

Outputs:

Use it to keep modulation within safe ranges, for example a cutoff that must never go below 50 Hz.

#### Divide (type 44495620)

Divides two signals: A / B.

Inputs:

Outputs:

Turns a frequency into a period: *Constant (1000) → A*, *Voice Input / Pitch → B* gives the period in milliseconds, which tunes a Comb Filter or a Delay to the note.

#### Absolute (type 41425320)

The absolute value: |In|.

Inputs:

Outputs:

For audio use the Rectifier (Distortion), which is alias-free and removes the DC.

#### Invert (type 494E5620)

Flips the sign: -In.

Inputs:

Outputs:

To flip a unipolar 0-to-1 signal into 1-to-0 instead, use Scale Offset with Scale -1 and Offset 1.

#### Quantizer (type 514E545A)

Rounds a signal to steps of 1 / Divisions.

Inputs:

Outputs:

On Voice Input / Note (or any value in semitones) with 1 division it snaps to whole semitones; with an LFO it creates stepped, staircase modulation.

#### Comparator (type 434D5052)

A gate that is on while A is greater than B.

Inputs:

Outputs:

Turn an LFO into a rhythmic gate (*LFO → Comparator → ADSR Gate*), or use B as a moving threshold.

#### Gate (type 47415445)

Turns any signal into a clean gate, with hysteresis against chatter.

Inputs:

Outputs:

A Schmitt trigger. Use it to derive gates from envelopes, LFOs or audio levels (with an Envelope Follower).

#### Trigger (type 54524947)

A one-sample trigger each time a signal crosses a threshold upward.

Inputs:

Outputs:

Uses the same Schmitt trigger as Gate. Feed it to LFO Reset, Sample & Hold or Sample Player Trigger.

### Utilities

Mixing, stereo tools, gain and clean-up.

#### Soft Clipper (type 53434C50)

Transparent below a threshold, then rounds peaks off smoothly up to 0 dBFS.

Inputs:

Outputs:

Put it before a Limiter at the end of a loud patch: it shaves peaks with a little warmth so the limiter works less. Like the distortion nodes it runs at 2x with anti-aliasing, adding 63 samples of latency.

#### Mixer 4 (type 4D495834)

Four-channel mixer with level and pan per channel and a master level.

Inputs:

Outputs:

Each channel is mono. Panning uses a balance law: at the centre the channel reaches both sides at full level, and panning turns down the opposite side. Put a stereo source on two channels panned hard left and right. Levels, pans and the master are smoothed over 10 ms. Chain mixers for more channels, or use Mixer 8.

#### Mixer 8 (type 4D495838)

Eight-channel mixer with level and pan per channel and a master level.

Inputs:

Outputs:

The same as Mixer 4 with eight channels.

#### Panner (type 50414E20)

Places a mono signal in the stereo field.

Inputs:

Outputs:

Modulate Pan with an LFO for auto-pan.

#### Crossfader (type 58464144)

Blends between two signals.

Inputs:

Outputs:

Exactly A at Mix 0 and exactly B at Mix 1.

#### Stereo Width (type 57494445)

Narrows or widens a stereo signal (mid/side).

Inputs:

Outputs:

Widening boosts the side signal: check the result in mono, and keep bass narrow.

#### Mid-Side Encoder (type 4D53454E)

Converts left/right into mid (the sum) and side (the difference).

Inputs:

Outputs:

Process mid and side separately (for example distort only the mid, or high-pass the side), then decode with the Mid-Side Decoder.

#### Mid-Side Decoder (type 4D534445)

Converts mid and side back into left and right.

Inputs:

Outputs:

The exact inverse of the Mid-Side Encoder.

#### DC Blocker (type 4443424C)

Removes DC offset (5 Hz high-pass).

Inputs:

Outputs:

Use it after anything that can shift a wave's average: pulse waves with modulated width, asymmetric distortion, rectification, offsets.

#### High-pass DC Filter (type 48504443)

A clean 12 dB/octave high-pass for cleaning up the low end.

Inputs:

Outputs:

A Butterworth high-pass, flat above the cutoff. Use it to remove rumble, or to keep a bass's mid layer out of the sub's range (two in series give 24 dB/octave).

#### Stereo Balance (type 42414C4E)

Shifts a stereo signal left or right.

Inputs:

Outputs:

Turns down the opposite channel linearly; the centre is unity.

#### Utility Gain (type 4741494E)

A smoothed gain stage in dB.

Inputs:

Outputs:

Use one at the start of a global chain to make headroom for several voices, or to trim layers. Changes are smoothed over 5 ms.

#### Audio Rectifier (type 41524543)

Rectification that keeps the DC: for envelopes and control signals.

Inputs:

Outputs:

Not oversampled and not DC-blocked, so it's meant for control use: rectify audio and smooth it to make an envelope, or fold an LFO. For an audio effect use the Rectifier (Distortion).
