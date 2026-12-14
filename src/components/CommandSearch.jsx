import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, ArrowRight, Compass, BookOpen, User } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { SANCTUARIES } from "../data/sanctuaries";
import { useApp } from "../context/AppContext";

const QUICK_LINKS = [
  { label: "All Sanctuaries", sub: "Browse all 12 private retreats", to: "/sanctuaries", icon: Compass },
  { label: "The Vespera Journal", sub: "Essays on architecture & stillness", to: "/journal", icon: BookOpen },
  { label: "Member Account", sub: "Itineraries, saved stays & concierge", to: "/account", icon: User },
];

export default function CommandSearch() {
  const navigate = useNavigate();
  const { formatPrice } = useApp();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("vespera:open-search", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("vespera:open-search", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      document.body.style.overflow = "";
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SANCTUARIES.slice(0, 5);
    return SANCTUARIES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.region.toLowerCase().includes(q) ||
        s.locationShort.toLowerCase().includes(q) ||
        s.terrain.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q)
    );
  }, [query]);

  const goTo = (path) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="print:hidden fixed inset-0 z-[120] bg-[#141413]/75 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl bg-[#FAF9F6] border border-[#E2DFD8] shadow-2xl overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3.5 px-6 py-4 border-b border-[#E2DFD8] bg-white">
              <Search className="w-4 h-4 text-[#6B6A66] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sanctuaries, regions, or terrain (e.g. Kyoto, Alpine, Goa)..."
                className="w-full bg-transparent text-sm text-[#1A1A1A] placeholder-[#9B9994] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-[10px] tracking-editorial uppercase text-[#6B6A66] hover:text-[#1A1A1A]"
                >
                  CLEAR
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close search"
                className="text-[#6B6A66] hover:text-[#1A1A1A] pl-2 border-l border-[#E2DFD8]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results Body */}
            <div className="max-h-[62vh] overflow-y-auto divide-y divide-[#E2DFD8]">
              {/* Sanctuaries Section */}
              <div className="p-4">
                <p className="px-2 pb-2 text-[9px] tracking-editorial uppercase text-[#6B6A66]">
                  {query.trim()
                    ? `MATCHING SANCTUARIES (${results.length})`
                    : "FEATURED SANCTUARIES"}
                </p>

                {results.length === 0 ? (
                  <p className="px-2 py-8 text-center text-xs text-[#6B6A66]">
                    No sanctuaries found for “{query}”. Try searching “Alpine”,
                    “Japan”, or “Lakeside”.
                  </p>
                ) : (
                  <div className="space-y-1">
                    {results.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => goTo(`/sanctuary/${item.id}`)}
                        className="w-full flex items-center justify-between gap-4 p-2.5 hover:bg-[#F2F0EA] transition-colors text-left group"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 object-cover rounded-[2px] bg-[#E6E3DC] shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-serif text-lg leading-snug truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#6B6A66] truncate">
                              {item.locationShort} · {item.terrain}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-xs font-medium">
                            {formatPrice(item.price)}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#6B6A66] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Quick Navigation */}
              {!query.trim() && (
                <div className="p-4 bg-[#F6F5F1]">
                  <p className="px-2 pb-2 text-[9px] tracking-editorial uppercase text-[#6B6A66]">
                    QUICK NAVIGATION
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {QUICK_LINKS.map((link) => {
                      const Icon = link.icon;
                      return (
                        <button
                          key={link.to}
                          type="button"
                          onClick={() => goTo(link.to)}
                          className="p-3 border border-[#E2DFD8] bg-[#FAF9F6] hover:border-[#1A1A1A] transition-colors text-left"
                        >
                          <Icon className="w-3.5 h-3.5 text-[#2F3A35] mb-2" />
                          <p className="text-xs font-medium">{link.label}</p>
                          <p className="text-[10px] text-[#6B6A66] mt-0.5">
                            {link.sub}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Hint */}
            <div className="px-6 py-2.5 border-t border-[#E2DFD8] bg-[#F6F5F1] flex items-center justify-between text-[10px] text-[#6B6A66]">
              <span>VESPERA DIRECTORY</span>
              <span>ESC TO CLOSE</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}