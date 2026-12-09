// Copy of the TTC's live elevator and escalator outages, for Dayweave's step-free planning.
// Browsers can't read alerts.ttc.ca (no CORS headers), so a GitHub Action (.github/workflows/ttc-elevators.yml)
// runs this every 15 minutes and publishes ttc-elevators.json to the repo's `live-data` branch,
// which the app reads from raw.githubusercontent.com.
const FEED = 'https://alerts.ttc.ca/api/alerts/live-alerts';

function trim(j) {
  const seen = new Set(), items = [];
  for (const a of j.accessibility || []) {
    const type = /elevator/i.test(a.routeType || '') ? 'elevator' : /escalator/i.test(a.routeType || '') ? 'escalator' : null;
    if (!type) continue;
    const head = String(a.headerText || a.title || ''), i = head.indexOf(':');
    const station = i > 0 ? head.slice(0, i).trim() : '';
    const what = String(a.title || head.slice(i + 1)).trim();
    if (!station || !what) continue;
    const key = [type, station, a.elevatorCode || a.escalatorCode || what].join('|');
    if (seen.has(key)) continue; seen.add(key);
    const back = /expected to be back in service ([A-Z][a-z]+ \d{1,2}, \d{4})/.exec(what);
    items.push({ type, station, code: a.elevatorCode || a.escalatorCode || null, what: what.slice(0, 240), back: back ? back[1] : null, since: (a.activePeriod && a.activePeriod.start) || null });
  }
  return { updated: new Date().toISOString(), ttcUpdated: j.lastUpdated || null, source: 'TTC service alerts (alerts.ttc.ca)', items };
}

if (typeof module !== 'undefined') module.exports = { trim };
if (typeof require !== 'undefined' && require.main === module) {
  (async () => {
    const fs = require('fs');
    const r = await fetch(FEED, { headers: { accept: 'application/json' } }); if (!r.ok) throw new Error('feed ' + r.status);
    const res = trim(await r.json());
    fs.mkdirSync('out', { recursive: true });
    fs.writeFileSync('out/ttc-elevators.json', JSON.stringify(res));
    console.log(`${res.items.filter(x => x.type === 'elevator').length} elevators and ${res.items.filter(x => x.type === 'escalator').length} escalators out`);
  })().catch(e => { console.error(e); process.exit(1) });
}
