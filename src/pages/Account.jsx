import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { SANCTUARIES, formatINR } from "../data/sanctuaries";
import { useApp } from "../context/AppContext";

export default function Account() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, logout, bookings, savedIds } = useApp();
  const [activeTab, setActiveTab] = useState("stays");

  const justBooked = searchParams.get("booked") === "true";
  const savedSanctuaries = SANCTUARIES.filter((s) => savedIds.includes(s.id));

  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F6F5F1] text-[#1A1A1A]">
        <Navbar />
        <main className="max-w-xl mx-auto px-6 py-28 text-center">
          <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-3">
            PRIVATE ACCESS
          </p>
          <h1 className="font-serif text-4xl mb-4">Sign in to view your account.</h1>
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
      <Navbar />

      <main className="max-w-[1440px] mx-auto px-6 md:px-14 py-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Sidebar with User Identity Card */}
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
              {bookings.map((b) => (
                <div
                  key={b.ref}
                  className="border border-[#E2DFD8] bg-[#FAF9F6] grid grid-cols-1 md:grid-cols-12"
                >
                  <div className="md:col-span-5 aspect-[16/11] md:aspect-auto bg-[#E6E3DC]">
                    <img
                      src={b.image}
                      alt={b.sanctuaryName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-7 p-7 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] tracking-editorial uppercase text-[#6B6A66]">
                          REF #{b.ref}
                        </span>
                        <span className="px-3 py-1 text-[9px] tracking-editorial uppercase bg-[#2F3A35] text-[#F6F5F1]">
                          {b.status}
                        </span>
                      </div>
                      <h2 className="font-serif text-3xl font-normal mb-1">
                        {b.sanctuaryName}
                      </h2>
                      <p className="text-xs text-[#6B6A66] mb-4">{b.region}</p>
                      <p className="text-xs">
                        {b.checkIn} — {b.checkOut} · {b.guests} Guests ·{" "}
                        <span className="font-medium">{formatINR(b.total)}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        to={`/sanctuary/${b.sanctuaryId}`}
                        className="px-5 py-2.5 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35]"
                      >
                        VIEW ITINERARY
                      </Link>
                      <button
                        onClick={() => setActiveTab("concierge")}
                        className="px-5 py-2.5 border border-[#1A1A1A] text-[10px] tracking-editorial uppercase hover:bg-[#1A1A1A] hover:text-[#F6F5F1] transition-colors"
                      >
                        MESSAGE CONCIERGE
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "saved" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {savedSanctuaries.map((s) => (
                <Link
                  key={s.id}
                  to={`/sanctuary/${s.id}`}
                  className="group block"
                >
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
                    From {formatINR(s.price)} / night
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
                preparations, reach our desk at concierge@vespera.in.
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}