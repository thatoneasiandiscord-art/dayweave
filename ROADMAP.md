# Dayweave roadmap

Live app: https://thatoneasiandiscord-art.github.io/dayweave/

We work one phase at a time. This file is updated whenever something ships.

**Key:** ✅ done · 🔨 in progress · ⬜ not started · 🔑 needs an API key (and a small free proxy so the key isn't public)

_Last updated: 2026-12-09_

---

## ✅ Already built
- ✅ Five steps from the mockups: Ask, Blend, See it, Adapt, Trust
- ✅ Live data: weather (Open-Meteo), TTC streetcars and messages, opening hours and wheelchair tags (OpenStreetMap), walking and wheelchair routes (Valhalla), street-safety context (Toronto Police open data), optional Ticketmaster events
- ✅ One-sentence planning: group size, budget, interests, start and hard-stop times, wheelchair needs, parked car
- ✅ Time ranges in the sentence (2026-12-09): "10am until 8pm", "11am to 7pm", "6-11pm", "between 11 and 5", "noon to 6", "after 2pm", "10am start", "end at 7pm", "wrap up at 9", "8pm to midnight"; a missing am/pm is taken from the other end, and prices or group sizes ("$30 to $40", "4 to 5 people") are never read as times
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

## ✅ Phase 2: Cruise mode ("port day")
Try it with the **Cruise port day** button under the sentence box.
- ✅ **Understands port days:** "our ship docks at 8, all aboard 4:30", "ship leaves at 6", "in port from 9 until 5", "back on board by 3", ship names ("the Viking Octantis"). If only the sailing time is given, all aboard = 30 min before. Missing times are filled from the port schedule, or assumed (8 am / 4:30 pm) and labelled as assumed
- ✅ **Plans around the ship:** the day starts 45 min after docking (getting off and through the terminal), the first leg and the trip back are TTC-or-taxi rides from the Port Lands, and all aboard is the hard stop with a 20-min buffer (25 step-free)
- ✅ **Where ships dock:** Cruise Ship Terminal, 8 Unwin Ave (Port Lands), shown on the map with ⚓
- ✅ **Port schedule:** PortsToronto's 2026 schedule (45 calls, Apr 16 to Oct 27) is built in; the page can't be read live by the app. It says which ships are in on the chosen day. 2027 dates aren't published yet, so in winter Dayweave uses the times you give
- ✅ **Phase 1 alerts point at the ship:** leave-in-60/30/15, then a hard "All aboard soon" alert and the route back to the terminal
- ✅ **"Ship late?" button:** adds 30 min at a time and re-plans the day
- ✅ **Toronto Island ferry** as a stop: winter uses the real Ward's Island timetable (boat out, boat back, "catch the 11:45 ferry back" alert, warning if the next boat is too late for the ship). Summer warns about 30–60 min lines back from 5 to 9 pm
- ✅ **Ferry busyness:** live City of Toronto ticket counts (15-minute intervals, loaded in the browser) plus typical crowds by month, day type and hour from 2023–2026
- ✅ **Harbour boat tour** as a seasonal stop (May to mid-October)
- ✅ Places you name in the sentence ("the Island", "the ROM") now get a boost in the plan
- ⬜ Live ship position (AIS) 🔑: aisstream.io didn't accept connections when tested on Dec 2; it needs a key plus a small server. The "Ship late?" button covers late arrivals for now

## ⬜ Top picks (next up)
The final demo is a **video**, so the first item is built for recording.
- ✅ **Demo mode for the video** (shipped 2026-12-09): open the app with `?demo` on the end of the link, or Settings → "Set up the demo day". It plays one real ship call (Victory I, Sat Jul 25 2026, from the PortsToronto schedule) in about 100 seconds, or 50 in fast mode:
  - the sentence types itself, then Blend, See it, a simulated rain swap in Adapt, the stops, the ferry crowd alert, the leave alerts at 60/30/15 minutes, the hard all-aboard alert and the route back to the ship, then Trust
  - a fixed date, a demo clock and steady weather, so every take looks the same; quiet stretches fast-forward
  - large on-screen captions (can be turned off), with sound and voice on or off
  - **Space** pauses, **→** skips ahead, **Esc** stops; "Play again" and "Exit demo" at the end
  - nothing is saved, so the group's real plan is untouched
- ⬜ **Shared live plan:** see Phase 4. Everyone answers on their own phone, votes on swaps and gets the same alerts
- ✅ **Live TTC elevator outages** (shipped 2026-12-09): a GitHub Action copies TTC's elevator and escalator alerts every 15 minutes to the `live-data` branch (browsers can't read alerts.ttc.ca directly). For step-free groups, any stop within 450 m of a station with an elevator out gets a ♿ line under it, an orange ♿ pin on the map and a "TTC (live)" entry in Adapt. It flags the station rather than rerouting the day. The video demo still uses the simulated "Osgoode elevator out" so every take looks the same.

## ✅ Quick wins (no keys needed), shipped 2026-12-09
- ✅ **Washrooms:** the nearest open City park washroom for each outdoor stop, with an accessible stall when the group needs step-free, hours, and a 🚻 pin on the map. Uses the City's live open/closed status for the next 7 days; for later dates, seasonal closures are ignored
- ✅ **Bike Share Toronto:** for legs over 1.2 km, "or Bike Share, about N min" with live bikes, e-bikes and free docks at the stations nearest each end (refreshed every 5 min; live counts only for today's plan). Not offered to step-free groups
- ✅ **Free city events:** the City of Toronto festivals & events feed, no key needed. The feed is ~250 MB and browsers can't read it, so a GitHub Action copies it daily (next 45 days, within 8 km of downtown) to `data/city-events.json`. Timed shows start at their set time; exhibits and markets can be visited any time they're open. At most two City events in a day plan. Ticketmaster still adds shows when a key is set
- ✅ **TTC fares in the budget:** $3.30 a ride tapping a card or PRESTO, with free transfers inside a 2-hour window. Each ride shows "$3.30 TTC fare" or "free transfer", the total shows "incl. $X TTC", and the budget includes fares when choosing places
- ✅ **Free-admission windows:** AGO free first-Wednesday nights (6–9 pm, not July/August) and ROM free third-Tuesday nights (4:30–8:30 pm) cost $0 in the plan and get a small boost; Fort York is now free (Toronto History Museums are free every day)
- The video demo stays the same every take: it uses only its own date's events and ignores today's live washroom status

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
- ✅ Regroup point (2026-12-09): under the time scrub, a big, easy-to-find, step-free meeting spot within about 10 minutes of where the group is at that time (indoors when it's raining or below freezing), with a 📍 pin on the map and "Copy for the group chat" (text plus a map link)
- ✅ Weather prep line (2026-12-09): "Bring:" at the top of the itinerary, from the hourly forecast over the outdoor stops and the trips between them: gloves and a hat, a warm or windproof layer, an umbrella, sunscreen (UV 6+), water (28°C+), and a lap blanket for a wheelchair user when it's near freezing. Each item says where and when
- ⬜ Install on phone + offline day map
- ⬜ Add to calendar / send to group chat
- ⬜ More places, pulled live from OpenStreetMap
- ⬜ 19+ and kid-friendly modes
- ⬜ Multi-day trips with a hotel as the return point
- ✅ Day recap (2026-12-09): "📸 Day recap" in See it: stops, distance, TTC fares, cost each and for the group against the budget, and the weather. Copy the text, or Share it with up to 6 photos on phones that support sharing files (photos stay on the device unless shared)
- ⬜ Other languages for visitors

---

## Change log
- **2026-12-09:** Weather prep line, regroup point and day recap shipped, and added to the video demo (now about 100 seconds). Also fixed: place names like "Nathan Phillips Square" or "Distillery District" were being counted as people in the group.
- **2026-12-09:** Live TTC elevator outages: copied every 15 min to the live-data branch; step-free plans flag stops near a station with an elevator out (stop line, map pin, Adapt, Trust).
- **2026-12-09:** Time ranges fixed: "10am until 8pm" now sets the start, and "11am to 7pm", "6-11pm", "between 11 and 5" set both ends (before, ranges were missed or only half read).
- **2026-12-09:** Quick wins shipped: washrooms (live status), Bike Share (live), free City of Toronto events (daily GitHub Action copy), TTC fares in the budget, AGO/ROM free nights, Fort York free.
- **2026-12-09:** Demo mode for the video shipped: `?demo` or Settings plays a whole port day in about 90 seconds with captions, the same way every take.
- **2026-12-09:** Roadmap: added Top picks (demo mode for the final video, shared plan, live TTC elevator outages), Quick wins, regroup point, weather prep and day recap.
- **2026-12-09:** Phase 2 shipped: cruise port days, PortsToronto schedule, ship-aware alerts, Toronto Island ferry (winter timetable, live and typical crowds), harbour boat tours, boost for places named in the sentence.
- **2026-12-02:** Phase 1 shipped: deadline alerts with sound, voice, vibration and notifications, a hard alert, Green P / closing / rain / sunset / last-subway alerts, and an alerts panel.
- **2026-12-02:** Put online with GitHub Pages. Added "Avoid" understanding and per-person budget wording. Roadmap created.
