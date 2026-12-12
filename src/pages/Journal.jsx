import { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ARTICLES = [
  {
    id: 1,
    category: "ARCHITECTURE",
    date: "NOVEMBER 2026",
    readTime: "6 MIN READ",
    title: "The Acoustic Luxury of Raw Timber and Snow",
    excerpt:
      "Why the quietest sanctuaries in the Himalayas and Alps rely on dry-stacked stone, charred cedar, and deliberate spatial restraint.",
    body: "True luxury is rarely loud. Across our residences in Himachal, Kumaon, and Zermatt, acoustics are treated with the same reverence as natural light. Heavy European larch, triple-glazed panes, and deep snow-insulated roofs absorb exterior noise until only wind and hearth remain.",
    image: "/images/emil-karlsen-7tcWP16QZ74-unsplash.jpg",
  },
  {
    id: 2,
    category: "STILLNESS",
    date: "OCTOBER 2026",
    readTime: "4 MIN READ",
    title: "Winter Rituals: Sauna, Cold Plunge, and Unhurried Mornings",
    excerpt:
      "A seasonal guide to slowing down at high altitude—from dawn cedar saunas to single-estate tea pairings.",
    body: "When guests arrive at a Vespera sanctuary, the first 24 hours are intentionally unscheduled. No itineraries, no notifications—just a warm hearth, cold mountain air, and the quiet rhythm of alternating heat and glacial water.",
    image: "/images/inggrid-koe-kbKEuU-YElw-unsplash.jpg",
  },
  {
    id: 3,
    category: "CRAFT",
    date: "SEPTEMBER 2026",
    readTime: "5 MIN READ",
    title: "Dry-Stacked Slate Artisans of the Kumaon Ridge",
    excerpt:
      "Inside the three-year collaboration with local Uttarakhand masons who built the Kumaon Stone Pavilion without a single drop of mortar.",
    body: "Every wall at the Kumaon Stone Pavilion was hand-fitted using centuries-old Himalayan joinery. The result is a residence that breathes with the monsoon and anchors seamlessly into the surrounding pine forest.",
    image: "/images/vertical-shot-beautiful-green-trees-forest-foggy-table.jpg",
  },
];

export default function Journal() {
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#1A1A1A]">
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-6 md:px-14 pt-14 pb-24">
        <div className="border-b border-[#E2DFD8] pb-10 mb-14">
          <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-3">
            THE VESPERA JOURNAL
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-normal max-w-2xl">
            Notes on architecture, solitude, and slow travel.
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {ARTICLES.map((art) => (
            <article
              key={art.id}
              onClick={() => setActiveArticle(art)}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-[4px] bg-[#E6E3DC] mb-5">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-2">
                {art.category} · {art.date}
              </p>
              <h2 className="font-serif text-2xl font-normal mb-3 group-hover:opacity-75">
                {art.title}
              </h2>
              <p className="text-xs text-[#6B6A66] leading-relaxed mb-4">
                {art.excerpt}
              </p>
              <span className="inline-flex items-center gap-2 text-[10px] tracking-editorial uppercase border-b border-[#1A1A1A] pb-0.5">
                READ ESSAY <ArrowRight className="w-3 h-3" />
              </span>
            </article>
          ))}
        </div>
      </main>

      {/* Editorial Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/75 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-[#FAF9F6] border border-[#E2DFD8] max-w-2xl w-full max-h-[85vh] overflow-y-auto p-8 md:p-12 relative">
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-6 right-6 text-[#6B6A66] hover:text-[#1A1A1A]"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-3">
              {activeArticle.category} · {activeArticle.readTime}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-normal mb-6">
              {activeArticle.title}
            </h2>
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="w-full aspect-[16/9] object-cover rounded-[2px] mb-6"
            />
            <p className="text-sm leading-relaxed text-[#3A3936]">
              {activeArticle.body}
            </p>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}