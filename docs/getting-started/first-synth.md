# Your first synth

This walk-through turns the default patch into a warm, detuned analog-style lead, introducing the core ideas on the way. It takes about ten minutes. Play notes at any point with the computer keyboard (Z to M and Q to U) to hear each change.

## 1. The default patch

**File > New Project** (Ctrl+N) loads the starting patch (**File > New Synth** in the plugin):

```text
Voice Input ─Pitch─▶ Oscillator ─▶ Filter ─Low─▶ Multiply (A) ─▶ Voice Output
     └──────Gate──▶ ADSR ─────────────────────▶ Multiply (B)

Voice Mix ─▶ Multiply (Volume) ─▶ Master Output
```

Teal **Variable** nodes feed the oscillator's waveform, the filter's cutoff and resonance, the envelope's attack and release, and the volume. They are the synth's controls, shown in the **Controls** drawer on the left of the graph.

- **Voice Input** provides each note's pitch and gate.
- **Oscillator** makes a saw wave at that pitch.
- **Filter** removes high frequencies.
- **ADSR** is an envelope that rises when you press a key and falls when you let go. Multiplying the sound by it (the **Multiply** node is a VCA) makes notes start and stop.
- **Voice Output** ends the per-note part. Everything before it runs separately for every note you hold (up to 16).
- **Voice Mix** sums all the notes, and the second **Multiply** turns them down (by *Volume*, 0.25) so chords don't clip. This *global* part runs once.

Read [Voices and the global section](../concepts/sections.md) for more on the two halves.

## 2. Shape the tone

Look at the **Controls** drawer on the left of the graph. Change *Waveform* from Saw to Square and play: hollower. Set it back to Saw.

Turn *Cutoff* down to about 800 Hz and *Resonance* up to 0.5. The sound gets darker, with a peak at the cutoff.

These controls are [variables](../concepts/parameters.md): they're saved with the project and can be automated from a DAW. Values on nodes that aren't variables are set in the Inspector.

## 3. Add a filter envelope

A filter that opens at the start of each note and then closes gives the classic "pluck" or "brass" movement.

1. Right-click empty canvas, choose **Modulators > ADSR**. Set *Attack* 0.005, *Decay* 0.4, *Sustain* 0.2, *Release* 0.3.
2. Connect **Voice Input / Gate** to the new ADSR's **Gate**.
3. Add **Math & Logic > Scale Offset**. Connect the ADSR's **Env** to its **In**. Set *Scale* 3000 and *Offset* 400.
4. Connect the Scale Offset's **Out** to the Filter's **Cutoff**.

The Inspector now shows the Filter's Cutoff as *connected*. The envelope (0 to 1) is mapped to 400 to 3400 Hz by Scale Offset; this *envelope → Scale Offset → parameter* pattern is the most common one in patching.

## 4. Add a detuned second oscillator

1. Add **Math & Logic > Multiply**. Connect **Voice Input / Pitch** to its **A** and set *B* to 1.007: the pitch, 12 cents sharp.
2. Add **Generators > Oscillator** (Saw) and connect that Multiply's **Out** to its **Frequency**.
3. Add **Math & Logic > Add**. Connect the first Oscillator to **A** and the new one to **B**.
4. Connect the Add's **Out** to the Filter's **In**. Dragging onto an input that's already connected is refused, so first Shift+click the old link from the first Oscillator to the Filter to delete it.

The two saws drift in and out of phase: the classic thick analog sound. For more voices in one node, try the **Unison Oscillator**.

## 5. Add vibrato

1. Add **Modulators > LFO**. Set *Rate* 5.5 and *Depth* 0.006.
2. Add **Math & Logic > Scale Offset** with *Scale* 1 and *Offset* 1, and connect the LFO's **Out** to its **In**. It now outputs 0.994 to 1.006.
3. Add a **Multiply** between Voice Input / Pitch and the first Oscillator's Frequency: **Pitch → A**, **Scale Offset → B**, **Out → Oscillator Frequency**. Do the same for the second oscillator's pitch Multiply by feeding it the vibrato pitch instead of Voice Input / Pitch.

Modulating pitch multiplies it, because pitch is in Hz: a ratio of 1.006 is about 10 cents, whatever note is playing.

## 6. Add reverb and a limiter

Effects shared by all notes belong in the global section, after Voice Mix:

1. Delete the link from the global Multiply to **Master Output** (Shift+click it).
2. Add **Effects > Reverb**. Connect the Multiply's **Out** to the Reverb's **In** and **In Right**. Set *Mix* 0.25.
3. Add **Effects > Limiter**. Connect the Reverb's **Left** and **Right** to the Limiter's **In** and **In Right**.
4. Connect the Limiter's **Out** and **Out Right** to **Master Output / Left** and **Right**.

The Reverb runs once, however many notes play, and the Limiter guarantees the output never clips.

## 7. Save and export

- **File > Save Project** (Ctrl+S) saves your work as a project (`.msp`); **File > Export > Synth...** saves the synth as a `.msy` file of its own, which the project then keeps up to date (in the plugin, **File > Save Synth** saves the `.msy`). Open a `.msy` in the app or in the plugin (see [Using the plugin in a DAW](plugins.md)).

## Where next

- [Patching recipes](../guides/recipes.md): velocity, key tracking, stereo, layering and more.
- [The sample projects](../guides/samples.md): over sixty finished instruments and a whole song to open and take apart.
- [Node reference](../nodes/README.md): every node and pin.
