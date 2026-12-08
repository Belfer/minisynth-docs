import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import ThemedImage from '@theme/ThemedImage';
import DownloadButton from '@site/src/components/DownloadButton';
import { latestRelease } from '@site/src/lib/releases';
import styles from './index.module.css';

const FEATURES = [
  {
    title: 'Patch anything into anything',
    text: 'Every connection carries a signal. An LFO, an envelope, an oscillator or a math expression can drive any input, at audio rate.',
  },
  {
    title: '74 node types',
    text: 'Subtractive basics, wavetable, FM, additive, sample and granular synthesis, anti-aliased distortion, filters and studio effects.',
  },
  {
    title: 'Polyphonic by design',
    text: 'The voice section runs once per note, the global section once for everything: per-note shaping and shared effects, in one graph.',
  },
  {
    title: 'In your DAW',
    text: 'VST3 and VST2 plugins for Windows, macOS and Linux. The plugin opens on your controls, with the whole editor one click away.',
  },
  {
    title: 'Your own front end',
    text: 'Promote any input to a variable and it becomes a knob, slider or switch on the synth’s controls, automatable from your DAW.',
  },
  {
    title: 'Over sixty instruments',
    text: 'Basses, leads, keys, pads, strings, winds, drums and more, ready to play and to take apart. Or have an AI write one for you.',
  },
];

// The quick-start video (tools/make_video.py): it plays muted, round and round, with its
// captions; the button plays it from the start with the sound.
function QuickStart() {
  const video = React.useRef(null);
  const [sound, setSound] = React.useState(false);
  const webm = useBaseUrl('/video/quick-start.webm');
  const mp4 = useBaseUrl('/video/quick-start.mp4');
  const poster = useBaseUrl('/video/quick-start.jpg');
  const playWithSound = () => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    v.muted = false;
    v.loop = false;
    v.play();
    setSound(true);
  };
  return (
    <section className={styles.video}>
      <div className={styles.videoFrame}>
        <video
          ref={video}
          poster={poster}
          width="1920"
          height="1080"
          autoPlay
          muted
          loop
          playsInline
          controls={sound}
          preload="metadata"
          aria-label="A quick start: playing MiniSynth, turning its controls, adding a reverb, recording a loop, a sample synth and the drum kit"
        >
          <source src={webm} type="video/webm" />
          <source src={mp4} type="video/mp4" />
        </video>
        {!sound && (
          <button type="button" className={styles.unmute} onClick={playWithSound}>
            &#9654; Watch with sound
          </button>
        )}
      </div>
    </section>
  );
}

const PATCH = ['Voice Input', 'Oscillator', 'Filter', 'ADSR', 'Voice Output', 'Reverb', 'Master Output'];

export default function Home() {
  // The app in the same theme as the page (the light and dark app themes).
  const shot = {
    light: useBaseUrl('/img/screenshots/editor-light.png'),
    dark: useBaseUrl('/img/screenshots/editor-dark.png'),
  };
  return (
    <Layout
      title="A modular, polyphonic synthesizer"
      description="MiniSynth is a modular, polyphonic synthesizer for Windows, macOS and Linux, with VST3 and VST2 plugins."
    >
      <header className={styles.cover}>
        <img className={styles.logo} src={useBaseUrl('/img/logo.svg')} alt="" width="96" height="96" />
        <h1 className={styles.title}>MiniSynth</h1>
        <p className={styles.tagline}>A modular, polyphonic synthesizer. Patch it, play it, put it in your DAW.</p>
        <ul className={styles.facts}>
          <li>Windows, macOS and Linux</li>
          <li>Standalone app, VST3 and VST2</li>
          <li>Synths saved as plain text</li>
        </ul>
        <div className={styles.buttons}>
          <DownloadButton className={styles.primary} />
          <Link className={styles.secondary} to="/docs/getting-started/first-synth">
            Get started
          </Link>
        </div>
        {latestRelease && (
          <p className={styles.version}>
            Latest version {latestRelease.version} &middot; <Link to="/download">all downloads</Link>
          </p>
        )}
      </header>

      <main>
        <QuickStart />

        <section className={styles.shot}>
          <ThemedImage
            sources={shot}
            alt="The MiniSynth app: a patch in the node editor, the variables, the inspector and the on-screen keyboard"
            width="1600"
            height="900"
            loading="lazy"
          />
        </section>

        <section className={styles.patch} aria-label="The shape of a patch">
          {PATCH.map((n, i) => (
            <React.Fragment key={n}>
              {i > 0 && <span className={styles.arrow} aria-hidden="true">&rarr;</span>}
              <span className={styles.node}>{n}</span>
            </React.Fragment>
          ))}
        </section>

        <section className={styles.features}>
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.feature}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </section>

        <section className={styles.closing}>
          <h2>Make your first sound in five minutes</h2>
          <p>
            Follow <Link to="/docs/getting-started/first-synth">Your first synth</Link>, open one of the sample
            projects, have an AI write one with the <Link to="/download#ai-context">AI context file</Link>, or browse
            the <Link to="/docs/nodes">node reference</Link>.
          </p>
          <div className={styles.buttons}>
            <DownloadButton className={styles.primary} />
            <Link className={styles.secondary} to="/docs">
              Read the docs
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
