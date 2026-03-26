
---

**Design and build a fully responsive, modern web app called** ***Evnt*** (or propose a better name) — a community-first event discovery platform for everyone, from major sports fixtures and live concerts to student nights and grassroots local meetups.

---

**Core Concept & Positioning**
This is not just an event listing site — it's a **social event network**. Users discover events through both algorithmic recommendations and their social circle. Anyone can post an event for free; visibility can be boosted through a paid promotion system. The tone is energetic, inclusive, and youthful without being exclusionary.

---

**Brand & Visual Identity**
Bold, modern, and high-energy. Use a dark-mode-first design with a vivid accent color (electric blue, neon coral, or a gradient — suggest the best fit for the brand). Clean sans-serif typography with strong typographic hierarchy. Design a simple, iconic SVG logo that feels dynamic and social — think motion, connection, crowd energy. Include a light mode toggle.

---

**Pages & Layout**

*Homepage / Discovery Feed*
- Sticky navbar: logo, search bar, category filters, Sign In / Sign Up, AI chat button, and a **Map View** toggle button
- Hero section: bold tagline + featured/trending events in a large visual carousel
- Horizontally scrollable category rows: Sports · Music · Student · Arts · Food · Networking · Community
- "Near You" section using mock location data
- "Friends Are Going" social feed section (showing events people you follow are attending)
- Trending this week + Newly posted sections

*Event Detail Page*
- Full-width event banner image (Unsplash)
- Event title, date/time, location (with map placeholder)
- Organiser profile, attendee count + avatar stack of friends going
- "Going" / "Interested" / "Share" CTAs
- Comment/discussion section
- Related events sidebar

*User Profile Page*
- Avatar, bio, follower/following count
- Tabs: Events Attending · Events Hosted · Past Events
- Follow button
- Social feed of their recent activity

*Create Event Page*
- Free to post: title, description, date/time, location, category, cover image upload
- Boost Event upsell card: clearly explain paid promotion tiers (Featured on Homepage, Category Spotlight, Push Notification Blast) with pricing
- Preview mode before publishing

*Social Feed / Following Tab*
- Chronological and algorithmic feed of events friends are posting, attending, or interested in
- Inline "I'm Going" reaction without leaving the feed

---

**Map Discovery View (Key Feature)**
Build a dedicated, full-screen **interactive map page** accessible via a "Map View" button in the navbar. This should be one of the most visually striking parts of the app.

*Base Map*
- Use a dark-styled map tile (e.g. a custom dark Mapbox/Leaflet style, or simulate one with a dark SVG/Canvas map of a city)
- Subtle grid or terrain lines in dark navy/charcoal, with street labels in muted tones
- The map should feel immersive — like a mission control dashboard for events

*Heatmap Layer*
- Render a **glowing heatmap overlay** showing event density and attendee concentration across the city
- High-density areas (many events or many attendees) pulse with a vivid neon glow — use the brand accent color (electric blue or coral) at full intensity
- Medium-density zones fade to a mid-tone (purple or amber)
- Low-density areas remain barely visible, just a faint warm glow
- The heatmap should feel alive — use a subtle CSS pulse/ripple animation on the hottest zones to suggest real-time crowd energy
- Include a legend in the bottom corner: Low · Medium · High · Packed

*Event Pins*
- Each event is also represented by a floating pin/marker on the map
- Pins are color-coded by category: Sports (green) · Music (pink) · Student (blue) · Arts (yellow) · Food (orange) · Networking (purple)
- Boosted/featured events get a glowing ring animation around their pin to stand out
- Hovering or tapping a pin opens a compact event card popup: cover image thumbnail, event name, date, attendee count, category badge, and a "View Event" button
- Pins cluster intelligently when zoomed out (show a number badge for clustered pins)

*Attendee Density Indicator*
- Each pin shows a small live-style attendee count badge
- As you zoom in, the heatmap dissolves and individual pins become more prominent
- As you zoom out, pins merge into clusters and the heatmap dominates

*Map Filters Panel*
- Floating filter panel on the left or top of the map (collapsible on mobile)
- Filter by: Date · Category · Price (Free/Paid) · Attending count (Hide small events / Show all)
- A "Show Friends Only" toggle that dims all events except those your followed users are attending — their pins glow with a distinct friend-indicator ring
- Active filters shown as removable pill tags above the map

*Split View Mode*
- A toggle to switch between: Full Map · Split (map left, event list right) · Full List
- In split view, hovering an event card on the right highlights its pin on the map and vice versa
- Smooth animated transition between view modes

*Zoom & Navigation*
- Zoom controls (+ / -) styled to match the app's dark UI
- "Find Events Near Me" button that recenters the map on mock user location
- Minimap thumbnail in the corner for orientation when zoomed in
- Smooth inertial panning and zoom animations

---

**AI Chat Function**
Floating chat button (bottom right) that opens a sleek chat drawer. The AI assistant can:
- Answer natural language queries: *"What's on this Saturday near me for under €20?"*
- Filter and surface events by mood, budget, group size, or vibe
- Say *"Show me on the map"* to fly the map view to relevant event clusters
- Suggest events based on past attendance or followed users
- The chat UI should feel premium — typing indicators, smooth message animations, suggested prompt chips

---

**Filters & Search**
- Filter panel: Date range · Event type · Price (Free / Paid) · Distance · Indoor/Outdoor · Age group
- Active filters shown as removable pill tags
- Sort by: Relevance · Date · Popularity · Trending

---

**Monetisation UI (Boost System)**
- On the Create Event page and organiser dashboard, surface clear upsell prompts
- Show a "Boosted" badge on promoted listings in the feed
- Boosted event pins on the map get a glowing animated ring to increase visibility
- Mock pricing tiers: Basic Boost / Featured / Premium Spotlight

---

**Interactions & Animations**
- Scroll-triggered fade and slide-ins throughout
- Card hover lifts with colored shadow
- Smooth drawer/modal transitions for event details and AI chat
- Skeleton loaders for all feed content
- Toast notifications for social actions (followed, going, shared)
- Map pin drop animation when events load in
- Heatmap fade-in on map page load with a subtle intensity build-up animation

---

**Mobile-First Responsiveness**
- Bottom navigation bar on mobile (Home · Search · Map · Create · Profile)
- Map view is full-screen on mobile with a swipeable bottom sheet for event details
- Pinch-to-zoom on the map
- Collapsible filter drawer on mobile map view
- Swipeable event cards in mobile discovery view
- Touch-optimised filter drawer

---

**Sample Data**
Populate with 15–20 realistic mock events spread across a real city's geography (use coordinates from a city like London, Amsterdam, or Brussels) across all categories — include event names, realistic descriptions, dates, lat/long coordinates, organiser profiles, attendee counts, and price tags. Distribute events unevenly across the city so the heatmap shows clear hot zones (city centre, entertainment district, university area) and quieter peripheral areas. Mix free community events with paid ticketed ones. Include 6–8 mock user profiles with followers, bios, and event history to make the social features feel alive.