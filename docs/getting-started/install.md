# Installing

MiniSynth comes as:

- **MiniSynth**, the standalone app: the editor plus a playable keyboard, using your default sound card.
- **MiniSynth** as a VST3 and a VST2 plugin: the synth's controls, with the whole editor inside. See [Using the plugin in a DAW](plugins.md).
- The **sample projects**: over forty finished instruments to open and take apart. See [The sample projects](../guides/samples.md).

It runs on Windows 10 and 11 (64-bit), macOS 11 or later (Apple Silicon and Intel) and Linux (x86-64, X11).

## Downloading

Download the latest version for your system from the [download page](https://belfer.github.io/minisynth-docs/download) and unzip it anywhere:

| System | File | Start the app |
|---|---|---|
| Windows | `MiniSynth-<version>-windows-x64.zip` | `MiniSynth.exe` |
| macOS | `MiniSynth-<version>-macos-universal.zip` | `MiniSynth` |
| Linux | `MiniSynth-<version>-linux-x64.tar.gz` | `MiniSynth` |

Each download has the standalone app at the top, three folders, `VST3/` and `VST2/` (the plugins) and `samples/` (the sample projects), the licence (`LICENSE.md`) and the third-party notices. MiniSynth is free to use and comes as is, without warranty; see the [licence](https://belfer.github.io/minisynth-docs/license). The app keeps its settings in your user folder (see [Files and formats](../reference/files.md#other-files)), so you can put it anywhere. Every version, older ones included, is also on the [releases page](https://github.com/Belfer/minisynth-docs/releases).

### macOS: first launch

The macOS builds aren't signed by Apple yet, so macOS refuses to open them at first. After unzipping, run this once in Terminal, in the folder you unzipped into:

```sh
xattr -dr com.apple.quarantine MiniSynth-*-macos-universal
```

## Installing the plugins

Copy the plugin into your system's plugin folder, then rescan plugins in your DAW.

| System | VST3 (`VST3/MiniSynth.vst3`) | VST2 (in `VST2/`) |
|---|---|---|
| Windows | `C:\Program Files\Common Files\VST3`, or per user `%LOCALAPPDATA%\Programs\Common\VST3` | `MiniSynth.dll`, into any folder your host scans |
| macOS | `~/Library/Audio/Plug-Ins/VST3` | `MiniSynth.vst`, into `~/Library/Audio/Plug-Ins/VST` |
| Linux | `~/.vst3` | `MiniSynth.so`, into `~/.vst` |

Hosts that only support VST2, such as LMMS, need the VST2 file; see [LMMS](plugins.md#lmms).

## Audio in the standalone app

The app opens your system's default output device in stereo, asking for 48 kHz with a 256-sample buffer. There are no audio settings in the app yet; change the default device in your operating system. It plays 16 voices. MIDI input devices aren't supported in the app yet: play with the computer keyboard or the on-screen keys, or use the plugins in a DAW for MIDI.
