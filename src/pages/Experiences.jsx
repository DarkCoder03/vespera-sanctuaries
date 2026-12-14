import { useState } from "react";
import { ArrowRight, X, Clock, MapPin } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FadeIn from "../components/FadeIn";
import { useApp } from "../context/AppContext";

const CATEGORIES = ["All", "Wellness", "Culinary", "Expedition", "Aviation"];

const EXPERIENCES = [
  {
    id: "alpine-heli-transfer",
    category: "Aviation",
    title: "Private Alpine Heli-Transfer",
    location: "Zermatt · Shimla · Cortina",
    duration: "35–50 Minutes",
    price: 85000,
    summary:
      "Bypass mountain passes entirely with direct twin-engine helicopter transfers from private aviation terminals straight to your sanctuary's ridge.",
    image:
      "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "foraged-chefs-table",
    category: "Culinary",
    title: "Foraged Hearth & Chef's Table",
    location: "All Residences",
    duration: "3 Hours · Evening",
    price: 24000,
    summary:
      "A seven-course seasonal tasting menu prepared over live birch embers in your residence, sourced from surrounding orchards, pine forests, and alpine farms.",
    image:
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "nordic-thermal-ritual",
    category: "Wellness",
    title: "Cedar Sauna & Glacial Cold Plunge",
    location: "Himachal · Norway · Swiss Alps",
    duration: "2 Hours · Dawn or Dusk",
    price: 16000,
    summary:
      "Guided thermal contrast therapy pairing wood-fired Finnish cedar saunas, wild eucalyptus steam, and natural spring cold plunges followed by herbal infusions.",
    image:
      "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "dark-sky-observatory",
    category: "Expedition",
    title: "High-Altitude Dark-Sky Stargazing",
    location: "Ladakh · Udaipur · Dolomites",
    duration: "2.5 Hours · Night",
    price: 19500,
    summary:
      "An astronomer-led evening on your heated terrace with deep-sky telescopes, cashmere throws, and single-malt or spiced tea service beneath zero-light-pollution skies.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "dawn-fjord-rowing",
    category: "Expedition",
    title: "Still-Water Dawn Rowing & Tea",
    location: "Nainital · Aurland · Kyoto",
    duration: "90 Minutes · Sunrise",
    price: 14000,
    summary:
      "Glide across mirror-still mountain waters in a hand-built wooden skiff at first light, concluding with a private single-estate tea ceremony on the pier.",
    image: "/images/ian-keefe-OgcJIKRnRC8-unsplash.jpg",
  },
  {
    id: "in-residence-ayurveda",
    category: "Wellness",
    title: "Monsoon Forest Ayurvedic Sanctuary",
    location: "Coorg · Wayanad · Goa",
    duration: "2 Hours · Private Suite",
    price: 21000,
    summary:
      "Bespoke restorative bodywork using warm herbal oils and heated basalt stones, performed in your private open-air pavilion overlooking the rainforest canopy.",
    image: "/images/pexels-basiciggy-9566002.jpg",
  },
];

export default function Experiences() {
  const { formatPrice, showToast, user } = useApp();
  const [category, setCategory] = useState("All");
  const [selectedExp, setSelectedExp] = useState(null);
  const [guestName, setGuestName] = useState(user?.name || "");
  const [contact, setContact] = useState(user?.contact || "");
  const [preferredDate, setPreferredDate] = useState("December 2026");
  const [notes, setNotes] = useState("");

  const filtered =
    category === "All"
      ? EXPERIENCES
      : EXPERIENCES.filter((e) => e.category === category);

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    showToast(`Concierge request received for ${selectedExp.title}.`);
    setSelectedExp(null);
    setNotes("");
  };

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#1A1A1A]">
      <Navbar />

      {/* Editorial Header */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-14 pt-14 pb-10 border-b border-[#E2DFD8]">
        <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-3">
          BESPOKE ARRANGEMENTS
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h1 className="font-serif text-4xl md:text-6xl font-normal max-w-2xl leading-[1.08]">
            Unhurried rituals shaped by landscape and season.
          </h1>
          <p className="text-xs text-[#6B6A66] max-w-sm leading-relaxed">
            Every experience is arranged privately for your residence—never
            shared with outside guests, always paced to your schedule.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2.5 mt-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 text-[10px] tracking-editorial uppercase rounded-full border transition-colors ${
                category === cat
                  ? "bg-[#1A1A1A] text-[#F6F5F1] border-[#1A1A1A]"
                  : "border-[#E2DFD8] text-[#6B6A66] hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Experiences Editorial Grid */}
      <main className="max-w-[1440px] mx-auto px-6 md:px-14 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {filtered.map((exp, idx) => (
            <FadeIn key={exp.id} delay={(idx % 2) * 0.08}>
              <article className="group flex flex-col h-full">
                <div className="aspect-[16/10] overflow-hidden rounded-[4px] bg-[#E6E3DC] mb-6">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center justify-between text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-2">
                  <span>{exp.category}</span>
                  <span>FROM {formatPrice(exp.price)}</span>
                </div>

                <h2 className="font-serif text-3xl font-normal mb-3">
                  {exp.title}
                </h2>

                <p className="text-xs text-[#4A4945] leading-relaxed mb-5 flex-1">
                  {exp.summary}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E2DFD8]">
                  <div className="flex items-center gap-5 text-[11px] text-[#6B6A66]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> {exp.duration}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedExp(exp)}
                    className="inline-flex items-center gap-2 text-[10px] tracking-editorial uppercase border-b border-[#1A1A1A] pb-0.5 hover:opacity-70 transition-opacity"
                  >
                    REQUEST ARRANGEMENT <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </main>

      {/* Bespoke Experience Inquiry Modal */}
      {selectedExp && (
        <div
          onClick={() => setSelectedExp(null)}
          className="fixed inset-0 z-50 bg-[#1A1A1A]/75 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF9F6] border border-[#E2DFD8] max-w-md w-full p-8 relative"
          >
            <button
              type="button"
              onClick={() => setSelectedExp(null)}
              className="absolute top-6 right-6 text-[#6B6A66] hover:text-[#1A1A1A]"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-2">
              {selectedExp.category} · FROM {formatPrice(selectedExp.price)}
            </p>
            <h2 className="font-serif text-3xl font-normal mb-2">
              {selectedExp.title}
            </h2>
            <p className="text-xs text-[#6B6A66] mb-6">
              Our concierge desk will coordinate timing directly with your
              upcoming stay.
            </p>

            <form onSubmit={handleRequestSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-1.5">
                  GUEST NAME
                </label>
                <input
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full bg-white border border-[#D4D0C7] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-1.5">
                  EMAIL OR MOBILE
                </label>
                <input
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Preferred private contact"
                  className="w-full bg-white border border-[#D4D0C7] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-1.5">
                  PREFERRED WINDOW
                </label>
                <input
                  required
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full bg-white border border-[#D4D0C7] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-1.5">
                  SPECIAL NOTES (OPTIONAL)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Dietary preferences, number of guests, or sanctuary reference"
                  className="w-full bg-white border border-[#D4D0C7] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35] transition-colors"
              >
                SEND TO CONCIERGE
              </button>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}