import React from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './SponsorButton.module.css';

// A Sponsor button in the site's own style: a plain link to GitHub Sponsors, so the page loads
// nothing from GitHub (unlike GitHub's embedded button) and follows the light and dark themes.
export default function SponsorButton() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <a className={styles.sponsor} href={siteConfig.customFields.sponsorUrl}>
      <span className={styles.heart} aria-hidden="true">
        ♥
      </span>
      Sponsor
    </a>
  );
}
