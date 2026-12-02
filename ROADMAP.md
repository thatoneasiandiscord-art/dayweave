# Dayweave roadmap

Live app: https://thatoneasiandiscord-art.github.io/dayweave/

We work one phase at a time. This file is updated whenever something ships.

**Key:** ✅ done · 🔨 in progress · ⬜ not started · 🔑 needs an API key (and a small free proxy so the key isn't public)

_Last updated: 2026-12-02_

---

## ✅ Already built
- ✅ Five steps from the mockups: Ask, Blend, See it, Adapt, Trust
- ✅ Live data: weather (Open-Meteo), TTC streetcars and messages, opening hours and wheelchair tags (OpenStreetMap), walking and wheelchair routes (Valhalla), street-safety context (Toronto Police open data), optional Ticketmaster events
- ✅ One-sentence planning: group size, budget, interests, start and hard-stop times, wheelchair needs, parked car
- ✅ Time scrub synced to the real clock, with a Live / Back-to-now button
- ✅ Places list: other options for each stop, add or remove places
- ✅ "Avoid": understands avoid / no / skip / not into / stay away from… for named places, place types (cafés, museums, bars, tourist spots…) and long walks; manual Avoid button with Undo
- ✅ Budget shown per person and for the whole group
- ✅ "Presenter" label removed from the captions

## ✅ Phase 0: Online for the group
- ✅ Hosted on GitHub Pages with a permanent public link
- ⬜ Limit: each person's plan stays on their own device until Phase 4

## ✅ Phase 1: Deadline alerts
The base for cruise and flight modes. Open it from the **bell button** (top right), which also shows "Leave by …".
- ✅ **Return point:** the parked car, or a place in the sentence ("back at Union by 10"); Union Station if none is given (ship or airport later)
- ✅ **Must-leave time:** hard stop − walk/roll/streetcar time − buffer (10 min, 15 min step-free). Counts from the plan's last stop, or from your real location if you turn on "Use my location"
- ✅ **Soft alerts** at 60, 30 and 15 minutes before you need to leave, with "Show the way back"
- ✅ **Hard alert:** full-screen, keeps sounding, vibrating and speaking until someone taps "We're heading back"; can't be snoozed or closed with Escape; then draws the route back on the map
- ✅ **Sound for every alert:** chimes and an alarm made in the browser (no files), read-aloud text, vibration on phones, optional phone/desktop notifications. A live sound meter shows when audio is playing, so you can tell even with your volume muted. "Test sound" button in the panel
- ✅ **Previewing:** "Try" on each alert, "Test the hard alert", dragging the time scrub forward, and "Time to leave (hard alert)" in Adapt's demo controls
- 🔨 **Small convenience alerts:**
  - ✅ Green P rate changes: day/night rate switch times for 84 downtown lots (City of Toronto open data; the file is from 2019 and can't be fetched live, so a snapshot is built in)
  - ⬜ Rush-hour no-parking / tow zones (needs street-parking data; Green P lots aren't affected)
  - ✅ Last subway (around 1:30 am, from TTC's published hours) for late nights without a car
  - ✅ Venue closing in 30 minutes (OpenStreetMap hours)
  - ✅ Rain arriving (Open-Meteo), naming outdoor stops at risk
  - ✅ Sunset
  - ✅ Kitchen last call (estimated as 30 minutes before closing)
- Limit: alerts only fire while the page is open, until the phone-app step in Phase 5

## ⬜ Phase 2: Cruise mode ("port day")
- ⬜ Understand "our ship docks at 8, all aboard 4:30" and plan the day backwards from it
- ⬜ Research: Port of Toronto cruise schedule (is it readable by the app?) and where ships dock
- ⬜ Live ship position from ship-tracking (AIS) data 🔑 to catch late arrivals
- ⬜ Toronto Island ferry and harbour cruises as activities; ferry busyness from city ticket-count data (15-minute updates)

## ⬜ Phase 3: Flight mode ("layover")
- ⬜ Pearson (UP Express, ~25 min) and Billy Bishop (downtown)
- ⬜ Deadline = departure − check-in/security buffer − travel time
- ⬜ Live flight status 🔑: delays stretch the day, earlier departures move the hard alert

## ⬜ Phase 4: Real group collaboration
- ⬜ One live shared plan; everyone answers This-or-That on their own phone (small free backend, e.g. Firebase or Supabase)
- ⬜ Vote on swaps; "I'm tired" / "I'm hungry" buttons anyone can tap
- ⬜ Opt-in "where is everyone"
- ⬜ Cost splitting: who paid, who owes

## ⬜ Phase 5: Quality of life (pick any)
- ⬜ Real AI understanding of the sentence (Claude) 🔑
- ⬜ Dietary needs: vegetarian, halal, allergies (OpenStreetMap diet tags)
- ⬜ Washrooms layer (city open data / OpenStreetMap)
- ⬜ Bike Share Toronto as a way to get around (free live data)
- ⬜ Install on phone + offline day map
- ⬜ Add to calendar / send to group chat
- ⬜ More places, pulled live from OpenStreetMap
- ⬜ 19+ and kid-friendly modes
- ⬜ Free-admission windows (e.g. AGO free Wednesday evenings)
- ⬜ Multi-day trips with a hotel as the return point
- ⬜ Post-day recap: where you went, what you spent
- ⬜ Other languages for visitors

---

## Change log
- **2026-12-02:** Phase 1 shipped: deadline alerts with sound, voice, vibration and notifications, a hard alert, Green P / closing / rain / sunset / last-subway alerts, and an alerts panel.
- **2026-12-02:** Put online with GitHub Pages. Added "Avoid" understanding and per-person budget wording. Roadmap created.
