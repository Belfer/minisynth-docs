# Installing

MiniSynth comes as:

- **MiniSynth** as a VST3 and a VST2 plugin: the synth's controls, with the whole editor inside. See [Using the plugin in a DAW](getting-started/plugins.md).
- The **sample projects**: over forty finished instruments to open and take apart. See [The sample projects](guides/samples.md).

The plugin windows are Windows only.

## Downloading

Download the latest version from the [releases page](https://github.com/Belfer/minisynth-docs/releases) and unzip it anywhere. Run `mini_synth.exe` to start the app.

## Installing the plugins

| Format | Files | Install to |
|---|---|---|
| VST3 | `MiniSynth.vst3` | `C:\Program Files\Common Files\VST3`, or per user `%LOCALAPPDATA%\Programs\Common\VST3` |
| VST2 | `MiniSynth.dll` | Any folder your host scans |

Then rescan plugins in your DAW. Hosts that only support VST2, such as LMMS, need the `.dll` files; see [LMMS](getting-started/plugins.md#lmms).

## Audio in the standalone app

The app opens your system's default output device in stereo, asking for 48 kHz with a 256-sample buffer. There are no audio settings in the app yet; change the default device in your operating system. It plays 16 voices. MIDI input devices aren't supported in the app yet: play with the computer keyboard or the on-screen keys, or use the plugins in a DAW for MIDI.
