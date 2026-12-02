# Troubleshooting

## Diagnostics

The **Diagnostics** section of the Engine window (in the app and in the plugin's editor) shows what the audio engine is doing, updated twice a second. Hover the *(?)* marks for explanations.

| Line | What it tells you |
|---|---|
| *Debug build* / *Release build* | A Debug build is unoptimised and many times slower. Always play with Release builds of the plugins. |
| *Sample rate* | The rate the synth is running at (the host's rate in a plugin). |
| *Blocks* | The block size the host renders in, and how many blocks per second. |
| DSP load bar | Time to render a block divided by its duration, averaged and at its worst (peak). Above 100% the audio can't keep up. |
| *Late blocks* | Blocks that took longer to render than they last. Each is a likely crackle or dropout. Red while it's increasing. |
| *Output peak* | The loudest output sample, and how many samples clipped (beyond full scale) since the last reset. |
| *Node blow-ups* | Times a node produced NaN or infinity. The engine resets the voice (or the global section) and mutes that block, which sounds like crackle or dropouts. Should always be *none*. |
| *Voices, notes, steals* | Playing voices, note events received, and notes that had to take over a playing voice. |
| *Parameter changes* | Parameter values applied, from host automation or from edits in the window, with the most recent one. |

**Reset counters** zeroes the totals, so you can watch what happens while you play one passage.

### A plugin sounds different from the app

Play the same patch in both and compare the Diagnostics:

For a full record of what a host does, set the environment variable `MINISYNTH_VST2_LOG` to `1` (or a file path) before starting the host (see [Debugging a host](../getting-started/plugins.md#debugging-a-host)): the VST2 plugins then log every host call, parameter change, MIDI event and block.

## Engine window errors

When the graph can't compile, the Engine window shows the error in red, and **the last program that compiled keeps playing**.

| Message | Cause and fix |
|---|---|
| *Add a Voice Output node (per-voice sound) or a Master Output node.* | The patch has no output. Add a Voice Output (Outputs menu) and connect your sound to it. |
| *Only one Voice Output node is allowed.* / *Only one Master Output node is allowed.* | Delete the extra output node. |
| *Feedback loop through X. Loops aren't supported yet.* | Some path leads from node X back into itself. Remove one link of the loop. For feedback sounds, use a node with internal feedback (Comb Filter, Delay, Flanger, Phaser, FM Operator Feedback). |
| *X feeds Voice Output. Voice Mix only exists after all voices are summed.* | A node fed by Voice Mix is connected into the voice section. Global signals can't go back into the voices. |
| *X reaches Master Output. Per-voice signals must go through Voice Output and Voice Mix.* | A node fed by Voice Input is connected straight into the global section. Route it through Voice Output, then take it from Voice Mix. |

See [Voices and the global section](../concepts/sections.md) for the rules behind these.

## Engine window warnings

| Message | Meaning |
|---|---|
| *Voices are not heard: nothing connects a Voice Mix node to Master Output.* | You have both outputs, but the voices never reach Master Output. Add a Voice Mix and connect it into the global chain. |
| *N node(s) don't reach an output and are skipped.* | Some nodes aren't connected to an output, so they don't run. Harmless while you're building. |

## No sound

- Did you change a filter's In from *connected* to unconnected? Audio inputs are [signal inputs](../concepts/signals.md#unconnected-inputs): silent when unconnected.

## It's distorted or too loud

## Clicks

## The audio stutters (standalone app)

**Audio overruns** in the Engine window is rising: the patch is too heavy. Move effects into the global section, reduce unison voices or additive partials, use fewer oversampled distortion stages, or play fewer notes at once. See [Sound quality and latency](../concepts/quality.md#cpu).

## A control isn't automatable in the DAW

Only variables marked *Automatable* are DAW parameters. Promote the input to a variable (**Var** in the Inspector), or tick *Automatable* in the variable's settings. See [Variables and automation](../concepts/parameters.md).

## Opening and saving

| Message | Meaning |
|---|---|
| *Project opened with warnings* | The project loaded, but something was skipped (for example a node type from a newer version, or an unreadable resource). The list says what. |
| *Nothing to export* | The graph doesn't compile yet; fix the errors in the Engine window. |
| *Unsupported WAV format* | Use PCM 8/16/24/32-bit or 32/64-bit float WAV files. |
| *The audio engine is busy. Try again.* | Importing a synth while the previous one is still being swapped in; try again. |

## Known limitations
