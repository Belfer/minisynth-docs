# MiniSynth Player

**MiniSynth Player** plays songs (`.mss`), projects (`.msp`) and tracks (`.mst`) from a playlist, like a music player. It comes with MiniSynth (`MiniSynthPlayer.exe` on Windows, `MiniSynthPlayer` elsewhere, next to the app); the Windows installer has it ticked, and you can untick it.

These files hold the notes and the synths, not the sound, so they're tiny: a whole track is a few kilobytes, where the same music as a CD-quality WAV is megabytes, and as an MP3 still hundreds of times bigger. The player makes the sound as it plays, with the same engine as MiniSynth, so it sounds exactly as it does in the app (and as **File > Export > Audio** renders it). Under the playback buttons it shows how big the file is next to the WAV and MP3 it would make. That counts everything it needs to play: a track with its synth file (a track alone looks about 4 times smaller than it is: Ambient Waltz is 2.5 KB, about 9 KB with its synth), a project with its linked files. A song is the one file, and from 1.4 it's compressed: Ambient Waltz as a song is about 2.5 KB, the Half Time drum song about 20 KB, where 30 seconds of CD-quality WAV is over 5 MB.

## Playing

- **Open** a file with **File > Open...** (Ctrl+O), by dropping files or folders on the window, or by starting the player with files: `MiniSynthPlayer song.mss other.mss`. A folder adds every song, project and track in it and its subfolders (files that don't play are left out).
- **Add Files...** and **Add Folder...** add to the playlist (for a folder, pick any file in it); **Clear Playlist** empties it.
- The **Playback** menu has Play or Pause, **Stop**, Next, Previous, Shuffle, Repeat and Loops Play; **View > Theme** switches between dark and light; **Help** has the documentation and **About MiniSynth Player**.
- Double-click a song in the playlist (or select it and press Enter) to play it. Drag rows to reorder them; right-click one to remove it (or press Delete).
- The playlist, the volume, Shuffle, Repeat and how many times loops play are kept for next time.

| Key | Does |
|---|---|
| Space | Play or pause |
| Left, Right | Back or forward 5 seconds |
| Ctrl+Left, Ctrl+Right | Previous, next |
| Up, Down | Volume |
| Media keys | Play/pause, stop, previous, next (while the window has the focus) |
| Ctrl+O | Open |
| Ctrl+Q | Quit |

**Previous** goes back to the start of the song when it's more than 3 seconds in, else to the one before. **Repeat** goes from off to the whole playlist to this one (the button shows a 1); **Shuffle** picks the next one at random, and Previous goes back through what played.

## What it shows

The title, who made it and how you may use it (a project's or song's **File > Song Info**, each empty field the track's from **Track > Track Info**), with the link, if it has one, as a clickable icon. Then its key, tempo, time signature and the track's synth (layers with synths of their own play on those), and its description.

The **waveform** fills in as the song is made: click or drag on it to jump. What's made already plays and seeks straight away; the shaded part is still to come. A song is usually made many times faster than it plays, so this takes a moment. If a synth is too heavy to keep up, the player waits for it (**Rendering...**) and carries on.

## What plays

- A **track** (`.mst`) plays on the synth it was recorded with, which has to be where the track says (it's saved next to it, relative to the track), and each layer with a synth file of its own on that one.
- A **project** (`.msp`) or **song** (`.mss`) plays its track on the track's synth (the open one, for projects from before layers had synths), each layer with a synth of its own on that one, at the project's tempo. A layer whose synth has errors plays on the track's. A song has everything inside it, so it's the one to share. Compressed songs and text songs both play.
- A **loop** plays 4 times round by default: **Playback > Loops Play** changes it, from the next song played. After the last note, the sound rings out until it dies away (reverb, delay, releases; at most 10 seconds), as in a WAV export.

A file that doesn't play shows in grey in the playlist; hover over it to see why. While playing through the list, it's skipped.

The player is a separate app from MiniSynth: it doesn't change files. Once installed (or on Linux, once `install-file-types.sh` has run), double-clicking a song (`.mss`) plays it in the player, which shares its record icon; projects and tracks still open in MiniSynth, so to play one of those, drop it on the player's window or use **Open with** on it.
