# Dayweave — Toronto group day planner (RTA 863 prototype)

**Try it:** https://thatoneasiandiscord-art.github.io/dayweave/ · **What's next:** [ROADMAP.md](ROADMAP.md)

Describe your day in one sentence and Dayweave plans it for the whole group, using live public data:

- Weather: Open-Meteo
- TTC streetcars and service messages: UmoIQ public feed
- Opening hours and wheelchair access: OpenStreetMap (Nominatim)
- Walking and wheelchair routes: Valhalla (FOSSGIS)
- Street-safety context: Toronto Police Service open data
- Toronto Island ferry ticket counts (live) and Green P rate periods: City of Toronto open data
- Cruise ship calls: PortsToronto 2026 schedule (bundled)
- Events (optional, needs your own key in Settings): Ticketmaster Discovery

The whole app is one file, `index.html`. Open it in a browser, or run `serve.ps1` for a local server on port 8765.

Your plan, group answers and reports stay in your own browser (localStorage). Nothing is sent to a Dayweave server.
