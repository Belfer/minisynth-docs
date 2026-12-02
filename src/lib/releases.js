// The release list (written by scripts/fetch-releases.mjs) and helpers to pick files.
import releases from '@site/src/data/releases.json';

export const PLATFORMS = [
  { id: 'windows', label: 'Windows', detail: 'Windows 10 or 11, 64-bit', match: /-windows-[^.]+\.zip$/ },
  { id: 'macos', label: 'macOS', detail: 'macOS 11 or later, Apple Silicon and Intel', match: /-macos-[^.]+\.zip$/ },
  { id: 'linux', label: 'Linux', detail: 'x86-64, X11', match: /-linux-[^.]+\.tar\.gz$/ },
];

export const allReleases = releases;
export const latestRelease = releases.find((r) => !r.prerelease) || null;
// A pre-release newer than the latest full release, if any.
export const latestPrerelease = (() => {
  const i = releases.findIndex((r) => !r.prerelease);
  const pre = releases.slice(0, i === -1 ? releases.length : i).find((r) => r.prerelease);
  return pre || null;
})();

export function assetFor(release, platformId) {
  const p = PLATFORMS.find((x) => x.id === platformId);
  return (release && p && release.assets.find((a) => p.match.test(a.name))) || null;
}

export function checksums(release) {
  return (release && release.assets.find((a) => a.name === 'SHA256SUMS.txt')) || null;
}

// The visitor's platform, from the browser (null when unknown, or while pre-rendering).
export function detectPlatform() {
  if (typeof navigator === 'undefined') return null;
  const ua = `${navigator.userAgentData?.platform || ''} ${navigator.platform || ''} ${navigator.userAgent || ''}`;
  if (/Win/i.test(ua)) return 'windows';
  if (/Mac/i.test(ua) && !/iPhone|iPad/i.test(ua)) return 'macos';
  if (/Linux|X11/i.test(ua) && !/Android/i.test(ua)) return 'linux';
  return null;
}

export function formatSize(bytes) {
  return bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function formatDate(iso) {
  return iso ? new Date(iso).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' }) : '';
}
