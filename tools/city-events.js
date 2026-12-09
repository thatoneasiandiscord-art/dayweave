// Daily copy of the City of Toronto "Festivals & Events" open-data feed, trimmed for Dayweave.
// Browsers can't read the City's file (it is ~250 MB and sent without CORS headers), so a GitHub Action
// (.github/workflows/city-events.yml) runs this once a day and commits data/city-events.json:
// the next 45 days of events within 8 km of downtown, one row per showing, with just the fields the app uses.
// Licence: Open Government Licence – Toronto.
const FEED = 'https://ckan0.cf.opendata.inter.prod-toronto.ca/dataset/9201059e-43ed-4369-885e-0b867652feac/resource/8900fdb2-7f6c-4f50-8581-b463311ff05d/download/file.json';
const CENTRE = [43.6532, -79.3832], RADIUS_KM = 8, DAYS = 45;

function km(a, b) { const R = 6371, r = x => x * Math.PI / 180, dl = r(b[0] - a[0]), dg = r(b[1] - a[1]); const h = Math.sin(dl / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(dg / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)) }
// "07:30 PM" -> minutes after midnight
function clock(t) { const m = /^(\d{1,2}):(\d{2})\s*([AP]M)$/i.exec(String(t || '').trim()); if (!m) return null; let h = +m[1] % 12; if (/p/i.test(m[3])) h += 12; return h * 60 + +m[2] }
function addDays(d, n) { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10) }
function wd(d) { return new Date(d + 'T12:00:00Z').getUTCDay() }

// start and end (minutes) of one showing, from the event's own schedule
function times(e, loc, date) {
  const m = /T(\d{2}):(\d{2})/.exec(e.calendar_date || ''); let a = m ? +m[1] * 60 + +m[2] : null, b = null, allDay = false;
  let sch = null; try { sch = JSON.parse(loc.location_dates || '[]')[0] } catch (x) { }
  if (sch) {
    allDay = !!sch.allday_chk;
    const md = (sch.multiple_dates || []).find(x => x.sdate === date);
    const wk = (sch.repeat_weekdays || [])[wd(date)];
    if (md) { a = clock(md.stime) ?? a; b = clock(md.etime) } else if (wk && wk.checked) { a = clock(wk.stime) ?? a; b = clock(wk.etime) }
    if (b == null) { b = clock(sch.endtime); if (a == null) a = clock(sch.starttime) }
  }
  if (allDay || (a === 0 && (b == null || b === 0))) { a = 600; b = 1020 }
  if (b == null || b <= a) { const x = /T(\d{2}):(\d{2})/.exec(e.event_expirydate || ''); const t = x ? +x[1] * 60 + +x[2] : null; b = t != null && t > a ? t : a + 120 }
  return [a, Math.min(b, 1439)];
}

function trim(value, today) {
  const last = addDays(today, DAYS), out = [];
  for (const e of value) {
    const date = e.calendar_date_group; if (!date || date < today || date > last || !e.event_name) continue;
    const loc = (e.event_locations || [])[0]; if (!loc) continue;
    let gps = loc.location_gps; try { if (typeof gps === 'string') gps = JSON.parse(gps) } catch (x) { gps = null }
    const g = Array.isArray(gps) && gps[0]; if (!g || !isFinite(g.gps_lat) || !isFinite(g.gps_lng)) continue;
    const ll = [+(+g.gps_lat).toFixed(5), +(+g.gps_lng).toFixed(5)]; if (km(ll, CENTRE) > RADIUS_KM) continue;
    const [a, b] = times(e, loc, date); if (a == null) continue;
    const url = [e.event_website, e.ticket_website].find(u => /^https:\/\//.test(u || '')) || null;
    const p = parseFloat(e.event_price_low ?? e.event_price_adult ?? e.event_price);
    out.push({
      n: String(e.event_name).trim().slice(0, 90), d: date, a, b, ll,
      f: e.free_event === 'Yes' ? 1 : 0, p: isFinite(p) ? Math.round(p) : null,
      c: (e.event_category || []).slice(0, 5), acc: e.accessible_event === 'Yes' ? 1 : 0,
      pl: String(loc.location_name || '').trim().slice(0, 60), u: url
    });
  }
  // one row per event, place, date and start time
  const seen = new Set();
  const events = out.filter(x => { const k = [x.n, x.pl, x.d, x.a].join('|'); if (seen.has(k)) return false; seen.add(k); return true })
    .sort((x, y) => x.d < y.d ? -1 : x.d > y.d ? 1 : x.a - y.a);
  return { updated: new Date().toISOString(), from: today, to: last, source: 'City of Toronto Open Data · Festivals & Events (Open Government Licence – Toronto)', events };
}

if (typeof module !== 'undefined') module.exports = { trim };
if (typeof require !== 'undefined' && require.main === module) {
  (async () => {
    const fs = require('fs');
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto' }).format(new Date());
    const r = await fetch(FEED); if (!r.ok) throw new Error('feed ' + r.status);
    const j = JSON.parse(await r.text());
    const res = trim(j.value || j, today);
    if (!res.events.length) throw new Error('no events after trimming; keeping the old file');
    fs.mkdirSync('data', { recursive: true });
    fs.writeFileSync('data/city-events.json', JSON.stringify(res));
    console.log(`${res.events.length} showings from ${res.from} to ${res.to}`);
  })().catch(e => { console.error(e); process.exit(1) });
}
