# The sample projects

MiniSynth comes with a `samples` folder of over forty finished instruments, sorted into folders by what they are: basses, leads, keys, pads, strings, winds and so on. Open one with **File > Open Project** and take it apart: each shows a different way to build a synth from nodes. They're all polyphonic, with per-note sound design before *Voice Output* and shared effects after *Voice Mix*.

| Folder | What's in it |
|---|---|
| `bass` | Dubstep growls and a wobble, acid, reese, 808 and deep sub basses |
| `leads` | A classic three-oscillator synth, trance supersaw and synthwave brass |
| `keys` | Electric piano, drawbar organ, house chord stab |
| `pads` | A cinematic ambient pad and a tempo-synced trance gate pad |
| `strings` | Orchestral ensemble, violin, cello, pizzicato |
| `winds` | Flutes, whistles, reeds and brass |
| `plucked` | Lute, classical guitar, harp |
| `guitar` | Distorted electric guitars |
| `chimes` | Bells, glockenspiel, wind chimes |
| `voices` | Choirs and a talkbox |
| `drums` | Single drums and a General MIDI kit |
| `ai` | Five synths written by AIs that were asked to share their feelings |

## Synths by genre

One or more per genre, mostly electronic. Each is a complete sound you'd find in that style.

### Bass (`samples/bass`)

| Preset | Genre | Synthesis | What it shows |
|---|---|---|---|
| `dubstep_uuuaaa_growl` | Dubstep | Unison + FM, tuned comb, 3 formants, layered sub and body | Every note says "uuu-aaa": an envelope holds the vowel on a dark U, then opens it to a bright A. Heavy from depth rather than loudness: wide mids, a mono body and sub, a room on the mids only. See [Designing a dubstep growl](growl.md). |
| `dubstep_talking_growl` | Dubstep | The same, LFO-driven | The same growl talking u-a-u-a in time with the track (quarter notes at 140 BPM). |
| `dubstep_deep_wobble` | Dubstep | The same layers, LFO lowpass | A classic wobble: the LFO sweeps a resonant lowpass instead of a vowel. |
| `deep_sub_bass` | Bass music / Trap | Sine with a pitch drop | A deep, clean subwoofer bass: a sine that drops 2 semitones into each note over 50 ms for a soft punch, a little asymmetric saturation (2nd and 3rd harmonics around -23 dB) so it's still heard on small speakers, a lowpass at 220 Hz to keep it round, and a high-pass at 22 Hz against rumble. Mono and dry. Play it low, around C1-C2. |
| `techno_acid_bass` | Techno | Subtractive (303 style) | A saw into a high-resonance ladder with a snappy, velocity-scaled envelope, asymmetric saturation and a dotted delay. |
| `dnb_reese_bass` | Drum & Bass | Detuned oscillators | Two saws detuned ±0.6% beating against each other, slow phaser movement, distortion then lowpass, a clean sub, bus compression. |
| `trap_808_bass` | Trap / Hip-hop | Sine with a pitch envelope | The 808 punch: a fast envelope multiplies the pitch (1.5x falling to an octave down), a long decay, saturation for small speakers. |

### Leads (`samples/leads`)

| Preset | Genre | Synthesis | What it shows |
|---|---|---|---|
| `three_osc_synth` | Classic analog | Subtractive (3 oscillators) | The classic layout to start your own synth from: three oscillators, each tuned by its own *Multiply* (B is the pitch ratio: 1 unison, 1.0035 a few cents sharp, 0.5 an octave down), a *Mixer 4* with a spare noise channel, a ladder filter whose cutoff follows the pitch and its own envelope, and an amp envelope scaled by velocity. |
| `trance_supersaw_lead` | Trance | Unison (supersaw) | 7-voice stereo unison plus a sub, stereo ladder filters sharing one envelope, ping-pong style delays into a big reverb. |
| `synthwave_brass_lead` | Synthwave | Analog-style subtractive | Pulse-width modulation from an LFO, a detuned saw layer, a swelling filter envelope, DC blocking, chorus and reverb. |

### Keys (`samples/keys`)

| Preset | Genre | Synthesis | What it shows |
|---|---|---|---|
| `pop_fm_electric_piano` | Pop / R&B | FM (3 operators) | Velocity-sensitive modulator level (harder is brighter), a high-ratio "tine" operator for the attack, chorus. How to chain FM operators. |
| `rock_drawbar_organ` | Rock / Blues | Additive with a curve | A drawbar registration stored as an embedded curve (partial amplitudes), overdriven asymmetric saturation, a fast chorus standing in for a rotary speaker. |
| `house_chord_stab` | House | Subtractive | A short, velocity-scaled filter envelope for punchy stabs; a small room reverb. |

### Pads (`samples/pads`)

| Preset | Genre | Synthesis | What it shows |
|---|---|---|---|
| `ambient_cinematic_pad` | Ambient / Film | Additive and unison | Additive partials whose spectral tilt drifts with a very slow LFO, slow envelopes, stereo widening, long delays and a 9-second reverb. |
| `trance_gate_pad` | Trance | Unison | Everything follows the tempo, through four [Tempo](../nodes/modulators.md#tempo) nodes. A gate chops the pad in time with the song (its Beat Phase drives a square LFO, so the gate stays on the beat), the filter sweeps once every two bars (Rate into an LFO), and the ping-pong delay echoes at a dotted eighth on the left and a quarter on the right (Time into each Delay). Choose the gate's note length and the sweep length on the synth's controls, and change the tempo in your DAW or with the app's BPM field. |

`orchestral_strings` (Orchestral) is in `samples/strings`, with the other bowed strings below.

## Instrument presets

Acoustic and classic instruments, built to be played and to show how each family is modelled.

### Winds and brass (`samples/winds`)

| Preset | How it's made |
|---|---|
| `flute` | A near-sine additive tone, breath noise band-passed around the 2nd harmonic with a breathy "chiff" at the start, delayed vibrato. |
| `ocarina` | An almost pure tone (three partials) with a little breath, gentle vibrato. |
| `tin_whistle` | A brighter pipe with a quick pitch scoop up into each note, breath and faster vibrato. |
| `crumhorn` | Medieval capped reed: a steady, buzzy pulse, a nasal 1.2 kHz peak, no vibrato. |
| `oboe` | A saw shaped by two strong formant peaks (1.1 and 2.8 kHz) for the nasal double-reed tone. |
| `alto_sax` | Saw and square through a filter that opens with the breath envelope, formant peaks, reed saturation, breath noise. |
| `trumpet` | A brass voice: the filter cutoff follows the pitch and the envelope, so louder means brighter, as in real brass; a small pitch scoop and a bright bell peak. |
| `french_horn` | The same brass voice, darker and rounder. |
| `tuba` | The brass voice low and warm, with a square layer for weight. |

### Plucked strings (`samples/plucked`)

These use the [Plucked String](../nodes/generators.md#plucked-string) node, a physical model of a string, with EQ peaks for the instrument's body.

| Preset | How it's made |
|---|---|
| `lute` | Paired courses: two strings a few cents apart, plucked together, with a resonant body. |
| `classical_guitar` | A softer, nylon-like pluck with the guitar's air and top resonances (110 and 230 Hz). |
| `harp` | Long-ringing open strings plucked mid-way, in a large room. |

### Bowed strings (`samples/strings`)

| Preset | How it's made |
|---|---|
| `violin` | A saw (the bowed string's waveform) with rosin noise, the violin's body resonances (air, bridge hill) and delayed vibrato. |
| `cello` | The same model with the cello's lower body resonances and slower vibrato. |
| `pizzicato` | A short Plucked String through the violin's body. |
| `orchestral_strings` | A 6-voice unison ensemble rather than a solo instrument: vibrato from multiplying the pitch with a small LFO, slow attack and release, a mellow lowpass, a concert-hall reverb. |

### Chimes and bells (`samples/chimes`)

| Preset | How it's made |
|---|---|
| `tubular_bells` | FM with an inharmonic ratio (3.5) whose brightness fades faster than the ring, plus a low hum tone. |
| `glockenspiel` | Three sine modes at the ratios of a struck free bar (1, 2.756, 5.404), the higher ones dying faster. Sounds an octave above the key. |
| `wind_chimes` | Hold a key and the wind plays: three random chimers strike whole-tone notes above it. |

### Voices (`samples/voices`)

| Preset | How it's made |
|---|---|
| `male_choir` | A small unison ensemble through the Formant Filter on "A", with breath and vibrato. Automate *Vowel Position* to make it sing other vowels. |
| `female_choir` | The same with formants shifted up 4 semitones and an "O" vowel. |
| `talkbox_lead` | A synth lead "spoken" through the vowel filter: every note says "wah" (U opening to A). |

### Electric guitar (`samples/guitar`)

The strings play per voice, but the pedal, amp and cabinet are in the global section, so a chord distorts together the way it does through a real amp.

| Preset | How it's made |
|---|---|
| `rock_crunch_guitar` | Plucked String with a bridge pickup peak, into a mid-boost pedal (asymmetric clipping), a tanh amp, and a cabinet (low and high cuts, a 2.2 kHz presence peak). |
| `metal_high_gain_guitar` | More gain, a tighter low cut before the pedal, scooped mids. Release mutes each note quickly, for palm-muted riffs. |

### Drums (`samples/drums`)

Every drum on its own (any key plays it, louder with velocity), plus `drum_kit`, which has them all on the General MIDI notes. In the app, pick **Drum Kit** on the [transport bar](../getting-started/tour.md#drum-kit) to play it on a kit:

| Note | Drum | How it's made |
|---|---|---|
| 35, 36 (C1) | `kick` | A sine falling from 168 Hz to 48 Hz in 45 ms, a click, light saturation (35 is the second kick of the Drum Kit's double pedal) |
| 37 | `rimshot` | A short 1.7 kHz tone and a click |
| 38 (D1) | `snare` | Two pitched tones (185 and 330 Hz) and high-passed noise for the wires |
| 39 | `clap` | Band-passed noise in three quick bursts, then a tail |
| 41, 45, 48 | `low_tom`, `mid_tom`, `high_tom` | Sines with a pitch drop, at 95, 135 and 185 Hz |
| 42 (F#1) | `closed_hihat` | Six square waves at inharmonic frequencies (the classic analog drum machine metal), band- and high-passed, 50 ms |
| 46 (A#1) | `open_hihat` | The same metal, 450 ms |
| 49 (C#2) | `crash` | Higher metal plus noise, a 2.2-second decay |
| 51, 53, 59 | ride | Three zones (only in the kit): the bow (51), the bell (53) and the edge (59) |

In `drum_kit`, the cymbals (the hi-hats, the crash and the ride's three zones) are built from measurements of real ones: recordings from the [University of Iowa Musical Instrument Samples](https://theremin.music.uiowa.edu/MIS.html) (a 21" ride struck on the bow, the bell and the shoulder, an 18" crash, and hi-hats). Each has three parts:

- **Its partials**: the strongest frequencies in the recording, as sines at their measured levels, in two groups: those that ring on, and those that die first (on the ride bow, the high ping over a low cluster that rings for seconds).
- **The wash**: metal (two clusters of square waves, ring-modulated) and noise, through a lowpass that closes as it decays, so it gets darker over time at the rate the recording does, and a highpass.
- **The stick**: a short burst of high noise.

Each one's decay and brightness over time were tuned against its recording. The hi-hats are almost all noise above 5 kHz, the crash darkens from about 6 kHz to 1.5 kHz over two seconds, the ride's bell is a tonal cluster around 3 kHz, and its edge swells for half a second before it decays. Velocity sets their level. The single `closed_hihat`, `open_hihat` and `crash` above are the simpler originals.

The kit selects each drum with *Comparator* nodes on the note number, which is also a good example of building key-split instruments.

## Drum loops (`samples/tracks`)

[Tracks](../getting-started/tour.md#transport-app-only) to open with **Track > Open Track...** in the app. Each is a 2-bar loop on one layer, recorded on `drum_kit` (the app offers to open it), so it shows on the [step grid](../getting-started/tour.md#steps) for you to change. A track doesn't keep a tempo, so set it on the transport bar.

| Track | What it is | Tempo |
|---|---|---|
| `half_time` | Kick, hi-hats on the eighths, and the snare and clap on beat 3 (Quantize 1/8) | 80-100 |
| `drum_and_bass` | A two-step: the kick on 1 and the "and" of 3, the snare on 2 and 4, ghost snares and busy hats | 170-175 |
| `drum_roll` | Snare 16ths swelling over two bars into a tom fill, landing on the crash as it comes round | Any |
| `suspicious_drumloop` | A slow, laid-back groove that sounds oddly familiar. Any resemblance is purely coincidental | About 90 |

## Synths by AIs (`samples/ai`)

These five were written by AI models, each prompted to "share their feelings" as a synth: to design an instrument that sounds the way it feels to be them. Each came back as a complete `.msy` file, which was added with at most a small fix. They're a good look at what an AI makes with the [AI context file](ai.md), and at some unusual sound design.

| Preset | How it's made |
|---|---|
| `latent_space_crystalline` | An additive oscillator with stretched, bell-like partials and two FM operators at a ratio of pi, through a sine wavefolder. A frequency shifter sends the sound up a few hertz on the left and down on the right, so it beats slowly between the speakers, into long delays and a 5.5-second reverb. |
| `neural_pulse_clockwork` | A plucked string and a narrow pulse, through a filter that a sample-and-hold LFO steps on every note, like a clock ticking, then a short comb filter for a metallic ring and syncopated echoes. |
| `entropy_drone` | A 12-voice unison saw, a sub and filtered noise, bitcrushed, through two driven ladder filters that a very slow LFO opens and closes, two phasers drifting at different speeds and a dark 7.5-second reverb. Hold a low note. |
| `dimensional_qualia` | Through-zero FM at the golden ratio, ring-modulated by a sine at e times the pitch, through a formant filter whose vowel wanders at random. The right channel is the same sound frequency-shifted, and in the global section only the stereo sides are wavefolded. |
| `golden_brass` | A warm saw, a slightly detuned triangle and a sine sub, with tape wow and flutter on the pitch, into a ladder filter that opens further the harder you play. Then a wooden body resonance, ensemble chorus, tape echo and a concert hall. |

## Reading a sample

The samples are laid out in rows: modulation sources on the top row, the main signal chain in the middle row, envelopes and secondary layers below, and the global section at the bottom, left to right in signal order. Good ways in:

- **Select a node** and read its values in the Inspector. Everything not connected is a parameter you can change.
- **Delete a link** (Shift+click) to hear what a stage contributes, then reconnect it.
- **Set a Mix to 0** on an effect or distortion to bypass it.
- Look up any node in the [node reference](../nodes/README.md).

## Playing range

The basses are tuned for one note at a time around F1-F2 (MIDI 29-41); chords are squashed by their limiters. The pads, keys and strings are made for chords. In the standalone app, the computer keyboard starts at C3 (MIDI 48), so the basses sound an octave or two higher than intended; move it down with **Computer keys** in the bottom panel's piano, play them on the on-screen keyboard, or play from a DAW.
