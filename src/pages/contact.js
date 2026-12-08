import React, { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import SponsorButton from '@site/src/components/SponsorButton';
import styles from './contact.module.css';

const repo = 'https://github.com/Belfer/minisynth-docs';

// The address is a forwarding alias, put together in the browser so it isn't in the page's HTML
// for scrapers to find. Without JavaScript the page spells it out instead.
const user = 'contact';
const domain = ['minisynth', 'anonaddy', 'com'].join('.');

function Email() {
  const [address, setAddress] = useState(null);
  useEffect(() => setAddress(`${user}@${domain}`), []);
  if (!address) {
    return (
      <span>
        {user} (at) {domain}
      </span>
    );
  }
  return <a href={`mailto:${address}?subject=MiniSynth`}>{address}</a>;
}

export default function Contact() {
  return (
    <Layout title="Contact" description="How to get in touch about MiniSynth: bugs, questions, business and support.">
      <main className={styles.page}>
        <h1>Contact</h1>
        <p className={styles.lead}>
          MiniSynth is made by one person. To get the fastest answer, pick the place that fits your message.
        </p>

        <div className={styles.cards}>
          <section className={styles.card}>
            <h2>Bugs and questions</h2>
            <p>
              Found a bug, or stuck on something? Open an issue on GitHub. Others can see it and add to it, and it
              won't get lost in an inbox.
            </p>
            <p>
              <a href={`${repo}/issues`}>Open an issue</a>
            </p>
          </section>

          <section className={styles.card}>
            <h2>Business and press</h2>
            <p>
              Investors, partners, press and licensing: email me. Please don't send bug reports here; they're answered
              faster on GitHub.
            </p>
            <p>
              <Email />
            </p>
          </section>

          <section className={styles.card}>
            <h2>Support MiniSynth</h2>
            <p>MiniSynth stays free. If it's useful to you, you can help keep it going by sponsoring it on GitHub.</p>
            <p>
              <SponsorButton />
            </p>
          </section>
        </div>
      </main>
    </Layout>
  );
}
