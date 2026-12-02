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

## ⬜ Phase 1: Deadline alerts
The base for cruise and flight modes.
- ⬜ **Return point:** where the group must be and by when (car today; ship or airport later)
- ⬜ **Must-leave time** worked out live from where you are (walk/TTC time + buffer)
- ⬜ **Soft alerts** at 60, 30 and 15 minutes before you need to leave
- ⬜ **Hard alert:** full-screen, keeps sounding/vibrating, only cleared by "We're heading back", then shows the route back
- ⬜ **Small convenience alerts:**
  - ⬜ Green P rate changes (Toronto open data)
  - ⬜ Rush-hour no-parking / tow zones
  - ⬜ Last streetcar
  - ⬜ Venue closing in 30 minutes
  - ⬜ Rain arriving within the hour
  - ⬜ Sunset
  - ⬜ Kitchen last call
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
- **2026-12-02:** Put online with GitHub Pages. Added "Avoid" understanding and per-person budget wording. Roadmap created.
