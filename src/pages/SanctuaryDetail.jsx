import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Heart,
  Share2,
  Minus,
  Plus,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FadeIn from "../components/FadeIn";
import { SANCTUARIES, FALLBACK_IMAGE, formatINR } from "../data/sanctuaries";
import { useApp } from "../context/AppContext";

const DEC_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const JAN_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

export default function SanctuaryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { savedIds, toggleSave, setDraftReservation } = useApp();

  const sanctuary = SANCTUARIES.find((s) => s.id === id) || SANCTUARIES[0];
  const isSaved = savedIds.includes(sanctuary.id);

  const [startDay, setStartDay] = useState(18);
  const [endDay, setEndDay] = useState(21);
  const [guests, setGuests] = useState(2);
  const [addons, setAddons] = useState({ chef: false, transfer: false });
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [copied, setCopied] = useState(false);

  const totalPhotos = sanctuary.gallery.length;

  // Lock background scrolling & enable keyboard navigation when Lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((i) => (i + 1) % totalPhotos);
      if (e.key === "ArrowLeft")
        setLightboxIndex((i) => (i - 1 + totalPhotos) % totalPhotos);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, totalPhotos]);

  const nights = Math.max(1, endDay - startDay);
  const staySubtotal = nights * sanctuary.price;
  const conciergeFee = 12000;
  const chefFee = addons.chef ? 18000 : 0;
  const transferFee = addons.transfer ? 9500 : 0;
  const taxes = Math.round(
    (staySubtotal + conciergeFee + chefFee + transferFee) * 0.12
  );
  const total = staySubtotal + conciergeFee + chefFee + transferFee + taxes;

  const handleDateClick = (day) => {
    if (day <= startDay || endDay - startDay >= 1) {
      setStartDay(day);
      setEndDay(Math.min(31, day + 3));
    } else {
      setEndDay(day);
    }
  };

  const handleReserve = () => {
    setDraftReservation({
      sanctuaryId: sanctuary.id,
      checkIn: `Dec ${startDay}, 2026`,
      checkOut: `Dec ${endDay}, 2026`,
      nights,
      guests,
      addons,
    });
    navigate("/checkout");
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#1A1A1A]">
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-6 md:px-14 pt-10 pb-24">
        <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-3">
          <Link to="/sanctuaries" className="hover:text-[#1A1A1A]">
            SANCTUARIES
          </Link>{" "}
          / {sanctuary.region}
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="font-serif text-4xl md:text-5xl font-normal mb-2">
              {sanctuary.name}
            </h1>
            <p className="text-xs text-[#6B6A66]">
              {sanctuary.locationShort} · Up to {sanctuary.guests} Guests ·{" "}
              {sanctuary.bedrooms} Bedrooms
            </p>
          </div>

          <div className="flex items-center gap-6 text-[10px] tracking-editorial uppercase">
            <button
              type="button"
              onClick={() => toggleSave(sanctuary.id)}
              className="inline-flex items-center gap-2 hover:opacity-70"
            >
              <Heart
                className={`w-3.5 h-3.5 ${isSaved ? "fill-[#1A1A1A]" : ""}`}
              />
              {isSaved ? "SAVED" : "SAVE"}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 hover:opacity-70"
            >
              <Share2 className="w-3.5 h-3.5" />
              {copied ? "COPIED" : "SHARE"}
            </button>
          </div>
        </div>

        {/* Clickable Asymmetric Gallery */}
        <FadeIn className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16">
          <div
            onClick={() => setLightboxIndex(0)}
            className="md:col-span-8 aspect-[16/10] overflow-hidden rounded-[4px] bg-[#E6E3DC] cursor-pointer group"
          >
            <img
              src={sanctuary.gallery[0]}
              alt={sanctuary.name}
              onError={handleImgError}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-4">
            <div
              onClick={() => setLightboxIndex(1)}
              className="aspect-[16/10] md:aspect-auto overflow-hidden rounded-[4px] bg-[#E6E3DC] cursor-pointer group"
            >
              <img
                src={sanctuary.gallery[1]}
                alt="Sanctuary interior"
                onError={handleImgError}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div
              onClick={() => setLightboxIndex(2)}
              className="relative aspect-[16/10] md:aspect-auto overflow-hidden rounded-[4px] bg-[#E6E3DC] cursor-pointer group"
            >
              <img
                src={sanctuary.gallery[2]}
                alt="Sanctuary surroundings"
                onError={handleImgError}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(0);
                }}
                className="absolute bottom-4 right-4 bg-[#F6F5F1]/95 px-4 py-2 text-[9px] tracking-editorial uppercase hover:bg-white transition-colors"
              >
                VIEW ALL {totalPhotos} PHOTOS
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7 space-y-14">
            <div>
              <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-4">
                ARCHITECTURE & STILLNESS
              </p>
              <p className="text-sm leading-relaxed text-[#3A3936]">
                {sanctuary.description}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-7 border-y border-[#E2DFD8]">
              {[
                { label: "AREA", val: sanctuary.area },
                { label: "ELEVATION", val: sanctuary.elevation },
                { label: "FIREPLACE", val: sanctuary.fireplace },
                { label: "WELLNESS", val: sanctuary.wellness },
              ].map((spec) => (
                <div key={spec.label}>
                  <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1.5">
                    {spec.label}
                  </p>
                  <p className="text-xs font-medium">{spec.val}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-serif text-3xl font-normal mb-6">
                Curated Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
                {sanctuary.amenities.map((a) => (
                  <div
                    key={a.name}
                    className="flex items-center justify-between py-4 border-b border-[#E2DFD8]"
                  >
                    <span className="text-xs font-medium">{a.name}</span>
                    <span className="text-[9px] tracking-editorial uppercase text-[#6B6A66]">
                      {a.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-normal mb-1.5">
                Availability
              </h2>
              <p className="text-xs text-[#6B6A66] mb-6">
                Select a check-in date below. Selected window: Dec {startDay} –
                Dec {endDay}, 2026 ({nights} nights).
              </p>

              <div className="border border-[#E2DFD8] bg-[#FAF9F6] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-10">
                <div>
                  <p className="text-[10px] tracking-editorial uppercase mb-4">
                    DECEMBER 2026
                  </p>
                  <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
                    {["M", "T", "W", "T", "F", "S", "S"].map((d, idx) => (
                      <span key={idx} className="text-[#6B6A66] py-1 text-[10px]">
                        {d}
                      </span>
                    ))}
                    <span />
                    {DEC_DAYS.map((day) => {
                      const isEdge = day === startDay || day === endDay;
                      const isBetween = day > startDay && day < endDay;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => handleDateClick(day)}
                          className={`py-1.5 transition-colors ${
                            isEdge
                              ? "bg-[#1A1A1A] text-[#F6F5F1]"
                              : isBetween
                              ? "bg-[#E6E3DC] text-[#1A1A1A]"
                              : "hover:bg-[#E2DFD8]/60"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-[10px] tracking-editorial uppercase mb-4">
                    JANUARY 2027
                  </p>
                  <div className="grid grid-cols-7 gap-1 text-center text-[11px] text-[#6B6A66]">
                    {["M", "T", "W", "T", "F", "S", "S"].map((d, idx) => (
                      <span key={idx} className="py-1 text-[10px]">
                        {d}
                      </span>
                    ))}
                    <span />
                    <span />
                    <span />
                    <span />
                    {JAN_DAYS.map((day) => (
                      <span key={day} className="py-1.5">
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Reservation Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 border border-[#E2DFD8] bg-[#FAF9F6] p-8">
              <div className="flex items-baseline justify-between pb-6 border-b border-[#E2DFD8]">
                <p>
                  <span className="font-serif text-3xl">
                    {formatINR(sanctuary.price)}
                  </span>{" "}
                  <span className="text-xs text-[#6B6A66] italic">/ night</span>
                </p>
                <span className="text-[9px] tracking-editorial uppercase text-[#6B6A66]">
                  3 NIGHTS MIN
                </span>
              </div>

              <div className="grid grid-cols-2 border border-[#E2DFD8] mt-6 bg-[#F6F5F1]">
                <div className="p-3.5 border-r border-[#E2DFD8]">
                  <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                    CHECK-IN
                  </p>
                  <p className="text-xs font-medium">Dec {startDay}, 2026</p>
                </div>
                <div className="p-3.5">
                  <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                    CHECK-OUT
                  </p>
                  <p className="text-xs font-medium">Dec {endDay}, 2026</p>
                </div>
              </div>

              <div className="border border-[#E2DFD8] bg-[#F6F5F1] p-3.5 mt-3 flex items-center justify-between">
                <div>
                  <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-0.5">
                    GUESTS
                  </p>
                  <p className="text-xs font-medium">{guests} Guests</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="w-6 h-6 rounded-full border border-[#D4D0C7] flex items-center justify-center hover:border-[#1A1A1A]"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setGuests((g) => Math.min(sanctuary.guests, g + 1))
                    }
                    className="w-6 h-6 rounded-full border border-[#D4D0C7] flex items-center justify-center hover:border-[#1A1A1A]"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-3 pb-6 border-b border-[#E2DFD8]">
                <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66]">
                  OPTIONAL BESPOKE SERVICES
                </p>
                <label className="flex items-center justify-between text-xs cursor-pointer">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={addons.chef}
                      onChange={(e) =>
                        setAddons((a) => ({ ...a, chef: e.target.checked }))
                      }
                      className="accent-[#1A1A1A]"
                    />
                    Private Chef
                  </span>
                  <span className="text-[#6B6A66]">+ ₹18,000</span>
                </label>

                <label className="flex items-center justify-between text-xs cursor-pointer">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={addons.transfer}
                      onChange={(e) =>
                        setAddons((a) => ({ ...a, transfer: e.target.checked }))
                      }
                      className="accent-[#1A1A1A]"
                    />
                    Airport Transfer
                  </span>
                  <span className="text-[#6B6A66]">+ ₹9,500</span>
                </label>
              </div>

              <div className="py-5 space-y-2.5 text-xs border-b border-[#E2DFD8]">
                <div className="flex justify-between">
                  <span className="text-[#6B6A66]">
                    {nights} nights × {formatINR(sanctuary.price)}
                  </span>
                  <span>{formatINR(staySubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6A66]">Concierge fee</span>
                  <span>{formatINR(conciergeFee)}</span>
                </div>
                {addons.chef && (
                  <div className="flex justify-between">
                    <span className="text-[#6B6A66]">Private Chef</span>
                    <span>{formatINR(chefFee)}</span>
                  </div>
                )}
                {addons.transfer && (
                  <div className="flex justify-between">
                    <span className="text-[#6B6A66]">Airport Transfer</span>
                    <span>{formatINR(transferFee)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#6B6A66]">Taxes (12%)</span>
                  <span>{formatINR(taxes)}</span>
                </div>
              </div>

              <div className="flex items-baseline justify-between py-5">
                <span className="text-xs font-medium">Total</span>
                <span className="font-serif text-2xl">{formatINR(total)}</span>
              </div>

              <button
                type="button"
                onClick={handleReserve}
                className="w-full py-3.5 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35] transition-colors"
              >
                REQUEST RESERVATION
              </button>

              <p className="text-[11px] text-[#6B6A66] text-center mt-4">
                Complimentary cancellation up to 14 days prior.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Fixed-Stage Full-Screen Lightbox */}
      {lightboxIndex !== null && (
        <div
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[100] bg-[#121211]/95 backdrop-blur-md flex flex-col justify-between p-5 md:p-8 text-[#F6F5F1]"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between max-w-6xl w-full mx-auto"
          >
            <span className="text-[10px] tracking-editorial uppercase text-[#D6D4CE]">
              {sanctuary.name} — 0{lightboxIndex + 1} / 0{totalPhotos}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="inline-flex items-center gap-2 px-4 py-2 border border-white/30 bg-white/10 text-[10px] tracking-editorial uppercase hover:bg-white hover:text-[#1A1A1A] transition-colors"
            >
              CLOSE <X className="w-4 h-4" />
            </button>
          </div>

          {/* Fixed-Height Image Stage (prevents portrait/landscape jumping) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full mx-auto flex items-center justify-center my-4"
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((i) => (i - 1 + totalPhotos) % totalPhotos)
              }
              aria-label="Previous photo"
              className="z-10 shrink-0 w-11 h-11 border border-white/25 bg-black/40 flex items-center justify-center hover:bg-white hover:text-[#1A1A1A] transition-colors mr-3 md:mr-6"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="w-full h-[60vh] md:h-[68vh] bg-[#1A1A1A] border border-white/10 flex items-center justify-center overflow-hidden rounded-[2px]">
              <img
                src={sanctuary.gallery[lightboxIndex]}
                alt={`${sanctuary.name} view ${lightboxIndex + 1}`}
                onError={handleImgError}
                className="w-full h-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex((i) => (i + 1) % totalPhotos)}
              aria-label="Next photo"
              className="z-10 shrink-0 w-11 h-11 border border-white/25 bg-black/40 flex items-center justify-center hover:bg-white hover:text-[#1A1A1A] transition-colors ml-3 md:ml-6"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Fixed Thumbnail Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex justify-center gap-2.5 overflow-x-auto py-1"
          >
            {sanctuary.gallery.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`w-16 h-11 shrink-0 overflow-hidden border transition-all ${
                  idx === lightboxIndex
                    ? "border-white opacity-100 scale-105"
                    : "border-white/20 opacity-45 hover:opacity-80"
                }`}
              >
                <img
                  src={img}
                  alt=""
                  onError={handleImgError}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}