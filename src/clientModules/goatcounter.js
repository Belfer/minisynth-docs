// Counts page views with GoatCounter (https://minisynth.goatcounter.com): no cookies and no
// personal data, so no consent banner. The script (see docusaurus.config.js) counts the
// first page itself; the site then changes pages without reloading, so each later page
// is counted here. GoatCounter skips localhost, so `npm start` isn't counted.

export function onRouteDidUpdate({ location, previousLocation }) {
  if (!previousLocation || location.pathname === previousLocation.pathname) return; // First page, or only the #anchor changed
  if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: location.pathname });
}
