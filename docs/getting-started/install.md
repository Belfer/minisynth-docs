# Installing

MiniSynth comes as:

- **MiniSynth**, the standalone app: the editor plus a playable keyboard and a transport to record and loop tracks, using your default sound card.
- **MiniSynth** as a VST3 and a VST2 plugin: the synth's controls, with the whole editor inside. See [Using the plugin in a DAW](plugins.md).
- The **sample projects**: over forty finished instruments to open and take apart. See [The sample projects](../guides/samples.md).

It runs on Windows 10 and 11 (64-bit), macOS 11 or later (Apple Silicon and Intel) and Linux (x86-64, X11).

## Downloading

Download the latest version for your system from the [download page](https://belfer.github.io/minisynth-docs/download). On Windows, run the installer; elsewhere, or for the Windows portable zip, unzip it anywhere:

| System | File | Start the app |
|---|---|---|
| Windows | `MiniSynth-<version>-windows-x64-setup.exe` (installer) | The Start menu |
| Windows (portable) | `MiniSynth-<version>-windows-x64.zip` | `MiniSynth.exe` |
| macOS | `MiniSynth-<version>-macos-universal.zip` | `MiniSynth` |
| Linux | `MiniSynth-<version>-linux-x64.tar.gz` | `MiniSynth` |

### Windows installer

The installer puts the app in `Program Files\MiniSynth` with a Start menu shortcut (and a desktop one if you tick it), and the plugins where DAWs find them: the VST3 plugin in `C:\Program Files\Common Files\VST3`, and the VST2 plugin in a folder you choose (`C:\Program Files\VSTPlugins` unless you change it). Untick the plugins on the *Select Components* page to install only the app. To update, run the newer installer: it replaces the old version and keeps your settings. Uninstall it from Windows' *Installed apps*; your settings stay in your user folder.

Windows may warn that the installer is from an unknown publisher, because it isn't signed yet. Click **More info**, then **Run anyway**.

The sample synths are installed in `Program Files\MiniSynth\samples`, which only an administrator can change: open one and save it under another name (**File > Save Project As...**), in your own folders, to keep your changes.

### What's in a download

Each zip has the standalone app at the top, three folders, `VST3/` and `VST2/` (the plugins) and `samples/` (the sample projects), the licence (`LICENSE.md`) and the third-party notices. MiniSynth is free to use and comes as is, without warranty; see the [licence](https://belfer.github.io/minisynth-docs/license). The app keeps its settings in your user folder (see [Files and formats](../reference/files.md#other-files)), so you can put it anywhere. Every version, older ones included, is also on the [releases page](https://github.com/Belfer/minisynth-docs/releases).

### macOS: first launch

The macOS builds aren't signed by Apple yet, so macOS refuses to open them at first. After unzipping, run this once in Terminal, in the folder you unzipped into:

```sh
xattr -dr com.apple.quarantine MiniSynth-*-macos-universal
```

## Installing the plugins

The Windows installer does this for you. From a zip, copy the plugin into your system's plugin folder, then rescan plugins in your DAW.

| System | VST3 (`VST3/MiniSynth.vst3`) | VST2 (in `VST2/`) |
|---|---|---|
| Windows | `C:\Program Files\Common Files\VST3`, or per user `%LOCALAPPDATA%\Programs\Common\VST3` | `MiniSynth.dll`, into any folder your host scans |
| macOS | `~/Library/Audio/Plug-Ins/VST3` | `MiniSynth.vst`, into `~/Library/Audio/Plug-Ins/VST` |
| Linux | `~/.vst3` | `MiniSynth.so`, into `~/.vst` |

Hosts that only support VST2, such as LMMS, need the VST2 file; see [LMMS](plugins.md#lmms).

## Updates

The app checks for a new version once a day. When there is one, a bar at the top of the window says so: **Download** opens the download page, **Skip this version** stops it asking about that version, and **Later** hides it until the next check. It never downloads or installs anything by itself.

The check fetches one small file from the MiniSynth site (`latest.json`); nothing about you or your computer is sent. Turn it off, or check straight away, in **File > Settings** under *Updates*. The plugins don't check: update them with the app (the Windows installer updates both).

## Audio in the standalone app

The app opens your system's default output device in stereo, asking for 48 kHz with a 256-sample buffer. There are no audio settings in the app yet; change the default device in your operating system. It plays 16 voices. MIDI keyboards and controllers connected to the computer play it too (all of them by default; pick one with the **MIDI** menu in the Keyboard window). On Windows, a MIDI device can only be used by one app at a time, so close other apps (or the DAW) that have it open.
