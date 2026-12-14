import { useEffect } from "react";
import { Link } from "react-router-dom";
import { X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "../context/AppContext";

const COMPARE_ROWS = [
  { label: "NIGHTLY RATE", render: (s, formatPrice) => `${formatPrice(s.price)} / night`, highlight: true },
  { label: "REGION", render: (s) => s.locationShort },
  { label: "TERRAIN", render: (s) => s.terrain },
  { label: "CAPACITY", render: (s) => `Up to ${s.guests} Guests · ${s.bedrooms} Bedrooms` },
  { label: "INTERIOR AREA", render: (s) => s.area },
  { label: "ELEVATION", render: (s) => s.elevation },
  { label: "HEARTH", render: (s) => s.fireplace },
  { label: "WELLNESS", render: (s) => s.wellness },
];

export default function CompareModal({ open, sanctuaries, onClose, onRemove }) {
  const { formatPrice } = useApp();

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && sanctuaries.length > 0 && (
        <div
          onClick={onClose}
          className="print:hidden fixed inset-0 z-[115] bg-[#141413]/75 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#FAF9F6] border border-[#E2DFD8] max-w-5xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="px-6 md:px-10 py-6 border-b border-[#E2DFD8] flex items-center justify-between bg-[#F6F5F1]">
              <div>
                <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                  SIDE-BY-SIDE EVALUATION
                </p>
                <h2 className="font-serif text-3xl font-normal">
                  Compare Sanctuaries
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close comparison"
                className="inline-flex items-center gap-2 text-[10px] tracking-editorial uppercase text-[#6B6A66] hover:text-[#1A1A1A]"
              >
                CLOSE <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Comparison Table */}
            <div className="overflow-auto p-6 md:p-10">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E2DFD8]">
                    <th className="w-44 pb-6 pr-4 align-bottom text-[9px] tracking-editorial uppercase text-[#6B6A66] font-normal">
                      RESIDENCE
                    </th>
                    {sanctuaries.map((s) => (
                      <th key={s.id} className="pb-6 px-4 align-top font-normal">
                        <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-[#E6E3DC] mb-3">
                          <img
                            src={s.image}
                            alt={s.name}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => onRemove(s.id)}
                            aria-label={`Remove ${s.name}`}
                            className="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#1A1A1A]/80 text-[#F6F5F1] flex items-center justify-center hover:bg-[#1A1A1A]"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="font-serif text-xl leading-snug">
                          {s.name}
                        </p>
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E2DFD8] text-xs">
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.label}>
                      <td className="py-4 pr-4 text-[9px] tracking-editorial uppercase text-[#6B6A66]">
                        {row.label}
                      </td>
                      {sanctuaries.map((s) => (
                        <td
                          key={s.id}
                          className={`py-4 px-4 ${
                            row.highlight
                              ? "font-medium text-[#1A1A1A]"
                              : "text-[#3A3936]"
                          }`}
                        >
                          {row.render(s, formatPrice)}
                        </td>
                      ))}
                    </tr>
                  ))}

                  {/* Action Row */}
                  <tr>
                    <td className="pt-6 pr-4" />
                    {sanctuaries.map((s) => (
                      <td key={s.id} className="pt-6 px-4">
                        <Link
                          to={`/sanctuary/${s.id}`}
                          onClick={onClose}
                          className="w-full py-3 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase inline-flex items-center justify-center gap-2 hover:bg-[#2F3A35] transition-colors"
                        >
                          VIEW STAY <ArrowRight className="w-3 h-3" />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}