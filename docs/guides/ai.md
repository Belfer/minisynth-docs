# Making synths with an AI

A MiniSynth synth is a plain text file (a [`.msy`](../reference/files.md)), so an AI model like Claude or ChatGPT can write one for you from a description: *"a warm analog pad with slow filter movement"*, *"an 808 with a long tail"*, *"a talking dubstep growl"*. If it gets something wrong, open the file and fix the graph yourself. The graph is always there to edit.

## 1. Give the AI the context file

<a href="pathname:///minisynth-docs/ai/current/minisynth-ai-context.md" download="minisynth-ai-context.md"><strong>Download minisynth-ai-context.md</strong></a>

It's one Markdown file with everything a model needs: how MiniSynth works, the exact `.msy` format, the rules a working synth follows, a complete example, common patterns, and every node with its pins (by index), ranges and options. It's generated from MiniSynth itself, so it always matches the version it came with.

Attach it to the chat, or paste it in, before you ask for a synth.

## 2. Ask for a synth

Describe the sound, how you'll play it, and which controls you want. For example:

> Using the attached context, write a MiniSynth .msy for a plucky house chord stab: two detuned saws, a fast filter envelope, a short room reverb. Give me controls for cutoff, envelope amount, decay and reverb mix.

The AI answers with the file in a code block. Good things to ask for:

- **Controls**: name the knobs you want; they become [variables](../concepts/parameters.md) in the Controls drawer and DAW parameters.
- **Playing range**: a bass played around C1-C2, a lead, chords.
- **Character**: "darker", "more aggressive", "wider in stereo". You can keep asking for changes to the same file.

In the app you can ask for more than a sound: *"a 2-bar acid riff in A minor at 128 BPM, with the cutoff opening over the second bar"*. The AI then writes a **song** (`.mss`): the synth and a track that plays it, in one file. Open it the same way as a synth; it opens as a new project, with the riff ready to play on the transport bar. It keeps its tempo (opening it sets the transport bar). If the AI wrote more than one synth, they're all in the **Synths** tab, and it can put each instrument on a layer with a synth of its own, so a bass and chords play together on different synths.

## 3. Save it and check it

Copy the file into a text editor and save it with the `.msy` extension (`.mss` for a song). Then check it from a terminal:

```sh
MiniSynth --check my_synth.msy
```

On Windows, in PowerShell, add `| Out-Host` (`MiniSynth.exe --check my_synth.msy | Out-Host`) so it waits for the result: the app is a windowed program, so PowerShell doesn't wait for it otherwise.

It prints `OK` and a summary, or each problem (with its line number when the file itself is malformed). Paste the problems back to the AI and ask it to fix them.

## 4. Open and play it

You can skip saving: copy the AI's answer and use **File > Open from Clipboard** (Ctrl+Shift+V), or **Paste Synth** in the plugin's controls view. If the synth is in a code block, only the code block is read. Save it from MiniSynth once you like it.

**File > Open...** in the app or **File > Open Synth...** in the plugin opens a saved file. Play it, turn its controls in the **Controls** drawer, and look at the graph next to it to see how it's built. If something sounds wrong, fix it in the graph, or describe the problem to the AI ("the notes never stop", "it's too quiet") with the file.

## Tips

- **Start from a sample.** Attach a [sample project](samples.md) close to what you want and ask for changes to it.
- **One change at a time** works better than a long list.
- **Check the levels.** If it's very loud or quiet, ask for the output Utility Gain to change, or adjust the Volume variable.
- The AI can't embed audio files (wavetables or samples from WAV files). Load those yourself with *Load WAV...* in the Inspector after opening the synth.
