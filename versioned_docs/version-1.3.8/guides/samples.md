# The sample projects

MiniSynth comes with a `samples` folder of over sixty finished instruments, sorted into folders by what they are: basses, leads, keys, pads, strings, winds and so on. Open one with **File > Open...** (**File > Open Synth...** in the plugin), or add it to the project you have open with **File > Import > Synth...** (it joins the **Synths** tab), and take it apart: each shows a different way to build a synth from nodes. They're all polyphonic, with per-note sound design before *Voice Output* and shared effects after *Voice Mix*.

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
| `songs` | A whole song as a project, its instruments in `songs/synths` (app and MiniSynth Player) |

They're all about as loud as each other (a single note at velocity 0.8 is about -16 dB; the song's synths in `songs/synths` are balanced for the song instead), so you can switch between them without touching the volume; each has a **Volume** control (**Master Vol** in `ai`) under *Output* (*General* in `drum_kit`). All of them except the drawbar organ and `entropy_drone` play louder the harder you play, and sound at their set level at velocity 0.8: plucked, struck and keyboard sounds by about 9 dB from soft to hard, the rest more gently. The **mod wheel** adds vibrato to the leads, the bowed strings and the winds.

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
| `male_choir` | A small unison ensemble through the Formant Filter on "A", with breath and vibrato. Turn or automate its **Vowel** control (0 A, 1 E, 2 I, 3 O, 4 U) to make it sing other vowels. |
| `female_choir` | The same with formants shifted up 4 semitones and an "O" vowel. |
| `talkbox_lead` | A synth lead "spoken" through the vowel filter: every note says "wah" (U opening to A). |

### Electric guitar (`samples/guitar`)

The strings play per voice, but the pedal, amp and cabinet are in the global section, so a chord distorts together the way it does through a real amp.

| Preset | How it's made |
|---|---|
| `rock_crunch_guitar` | Plucked String with a bridge pickup peak, into a mid-boost pedal (asymmetric clipping), a tanh amp, and a cabinet (low and high cuts, a 2.2 kHz presence peak). Playing harder drives the amp harder; Volume is after the amp, so it doesn't change the distortion (Drive does). |
| `metal_high_gain_guitar` | More gain, a tighter low cut before the pedal, scooped mids. Release mutes each note quickly, for palm-muted riffs. |

### Drums (`samples/drums`)

Every drum on its own (any key plays it, louder with velocity), plus `drum_kit`, which has them all on the General MIDI notes. In the app, pick **Drum Kit** on the [transport bar](../getting-started/tour.md#drum-kit) to play it on a kit:

| Note | Drum | How it's made |
|---|---|---|
| 35, 36 (C1) | `kick` | A sine falling from 168 Hz to 48 Hz in 45 ms, a click, light saturation |
| 37 | `rimshot` | A short 1.7 kHz tone and a click. In `drum_kit`, 37 is the side stick (as in General MIDI): a woody knock, tones from 480 Hz to 3.9 kHz over a 210 Hz body, and a click |
| 40 | rimshot | Only in the kit, where e-drum kits and drum libraries put the snare's rimshot: the snare hit hard (its body and wires), the rim's crack, and the hoop ringing (930 Hz to 3.7 kHz), through harder saturation |
| 38 (D1) | `snare` | Two pitched tones (185 and 330 Hz) and high-passed noise for the wires |
| 39 | `clap` | Band-passed noise in three quick bursts, then a tail |
| 41, 45, 48 | `low_tom`, `mid_tom`, `high_tom` | Sines with a pitch drop, at 95, 135 and 185 Hz. In `drum_kit`, the mid and high toms (45, 48) are built from recordings of real ones (see below) |
| 43 | high floor tom | Only in the kit: a second floor tom at 112 Hz, built as the mid and high toms are |
| 42 (F#1) | `closed_hihat` | Six square waves at inharmonic frequencies (the classic analog drum machine metal), band- and high-passed, 50 ms |
| 44 | pedal hi-hat | Only in the kit: the plates closing under the foot, a soft chick with no stick |
| 46 (A#1) | `open_hihat` | The same metal, 450 ms |
| 49 (C#2) | `crash` | Higher metal plus noise, a 2.2-second decay |
| 51, 53, 59 | ride | Three zones (only in the kit): the bow (51), the bell (53) and the edge (59) |
| 56 | cowbell | Only in the kit, from a [recording of a real one](https://commons.wikimedia.org/wiki/File:Cowbell.ogg): its main tone, a close pair of partials (630 and 683 Hz) beating against each other (the nasal clank), dies within about 0.15 s; two higher ones (1266 and 1740 Hz) ring a little longer; partials from 2 to 6 kHz flash with the hit, brighter the harder it is; and the stick's click |
| 88, 89, 90 | ride 2 | Only in the kit: a second, bigger and darker ride, with its bow (88), bell (89) and edge (90). General MIDI has no notes for it, so they're past General MIDI 2's last drum (87) |

In `drum_kit`, the cymbals (the hi-hats, the crash and the ride's three zones) are built from measurements of real ones: recordings from the [University of Iowa Musical Instrument Samples](https://theremin.music.uiowa.edu/MIS.html) (a 21" ride struck on the bow, the bell and the shoulder, an 18" crash, and hi-hats). Each has three parts:

- **Its partials**: the strongest frequencies in the recording, as sines at their measured levels, in two groups: those that ring on, and those that die first (on the ride bow, the high ping over a low cluster that rings for seconds).
- **The wash**: metal (two clusters of square waves, ring-modulated) and noise, through a lowpass that closes as it decays, so it gets darker over time at the rate the recording does, and a highpass.
- **The stick**: a short burst of high noise.

Each one's decay and brightness over time were tuned against its recording. The hi-hats are almost all noise above 5 kHz, the crash darkens from about 6 kHz to 1.5 kHz over two seconds, the ride's bell is a tonal cluster around 3 kHz, and its edge swells for half a second before it decays. Two were then tuned by ear: the open hi-hat is brighter than its recording (a foot splash), as one struck with the stick is, and the ride's bow has the crash's wash over its own low partials, which ring on for seconds after. Velocity sets their level.

The mid, high and high floor toms (45, 48 and 43) are built the same way, from recordings of rack toms on Wikimedia Commons ([8"](https://commons.wikimedia.org/wiki/File:Tom_drum_8_inch.ogg), [12"](https://commons.wikimedia.org/wiki/File:Tom_12_inch.ogg), [mid](https://commons.wikimedia.org/wiki/File:Tom_Medio.ogg) and [high](https://commons.wikimedia.org/wiki/File:Tom_Agudo.ogg)). What makes a tom sound like a drum rather than a tone is its head: a struck skin rings at several frequencies that aren't harmonics. Each tom has:

- **Its partials**: the fundamental; a strong pair at about 1.5 and 1.7 times it, 10 dB below; and seven weaker ones up to 6 times it. Each group fades at its measured rate, the higher ones faster, so a hit starts bright and ends round.
- **The pitch drop**: about 7% (the recordings drop 5-9%), sinking over half a second, not the quick sweep of a drum machine's tom.
- **The impact**: as the stick hits, the head's pitch jumps to about 1.7 times and falls back within 10-15 ms, as in the recordings. It's a kick's sweep, but so short that it's heard as the thump of the hit rather than as a pitch.
- **The stick**: a short burst of noise around 1.5 kHz.

Velocity sets how far the pitch drops (both drops) and how bright a hit is, as well as its level, so soft hits are rounder as on a real tom. On the floor tom (41), velocity sets how far the pitch drops too.

The hi-hat is one instrument with a pedal, **CC 4** (the foot controller, as e-drum kits and drum libraries send it: 0 open, 127 closed), read by a [MIDI Controls](../nodes/io.md#midi-controls) node. The pedal sets how long the open hi-hat (46) rings, live: all of it when it's up (or when nothing sends CC 4), shorter as it closes, choked when it's down. So pressing it while the hi-hat rings closes it, as a foot would. The closed hi-hat (42) and the pedal (44) are short either way. The single `closed_hihat`, `open_hihat` and `crash` above are the simpler originals.

The second ride is the first one made bigger: its partials about two semitones lower, and its wash darker, ringing a fifth longer.

The kit's controls are in five groups, each starting at the sound described above:

| Group | Controls |
|---|---|
| General | Volume, Reverb |
| Kick | Kick Tune, Kick Decay (how long its boom lasts), Kick Drive (its saturation), Kick Level |
| Snares | Snare Tune, Snare Decay (how long the wires rattle), Snare Level, Rim Level (the rimshot and the side stick), Clap Rate (the speed of its bursts), Clap Level, Cowbell Tune, Cowbell Level |
| Toms | A tune for each of the four toms, Tom Decay, Tom Level |
| Cymbals | Hi-hat Level, Hi-hat Open (how long an open hi-hat rings), Crash Level, Crash Decay, Ride Level, Ride 2 Level, Ride Decay (both rides), Cymbal Brightness (the wash darker or brighter, 1.5 octaves either way) |

Tunes are in semitones (±12) and move the whole drum, its pitch drops included; decays go from 25% to 400% of the sound's own; levels are in dB. All of them are automatable in a DAW.

The kit selects each drum with *Comparator* nodes on the note number, which is also a good example of building key-split instruments.

## Tracks (`samples/tracks`)

[Tracks](../getting-started/tour.md#transport-app-only) to open with **File > Open...** in the app, in a folder for each genre. Each opens with the synth it was recorded on, so it plays as it is; click another synth on the **Synths** tab to hear the selected layer on it (its knob moves follow controls of the same name). Each keeps the tempo it was written for (opening one sets the transport bar to it), its key, and names for its layers. **File > Import > Track...** puts one in the project you have open.

Between them they show what a track can hold besides notes: knob moves, pitch bends, the mod wheel and the sustain pedal, parts on several layers, time signatures other than 4/4, notes off the grid (Quantize off), and tracks that play once instead of looping. Quantize is 1/16 and Loop is on unless a table says otherwise.

### Drums (`tracks/drums`)

Two-bar loops on one layer, on `drum_kit`, so they show on the [step grid](../getting-started/tour.md#steps) for you to change while they play. Mute or solo single drums with the grid's **M** and **S**, or build on a loop in another [layer](../getting-started/tour.md#layers).

| Track | What it is | BPM |
|---|---|---|
| `half_time` | Kick, hi-hats on the eighths, and the snare and clap on beat 3 (Quantize 1/8) | 120 |
| `boom_bap` | A dusty 90s hip hop beat: heavy kick, cracking snare with ghost notes, an open hat to turn it round; knob moves give the kick a longer boom and tune the snare down | 90 |
| `suspicious_drumloop` | A slow, laid-back groove that sounds oddly familiar. Any resemblance is purely coincidental | 90 |
| `bossa_nova` | The bossa clave on the side stick, the kick's gentle pulse, soft hi-hats and the pedal on 2 and 4 | 130 |
| `shuffle_blues_drums` | A blues shuffle in 12/8: ride and hi-hat pedal on the triplet swing, ghost snares, a tom fill (Quantize 1/8) | 120 |
| `drum_and_bass` | A two-step: the kick on 1 and the "and" of 3, the snare on 2 and 4, ghost snares and busy hats | 174 |
| `drum_roll` | Snare 16ths swelling over two bars into a tom fill, landing on the crash as it comes round | 120 |

### Electronic (`tracks/electronic`)

| Track | Synth | What it is | BPM |
|---|---|---|---|
| `house_stabs` | `house_chord_stab` | Off-beat Fm7 and Eb7 stabs with a push into each bar; **Decay** opens over two bars and closes again | 124 |
| `acid_line` | `techno_acid_bass` | A 16th-note acid line in A with accents and octave jumps; **Drive** turns up over the first bar, and **Delay** opens in the second | 130 |
| `trance_arp` | `trance_supersaw_lead` | A 16th arpeggio over Am, F, C and G, with held chords on layer 2; **Detune** widens over the four bars and **Reverb** grows at the end | 138 |
| `dubstep_wobble` | `dubstep_deep_wobble` | Half time: the wobble starts again with every note, so the notes' rhythm is the wobble's; **Cutoff**, **Wavetable** and **Resonance** change the growl | 140 |
| `dnb_reese_roller` | `dnb_reese_bass` | A rolling reese line in E minor; **Cutoff** opens over three bars and the **Phaser** swirls deeper | 174 |
| `synthwave_drive` | `synthwave_brass_lead` | A brassy lead over F, G, Am and Em chords (layer 2), bending up into the high note, the mod wheel on the long notes, **Chorus** widening | 100 |
| `clockwork_sequence` | `neural_pulse_clockwork` | IDM in 5/4: a seven-note figure going round against the bar's ten eighths, so it lands differently every bar, over a 3+2 pulse on layer 2; **Filter Cutoff** opens and **Comb Feedback** flips | 110 |

### Hip hop (`tracks/hip_hop`)

| Track | Synth | What it is | BPM |
|---|---|---|---|
| `lofi_guitar` | `classical_guitar` | Lazy, swung strums of Cmaj7, Am7, Dm7 and G7, played loose (Quantize off), the tone turned dark with **Brightness** | 80 |
| `talkbox_hook` | `talkbox_lead` | A West coast funk hook over Cm7 to F7, sliding up into notes and falling off them (pitch bends); **Drive** up in the second half | 92 |
| `trap_808` | `trap_808_bass` | A half-time 808 line with a triplet roll, and pitch bends gliding between notes; **Drive** up in the second bar (Quantize 1/32) | 145 |

### Jazz and soul (`tracks/jazz_soul`)

| Track | Synth | What it is | BPM |
|---|---|---|---|
| `sax_ballad` | `alto_sax` | A late-night ballad in E flat played freely (Quantize off): scoops up into notes, mod-wheel vibrato on the long ones, a fall off the last; plays once | 66 |
| `neo_soul_keys` | `pop_fm_electric_piano` | Dm9, G13, Cmaj9 and A7b9, held on the sustain pedal (CC 64), and an answering line on layer 2; **Chorus** deepens in the second half | 85 |
| `walking_bass` | `pizzicato` | A walking line through Gm7, C7, Fmaj7 and D7, a note a beat with chromatic steps into each chord and a triplet skip (Quantize off) | 140 |

### Orchestral (`tracks/orchestral`)

| Track | Synth | What it is | BPM |
|---|---|---|---|
| `cello_lament` | `cello` | A slow tune in D minor played freely (Quantize off): it bends up into its first note, the mod wheel swells the vibrato on the long notes, and **Reverb** grows on the last; plays once | 60 |
| `brass_fanfare` | `trumpet` | A fanfare in C for three trumpets, one on each layer: the tune, a third under it, and the roots (mute or solo them to hear each); plays once | 112 |
| `string_ostinato` | `orchestral_strings` | Film-score 16ths in D minor over held low notes (layer 2); **Attack** turned right down at the start so the 16ths speak, **Cutoff** opening as it builds | 120 |
| `harp_lullaby` | `harp` | A lullaby in 6/8: broken chords in eighths, a tune above on layer 2, **Brightness** opening up halfway (Quantize 1/8) | 100 |
| `bell_peal` | `tubular_bells` | Change ringing on six bells, "plain hunt": every bell once a bar, neighbours swapping each row, back to rounds after twelve bars (6/8, Quantize 1/8) | 90 |

### World (`tracks/world`)

| Track | Synth | What it is | BPM |
|---|---|---|---|
| `balkan_flute` | `flute` | A dance tune in 7/8, counted 2+2+3, accented on each group, with the mod wheel adding vibrato to the held notes | 150 |
| `celtic_jig` | `tin_whistle` | An Irish-style jig in D in 6/8, running eighths with quick grace notes (cuts) before some notes (Quantize off) | 170 |

### Ambient (`tracks/ambient`)

| Track | Synth | What it is | BPM |
|---|---|---|---|
| `choir_drone` | `female_choir` | Slow chords over a held A (layer 2), the **Vowel** moving from "oo" through "ah" and back; plays once (Quantize 1/4) | 60 |
| `ambient_waltz` | `ambient_cinematic_pad` | Eight bars of slow chords in 3/4 over a low D, **Reverb** growing and the **LFO Rate** slowing; plays once (Quantize 1/4) | 66 |
| `wind_chimes_garden` | `wind_chimes` | Pentatonic notes in no fixed rhythm (Quantize off), a few at a time, then a gust of many | 90 |

### Rock (`tracks/rock`)

| Track | Synth | What it is | BPM |
|---|---|---|---|
| `crunch_riff` | `rock_crunch_guitar` | A power-chord riff in E, palm-muted chugs between the open chords, a whole-tone bend at the end, more **Drive** in the second bar | 120 |

## Songs (`samples/songs`)

A whole song, saved as a project, to open with **File > Open...** in the app: press Play and it plays to the end. [MiniSynth Player](player.md) plays it too. Its instruments are linked synth files in `songs/synths`, so you can also open or import each one on its own.

`celtic_pub_session.msp` is an Irish pub session in 6/8 at 170 BPM: the Celtic Jig in D, then a second jig in G for the lift, 136 bars played once. Each instrument is a [layer with a synth of its own](../getting-started/tour.md#layers), so selecting a layer opens its synth in the editor, and you can mute or solo instruments the same way. Quantize is off, for the cuts, rolls and banjo triplets.

| Layer | Synth | How it's made |
|---|---|---|
| 1 | `bodhran` | A goatskin frame drum with a tipper: C2 (36) the open bass stroke, C#2 (37) a mid stroke, D2 (38) a top stroke near the rim. |
| 2 | `guitar` | Six-string acoustic strumming, a chord per key: major chords on their root from D3 to C#4 (50-61), minor chords an octave up (62-73, so E minor is E4). Velocity above 0.7 is a downstroke with the bass string. |
| 3 | `fiddle` | Real violin recordings, one Sample Player per recorded note from D4 to B5, with vibrato only on held notes. The recordings are from the University of Iowa Musical Instrument Samples, built into the synth file, which makes it much bigger than the others. |
| 4 | `whistle` | A D tin whistle, D5 to B6: breath in the bore, a tongued chiff, and vibrato on held notes. |
| 5 | `banjo` | An Irish tenor banjo, D3 to B4: one steel string per note, a plectrum click and a drum-head body. |
| 6 | `accordion` | A B/C button accordion, D4 to B5: three wet-tuned reeds, bellows air and a valve click. |
| 7 | `pipes` | The uilleann pipes' chanter, D4 to B5: one double reed through a conical bore, bag pressure and reed rasp. |
| 8 | `drones` | Three drone reeds (bass, baritone, tenor) at two and four times the key held: D2 (38) gives the usual D drones, held under the tune. |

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
