import React, { useEffect, useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import clsx from 'clsx';
import {
  PLATFORMS,
  allReleases,
  latestRelease,
  latestPrerelease,
  assetFor,
  portableFor,
  checksums,
  detectPlatform,
  formatSize,
  formatDate,
} from '@site/src/lib/releases';
import SponsorButton from '@site/src/components/SponsorButton';
import styles from './download.module.css';

function PlatformCards({ release, highlight }) {
  return (
    <div className={styles.cards}>
      {PLATFORMS.map((p) => {
        const asset = assetFor(release, p.id);
        const portable = portableFor(release, p.id);
        return (
          <div key={p.id} className={clsx(styles.card, highlight === p.id && styles.mine)}>
            <h3>{p.label}</h3>
            <p className={styles.detail}>{p.detail}</p>
            {asset ? (
              <>
                <a className={styles.button} href={asset.url}>
                  Download
                </a>
                <p className={styles.file}>
                  {asset.name} &middot; {formatSize(asset.size)}
                </p>
                {portable && (
                  <p className={styles.file}>
                    Or the <a href={portable.url}>portable zip</a> ({formatSize(portable.size)}): no installer, run it
                    from any folder.
                  </p>
                )}
              </>
            ) : (
              <p className={styles.file}>Not available in this release.</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ReleaseFiles({ release }) {
  return (
    <ul className={styles.files}>
      {release.assets.map((a) => (
        <li key={a.name}>
          <a href={a.url}>{a.name}</a> <span>{formatSize(a.size)}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Download() {
  const [platform, setPlatform] = useState(null);
  useEffect(() => setPlatform(detectPlatform()), []);
  const older = allReleases.filter((r) => r !== latestRelease && r !== latestPrerelease);
  const sums = checksums(latestRelease);
  const { siteConfig } = useDocusaurusContext();
  const aiContext = useBaseUrl(siteConfig.customFields.aiContextPath);

  return (
    <Layout title="Download" description="Download MiniSynth for Windows, macOS and Linux.">
      <main className={styles.page}>
        <h1>Download MiniSynth</h1>

        {!latestRelease && !latestPrerelease && (
          <p className={styles.lead}>
            There's no release yet. When the first version is out, its downloads appear here.
          </p>
        )}

        {latestRelease && (
          <section>
            <p className={styles.lead}>
              Version <strong>{latestRelease.version}</strong>, released {formatDate(latestRelease.date)}.{' '}
              <a href={latestRelease.url}>Release notes</a>
            </p>
            <PlatformCards release={latestRelease} highlight={platform} />
            <p className={styles.note}>
              Each download has the standalone app, MiniSynth Player, the VST3 and VST2 plugins and the sample instruments.{' '}
              {portableFor(latestRelease, 'windows')
                ? 'On Windows, the installer adds a Start menu shortcut and puts the plugins in your VST folders. Otherwise, see '
                : 'To install the plugins, see '}
              <Link to="/docs/getting-started/install">Installing</Link>.
              {sums && (
                <>
                  {' '}
                  Checksums: <a href={sums.url}>SHA256SUMS.txt</a>.
                </>
              )}
            </p>
            <p className={styles.note}>
              MiniSynth is free to use and provided as is, without warranty. By downloading it, you agree to the{' '}
              <Link to="/license">licence</Link>. To share it, link to this page rather than the files.
            </p>
            <p className={styles.note}>
              If MiniSynth is useful to you, you can support its development by{' '}
              <a href={siteConfig.customFields.sponsorUrl}>sponsoring it on GitHub</a>. It's optional: MiniSynth
              stays free either way.
            </p>
            <p>
              <SponsorButton />
            </p>
          </section>
        )}

        {latestPrerelease && (
          <section className={styles.section}>
            <h2>Pre-release {latestPrerelease.version}</h2>
            <p>
              A test version of what's coming next, released {formatDate(latestPrerelease.date)}. It may have bugs;
              synths saved with it may not open in older versions. <a href={latestPrerelease.url}>Release notes</a>
            </p>
            <PlatformCards release={latestPrerelease} highlight={platform} />
          </section>
        )}

        {older.length > 0 && (
          <section className={styles.section}>
            <h2>Older versions</h2>
            {older.map((r) => (
              <details key={r.tag} className={styles.older}>
                <summary>
                  <strong>{r.version}</strong>
                  {r.prerelease && ' (pre-release)'} &middot; {formatDate(r.date)}
                </summary>
                <ReleaseFiles release={r} />
                <a href={r.url}>Release notes</a>
              </details>
            ))}
          </section>
        )}

        <section className={styles.section}>
          <Heading as="h2" id="ai-context">
            Make synths with an AI
          </Heading>
          <p>
            A MiniSynth synth is a plain text file, so an AI model like Claude or ChatGPT can write one for you. Give it
            this context file first: the file format, the rules a working synth follows and every node, in one
            Markdown file.
          </p>
          <p>
            <a className={styles.button} href={aiContext} download="minisynth-ai-context.md">
              Download minisynth-ai-context.md
            </a>
          </p>
          <p className={styles.note}>
            Then describe the sound you want and open the <code>.msy</code> file it writes. See{' '}
            <Link to="/docs/guides/ai">Making synths with an AI</Link> for how to ask and check the result.
          </p>
        </section>

        <section className={styles.section}>
          <h2>macOS: first launch</h2>
          <p>
            The macOS builds aren't signed by Apple yet, so macOS blocks them at first. After unzipping, run this once
            in Terminal, in the folder you unzipped into:
          </p>
          <pre>
            <code>xattr -dr com.apple.quarantine MiniSynth-*-macos-universal</code>
          </pre>
        </section>
      </main>
    </Layout>
  );
}
