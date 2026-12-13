import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Printer, X } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { SANCTUARIES } from "../data/sanctuaries";
import { useApp } from "../context/AppContext";

export default function Account() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, logout, bookings, savedIds, formatPrice, cancelBooking } =
    useApp();
  const [activeTab, setActiveTab] = useState("stays");
  const [itineraryBooking, setItineraryBooking] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);

  const justBooked = searchParams.get("booked") === "true";
  const savedSanctuaries = SANCTUARIES.filter((s) => savedIds.includes(s.id));

  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  const handleConfirmCancel = () => {
    if (!cancelTarget) return;
    cancelBooking(cancelTarget.ref);
    setCancelTarget(null);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F6F5F1] text-[#1A1A1A]">
        <Navbar />
        <main className="max-w-xl mx-auto px-6 py-28 text-center">
          <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-3">
            PRIVATE ACCESS
          </p>
          <h1 className="font-serif text-4xl mb-4">
            Sign in to view your account.
          </h1>
          <p className="text-xs text-[#6B6A66] mb-8">
            Access your confirmed itineraries, saved sanctuaries, and private
            concierge desk.
          </p>
          <Link
            to="/login"
            className="inline-block px-8 py-3.5 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35]"
          >
            SIGN IN
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#1A1A1A]">
      <div className="print:hidden">
        <Navbar />
      </div>

      <main className="print:hidden max-w-[1440px] mx-auto px-6 md:px-14 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Sidebar */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="border border-[#E2DFD8] bg-[#FAF9F6] p-6">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-11 h-11 rounded-full bg-[#1A1A1A] text-[#F6F5F1] flex items-center justify-center text-xs tracking-wider font-medium">
                {user.initials}
              </div>
              <div className="min-w-0">
                <p className="font-serif text-xl truncate">{user.name}</p>
                <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66]">
                  {user.tier}
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-[#E2DFD8] space-y-1.5 text-[11px] text-[#6B6A66]">
              <p className="truncate">{user.contact}</p>
              <p className="text-[10px] tracking-editorial uppercase">
                ID: {user.memberId}
              </p>
            </div>
          </div>

          <div className="space-y-1">
            {[
              { id: "stays", label: "UPCOMING STAYS" },
              { id: "saved", label: "SAVED SANCTUARIES" },
              { id: "profile", label: "PROFILE & PRIVACY" },
              { id: "concierge", label: "CONCIERGE DESK" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 text-[10px] tracking-editorial uppercase transition-colors ${
                  activeTab === tab.id
                    ? "border-l-2 border-[#1A1A1A] text-[#1A1A1A] font-medium bg-[#FAF9F6]"
                    : "text-[#6B6A66] hover:text-[#1A1A1A]"
                }`}
              >
                {tab.label}
              </button>
            ))}

            <button
              onClick={handleSignOut}
              className="w-full text-left px-4 py-3 text-[10px] tracking-editorial uppercase text-[#6B6A66] hover:text-[#1A1A1A] mt-4"
            >
              SIGN OUT
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <section className="lg:col-span-9 space-y-10">
          {justBooked && (
            <div className="border border-[#2F3A35] bg-[#2F3A35] text-[#F6F5F1] px-6 py-4 text-xs">
              Reservation confirmed. Your dedicated Vespera concierge has been
              assigned and your itinerary is ready below.
            </div>
          )}

          <div>
            <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-2">
              {user.tier} · {user.memberId}
            </p>
            <h1 className="font-serif text-4xl font-normal">
              Good afternoon, {user.name}.
            </h1>
          </div>

          {activeTab === "stays" && (
            <div className="space-y-6">
              {bookings.map((b) => {
                const isCancelled = b.status === "Cancelled";
                return (
                  <div
                    key={b.ref}
                    className={`border border-[#E2DFD8] bg-[#FAF9F6] grid grid-cols-1 md:grid-cols-12 transition-opacity ${
                      isCancelled ? "opacity-70" : ""
                    }`}
                  >
                    <div className="md:col-span-5 aspect-[16/11] md:aspect-auto bg-[#E6E3DC]">
                      <img
                        src={b.image}
                        alt={b.sanctuaryName}
                        className={`w-full h-full object-cover ${
                          isCancelled ? "grayscale" : ""
                        }`}
                      />
                    </div>
                    <div className="md:col-span-7 p-7 flex flex-col justify-between gap-6">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] tracking-editorial uppercase text-[#6B6A66]">
                            REF #{b.ref}
                          </span>
                          <span
                            className={`px-3 py-1 text-[9px] tracking-editorial uppercase ${
                              isCancelled
                                ? "bg-[#E2DFD8] text-[#6B6A66]"
                                : "bg-[#2F3A35] text-[#F6F5F1]"
                            }`}
                          >
                            {b.status}
                          </span>
                        </div>
                        <h2 className="font-serif text-3xl font-normal mb-1">
                          {b.sanctuaryName}
                        </h2>
                        <p className="text-xs text-[#6B6A66] mb-4">{b.region}</p>
                        <p className="text-xs">
                          {b.checkIn} — {b.checkOut} · {b.guests} Guests ·{" "}
                          <span className="font-medium">
                            {formatPrice(b.total)}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setItineraryBooking(b)}
                          className="px-5 py-2.5 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35]"
                        >
                          VIEW ITINERARY
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab("concierge")}
                          className="px-5 py-2.5 border border-[#1A1A1A] text-[10px] tracking-editorial uppercase hover:bg-[#1A1A1A] hover:text-[#F6F5F1] transition-colors"
                        >
                          MESSAGE CONCIERGE
                        </button>
                        {!isCancelled && (
                          <button
                            type="button"
                            onClick={() => setCancelTarget(b)}
                            className="px-3 py-2.5 text-[10px] tracking-editorial uppercase text-[#6B6A66] hover:text-[#1A1A1A] underline underline-offset-4 ml-auto"
                          >
                            CANCEL STAY
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "saved" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {savedSanctuaries.map((s) => (
                <Link key={s.id} to={`/sanctuary/${s.id}`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden rounded-[4px] bg-[#E6E3DC] mb-3">
                    <img
                      src={s.image}
                      alt={s.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66]">
                    {s.region}
                  </p>
                  <h3 className="font-serif text-2xl">{s.name}</h3>
                  <p className="text-xs font-medium mt-1">
                    From {formatPrice(s.price)} / night
                  </p>
                </Link>
              ))}
            </div>
          )}

          {activeTab === "profile" && (
            <div className="border border-[#E2DFD8] bg-[#FAF9F6] p-8 space-y-6">
              <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66]">
                MEMBER DETAILS
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                <div>
                  <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                    FULL NAME
                  </p>
                  <p className="font-medium">{user.name}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                    MEMBER ID
                  </p>
                  <p className="font-medium">{user.memberId}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                    EMAIL ADDRESS
                  </p>
                  <p className="font-medium">{user.email}</p>
                </div>
                <div>
                  <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                    MOBILE NUMBER
                  </p>
                  <p className="font-medium">{user.phone}</p>
                </div>
              </div>
              <p className="text-[11px] text-[#6B6A66] pt-4 border-t border-[#E2DFD8]">
                Privacy Status: Zero-Spam Protected. Your contact details are
                never shared or used for marketing.
              </p>
            </div>
          )}

          {activeTab === "concierge" && (
            <div className="border border-[#E2DFD8] bg-[#FAF9F6] p-8 space-y-4">
              <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66]">
                PRIVATE CONCIERGE DESK
              </p>
              <p className="font-serif text-2xl">
                Your dedicated house host is available 24/7.
              </p>
              <p className="text-xs text-[#6B6A66] leading-relaxed max-w-lg">
                For private transfers, chef pairings, or bespoke stay
                preparations, reach our desk at concierge@vespera.in or use the
                Concierge button at the bottom-right corner.
              </p>
            </div>
          )}
        </section>
      </main>

      {/* Cancel Reservation Confirmation Modal */}
      {cancelTarget && (
        <div className="print:hidden fixed inset-0 z-50 bg-[#1A1A1A]/75 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-[#FAF9F6] border border-[#E2DFD8] max-w-md w-full p-8 relative">
            <button
              type="button"
              onClick={() => setCancelTarget(null)}
              className="absolute top-6 right-6 text-[#6B6A66] hover:text-[#1A1A1A]"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-2">
              REF #{cancelTarget.ref}
            </p>
            <h2 className="font-serif text-3xl font-normal mb-3">
              Cancel this reservation?
            </h2>
            <p className="text-xs text-[#4A4945] leading-relaxed mb-7">
              Your stay at{" "}
              <span className="font-medium text-[#1A1A1A]">
                {cancelTarget.sanctuaryName}
              </span>{" "}
              ({cancelTarget.checkIn} – {cancelTarget.checkOut}) qualifies for
              complimentary cancellation with a full refund.
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="flex-1 py-3 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35]"
              >
                CONFIRM CANCELLATION
              </button>
              <button
                type="button"
                onClick={() => setCancelTarget(null)}
                className="flex-1 py-3 border border-[#D4D0C7] text-[10px] tracking-editorial uppercase hover:border-[#1A1A1A]"
              >
                KEEP STAY
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Printable Luxury Itinerary Modal */}
      {itineraryBooking && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/75 print:bg-white print:static flex items-center justify-center p-6 print:p-0">
          <div className="bg-[#FAF9F6] print:bg-white border border-[#E2DFD8] print:border-0 max-w-2xl w-full p-8 md:p-12 relative max-h-[90vh] overflow-y-auto print:max-h-none">
            <div className="print:hidden flex items-center justify-end gap-4 mb-6">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35]"
              >
                <Printer className="w-3.5 h-3.5" /> PRINT / SAVE PDF
              </button>
              <button
                type="button"
                onClick={() => setItineraryBooking(null)}
                className="text-[#6B6A66] hover:text-[#1A1A1A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between pb-6 border-b border-[#E2DFD8]">
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo.png"
                  alt="Vespera"
                  className="w-6 h-6 object-contain rounded-full"
                />
                <span className="text-[11px] tracking-[0.24em] uppercase font-medium">
                  VESPERA SANCTUARIES
                </span>
              </div>
              <span className="text-[10px] tracking-editorial uppercase text-[#6B6A66]">
                {itineraryBooking.status.toUpperCase()} · #{itineraryBooking.ref}
              </span>
            </div>

            <div className="py-8 border-b border-[#E2DFD8]">
              <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-2">
                {itineraryBooking.region}
              </p>
              <h2 className="font-serif text-4xl font-normal mb-2">
                {itineraryBooking.sanctuaryName}
              </h2>
              <p className="text-xs text-[#6B6A66]">
                Prepared exclusively for {user.name} ({user.memberId})
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-7 border-b border-[#E2DFD8] text-xs">
              <div>
                <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                  CHECK-IN
                </p>
                <p className="font-medium">{itineraryBooking.checkIn}</p>
                <p className="text-[11px] text-[#6B6A66]">From 15:00</p>
              </div>
              <div>
                <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                  CHECK-OUT
                </p>
                <p className="font-medium">{itineraryBooking.checkOut}</p>
                <p className="text-[11px] text-[#6B6A66]">Until 11:00</p>
              </div>
              <div>
                <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                  GUESTS
                </p>
                <p className="font-medium">{itineraryBooking.guests} Guests</p>
              </div>
              <div>
                <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                  TOTAL SETTLED
                </p>
                <p className="font-medium">
                  {formatPrice(itineraryBooking.total)}
                </p>
              </div>
            </div>

            <div className="pt-7 space-y-3 text-xs text-[#4A4945]">
              <p className="text-[10px] tracking-editorial uppercase text-[#1A1A1A] font-medium">
                ARRIVAL & CONCIERGE PROTOCOL
              </p>
              <p className="leading-relaxed">
                Your private house host will greet you upon arrival with hearth
                and tea service prepared. For last-minute flight or transfer
                updates, contact our 24/7 private desk at{" "}
                <span className="font-medium text-[#1A1A1A]">
                  +91 22 6104 8800
                </span>{" "}
                or{" "}
                <span className="font-medium text-[#1A1A1A]">
                  concierge@vespera.in
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}