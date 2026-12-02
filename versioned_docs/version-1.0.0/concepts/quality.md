# Sound quality and latency

MiniSynth's nodes are built to sound clean at any setting and any sample rate. This page explains what they do about aliasing, which nodes add latency, and how to keep patches light on CPU.

## Aliasing and how it's avoided

A digital signal can't contain frequencies above half the sample rate (the *Nyquist* frequency). When a node generates harmonics above it (a bright oscillator, distortion, FM), they fold back down as inharmonic noise called **aliasing**: the harsh, "digital" sound that cheap synths have on high notes or heavy distortion.

| Where | Technique |
|---|---|
| Oscillator, Unison, Sub (square) | PolyBLEP band-limiting of the steps in saw and square waves |
| Wavetable Oscillator | Per-octave band-limited tables, rendered at 2x the sample rate |
| Additive Oscillator | Partials fade out before Nyquist |
| Distortion nodes (except Bitcrusher), Soft Clipper | 2x oversampling plus antiderivative anti-aliasing (ADAA) |
| Ring Modulator | 2x oversampling |

**Oversampling** runs the node at twice the sample rate, then removes everything above the original Nyquist with a steep filter before returning to the normal rate. **ADAA** makes each distortion curve output the average of the curve between two samples instead of one point on it, which removes most of the remaining fold-back. Together they keep a hard-clipped 5 kHz sine about 68 dB clean.

Nodes that deliberately don't avoid aliasing:

## Latency

A few nodes delay the signal:

| Node | Latency |
|---|---|
| Wavetable Oscillator | 63 samples (the 2x rendering) |
| Saturation, Waveshaper, Wavefolder, Rectifier, Dynamic Distortion, Ring Modulator, Soft Clipper | 63 samples (oversampling) |
| Limiter | 3 ms lookahead: 143 samples at 48 kHz |

Everything else has no latency. Inside these nodes the dry signal is delayed to match, so *Mix* never causes phasing. **Across** nodes it can: if you mix a signal that went through a distortion node with one that didn't, the distorted one is 63 samples (1.3 ms at 48 kHz) late, which colours the sound slightly. Usually this doesn't matter; when it does, run both paths through the same number of oversampled nodes (a distortion node at Mix 0 is a pure 63-sample delay).

The plugins don't report latency to the host yet, so DAW delay compensation doesn't account for it.

## CPU
