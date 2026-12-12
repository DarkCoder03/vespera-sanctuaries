import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Heart, Share2, Minus, Plus, X } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { SANCTUARIES, formatINR } from "../data/sanctuaries";
import { useApp } from "../context/AppContext";

const DEC_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const JAN_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

export default function SanctuaryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { savedIds, toggleSave, setDraftReservation } = useApp();

  const sanctuary =
    SANCTUARIES.find((s) => s.id === id) || SANCTUARIES[3];
  const isSaved = savedIds.includes(sanctuary.id);

  const [startDay, setStartDay] = useState(18);
  const [endDay, setEndDay] = useState(21);
  const [guests, setGuests] = useState(2);
  const [addons, setAddons] = useState({ chef: false, transfer: false });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const nights = Math.max(1, endDay - startDay);
  const staySubtotal = nights * sanctuary.price;
  const conciergeFee = 12000;
  const chefFee = addons.chef ? 18000 : 0;
  const transferFee = addons.transfer ? 9500 : 0;
  const taxes = Math.round((staySubtotal + conciergeFee + chefFee + transferFee) * 0.12);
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

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#1A1A1A]">
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-6 md:px-14 pt-10 pb-24">
        {/* Breadcrumb & Title */}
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
              onClick={() => toggleSave(sanctuary.id)}
              className="inline-flex items-center gap-2 hover:opacity-70"
            >
              <Heart
                className={`w-3.5 h-3.5 ${isSaved ? "fill-[#1A1A1A]" : ""}`}
              />
              {isSaved ? "SAVED" : "SAVE"}
            </button>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 hover:opacity-70"
            >
              <Share2 className="w-3.5 h-3.5" />
              {copied ? "COPIED" : "SHARE"}
            </button>
          </div>
        </div>

        {/* Asymmetric Architectural Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-16">
          <div className="md:col-span-8 aspect-[16/10] overflow-hidden rounded-[4px] bg-[#E6E3DC]">
            <img
              src={sanctuary.gallery[0]}
              alt={sanctuary.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-4 grid grid-rows-2 gap-4">
            <div className="overflow-hidden rounded-[4px] bg-[#E6E3DC]">
              <img
                src={sanctuary.gallery[1]}
                alt="Sanctuary view"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-[4px] bg-[#E6E3DC]">
              <img
                src={sanctuary.gallery[2]}
                alt="Sanctuary surroundings"
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setLightboxOpen(true)}
                className="absolute bottom-4 right-4 bg-[#F6F5F1]/95 px-4 py-2 text-[9px] tracking-editorial uppercase hover:bg-white transition-colors"
              >
                VIEW ALL PHOTOS
              </button>
            </div>
          </div>
        </div>

        {/* Two-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-14">
            <div>
              <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-4">
                ARCHITECTURE & STILLNESS
              </p>
              <p className="text-sm leading-relaxed text-[#3A3936]">
                {sanctuary.description}
              </p>
            </div>

            {/* 4 Architectural Specs */}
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

            {/* Curated Amenities */}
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

            {/* Interactive Availability Calendar */}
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

          {/* Right Column: Sticky Reservation Card */}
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

              {/* Check-in / Check-out */}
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

              {/* Guests */}
              <div className="border border-[#E2DFD8] bg-[#F6F5F1] p-3.5 mt-3 flex items-center justify-between">
                <div>
                  <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-0.5">
                    GUESTS
                  </p>
                  <p className="text-xs font-medium">{guests} Guests</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="w-6 h-6 rounded-full border border-[#D4D0C7] flex items-center justify-center hover:border-[#1A1A1A]"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() =>
                      setGuests((g) => Math.min(sanctuary.guests, g + 1))
                    }
                    className="w-6 h-6 rounded-full border border-[#D4D0C7] flex items-center justify-center hover:border-[#1A1A1A]"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Optional Bespoke Services */}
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

              {/* Price Breakdown */}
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

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/95 flex flex-col items-center justify-center p-6">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 text-[#F6F5F1] hover:opacity-70"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-3 gap-4">
            {sanctuary.gallery.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Gallery ${i + 1}`}
                className="w-full aspect-[4/3] object-cover rounded-[2px]"
              />
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}