# Vespera Sanctuaries

A Quiet Luxury web platform for discovering and reserving private architectural cabins and remote nature retreats across India, Europe, Japan, and North America.

## Key Features

- **Editorial Booking Dock:** Custom-built location, interactive date-range calendar, guest counter, and terrain popovers with zero native browser dropdowns.
- **Explore & Monochrome Map View:** Filter 12 curated sanctuaries by terrain, region, price, and bedrooms, with a toggleable keyless OpenStreetMap view featuring interactive price pins synced to card hover states.
- **Sanctuary Detail & Lightbox:** Fixed-stage full-screen photo carousel with keyboard navigation (`ArrowLeft`, `ArrowRight`, `Esc`), live night/add-on pricing calculator, and interactive availability calendar.
- **Multi-Currency Switcher:** Live conversion across `INR`, `USD`, `EUR`, and `CHF` persisted in `localStorage` across listings, map pins, checkout, and itineraries.
- **Member Access & Itinerary Management:** Email/mobile authentication flow, wishlist persistence, booking cancellation modal, printable PDF itinerary sheet, and a 24/7 slide-over Concierge Drawer.

## Tech Stack

- **Frontend:** React, Vite, React Router DOM
- **Styling & Motion:** Tailwind CSS, Framer Motion, Lucide React
- **Mapping:** Leaflet + OpenStreetMap (monochrome CSS tile styling)

## Local Setup

```bash
git clone [https://github.com/DarkCoder03/vespera-sanctuaries.git](https://github.com/DarkCoder03/vespera-sanctuaries.git)
cd vespera-sanctuaries
npm install
npm run dev