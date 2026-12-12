import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";
import { SANCTUARIES, formatINR } from "../data/sanctuaries";
import { useApp } from "../context/AppContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { draftReservation, confirmBooking, user } = useApp();

  const sanctuary =
    SANCTUARIES.find((s) => s.id === draftReservation.sanctuaryId) ||
    SANCTUARIES[3];

  const [fullName, setFullName] = useState(user?.name || "");
  const [email, setEmail] = useState(
    user?.email && user.email !== "Not provided" ? user.email : ""
  );
  const [phone, setPhone] = useState(
    user?.phone && user.phone !== "Not provided" ? user.phone : ""
  );
  const [country, setCountry] = useState("India");
  const [arrivalTime, setArrivalTime] = useState(
    "15:00 — 16:00 (Standard Check-in)"
  );
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");

  const staySubtotal = draftReservation.nights * sanctuary.price;
  const conciergeFee = 12000;
  const chefFee = draftReservation.addons?.chef ? 18000 : 0;
  const transferFee = draftReservation.addons?.transfer ? 9500 : 0;
  const taxes = Math.round(
    (staySubtotal + conciergeFee + chefFee + transferFee) * 0.12
  );
  const total = staySubtotal + conciergeFee + chefFee + transferFee + taxes;

  const inputClass =
    "w-full bg-white border border-[#D4D0C7] px-4 py-3 text-xs text-[#1A1A1A] placeholder-[#9B9994] focus:outline-none focus:border-[#1A1A1A] transition-colors";

  const handleConfirm = (e) => {
    e.preventDefault();
    confirmBooking({
      sanctuaryId: sanctuary.id,
      sanctuaryName: sanctuary.name,
      region: sanctuary.locationShort,
      image: sanctuary.image,
      checkIn: draftReservation.checkIn,
      checkOut: draftReservation.checkOut,
      nights: draftReservation.nights,
      guests: draftReservation.guests,
      total,
    });
    navigate("/account?booked=true");
  };

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#1A1A1A] pb-20">
      {/* Focused Header */}
      <header className="border-b border-[#E2DFD8] bg-[#F6F5F1]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Vespera"
              className="w-6 h-6 object-contain rounded-full"
            />
            <span className="text-[11px] tracking-[0.24em] uppercase font-medium">
              VESPERA
            </span>
          </Link>

          <div className="flex items-center gap-6 text-[10px] tracking-editorial uppercase">
            <Link
              to={`/sanctuary/${sanctuary.id}`}
              className="inline-flex items-center gap-2 text-[#6B6A66] hover:text-[#1A1A1A]"
            >
              <ArrowLeft className="w-3 h-3" /> BACK TO SANCTUARY
            </Link>
            <span className="hidden sm:inline text-[#E2DFD8]">|</span>
            <span className="hidden sm:inline">CONCIERGE ASSISTANCE</span>
          </div>
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-6 md:px-12 pt-12">
        <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-3">
          01. GUEST DETAILS — 02. PREFERENCES — 03. PAYMENT
        </p>
        <h1 className="font-serif text-4xl font-normal mb-12">
          Complete Your Reservation
        </h1>

        <form
          onSubmit={handleConfirm}
          className="grid grid-cols-1 lg:grid-cols-12 gap-14"
        >
          {/* Left Form Column */}
          <div className="lg:col-span-7 space-y-12">
            {/* Step 01 */}
            <section>
              <div className="flex items-baseline justify-between border-b border-[#E2DFD8] pb-3 mb-6">
                <h2 className="font-serif text-2xl font-normal">
                  Guest Information
                </h2>
                <span className="text-[9px] tracking-editorial uppercase text-[#6B6A66]">
                  STEP 01
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                    FULL NAME
                  </label>
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Mehta"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                    MOBILE NUMBER
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98201 44190"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                    COUNTRY / RESIDENCE
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className={inputClass}
                  >
                    <option>India</option>
                    <option>Switzerland</option>
                    <option>United Kingdom</option>
                    <option>United States</option>
                    <option>United Arab Emirates</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Step 02 */}
            <section>
              <div className="flex items-baseline justify-between border-b border-[#E2DFD8] pb-3 mb-6">
                <h2 className="font-serif text-2xl font-normal">
                  Stay Preferences & Concierge Notes
                </h2>
                <span className="text-[9px] tracking-editorial uppercase text-[#6B6A66]">
                  STEP 02
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-5 items-center">
                <div>
                  <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                    ESTIMATED ARRIVAL TIME
                  </label>
                  <select
                    value={arrivalTime}
                    onChange={(e) => setArrivalTime(e.target.value)}
                    className={inputClass}
                  >
                    <option>15:00 — 16:00 (Standard Check-in)</option>
                    <option>16:00 — 18:00 (Evening Arrival)</option>
                    <option>After 18:00 (Private Night Transfer)</option>
                  </select>
                </div>
                <p className="text-[11px] text-[#6B6A66] leading-relaxed">
                  Your house host will prepare the hearth and tea service ahead
                  of your arrival.
                </p>
              </div>

              <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                CONCIERGE REQUESTS (OPTIONAL)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Dietary notes, celebration requests, or transfer needs"
                className={inputClass}
              />
            </section>

            {/* Step 03 */}
            <section>
              <div className="flex items-baseline justify-between border-b border-[#E2DFD8] pb-3 mb-6">
                <h2 className="font-serif text-2xl font-normal">
                  Payment Method
                </h2>
                <span className="text-[9px] tracking-editorial uppercase text-[#6B6A66]">
                  STEP 03
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { id: "card", label: "CREDIT / DEBIT CARD" },
                  { id: "upi", label: "UPI" },
                  { id: "wire", label: "WIRE TRANSFER" },
                ].map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id)}
                    className={`py-3 px-3 text-[10px] tracking-editorial uppercase border text-center transition-colors ${
                      paymentMethod === m.id
                        ? "border-[#1A1A1A] bg-[#1A1A1A] text-[#F6F5F1] font-medium"
                        : "border-[#D4D0C7] bg-white text-[#4A4945] hover:border-[#1A1A1A]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="border border-[#E2DFD8] bg-[#FAF9F6] p-6 space-y-5">
                {paymentMethod === "card" && (
                  <>
                    <div>
                      <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                        CARDHOLDER NAME
                      </label>
                      <input
                        required
                        defaultValue={fullName}
                        placeholder="Name on card"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                        CARD NUMBER
                      </label>
                      <input
                        required
                        placeholder="4532 0000 0000 8814"
                        className={inputClass}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                          EXPIRY DATE
                        </label>
                        <input
                          required
                          placeholder="MM / YY"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                          SECURITY CODE
                        </label>
                        <input
                          required
                          type="password"
                          placeholder="CVV"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </>
                )}

                {paymentMethod === "upi" && (
                  <div>
                    <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                      UPI ID
                    </label>
                    <input
                      required
                      placeholder="name@okaxis"
                      className={inputClass}
                    />
                  </div>
                )}

                {paymentMethod === "wire" && (
                  <p className="text-xs text-[#4A4945] leading-relaxed">
                    Private banking wire instructions will be issued immediately
                    upon reservation request. Your dates are held exclusively
                    for 48 hours.
                  </p>
                )}
              </div>

              <p className="flex items-center gap-2 text-[11px] text-[#6B6A66] mt-4 mb-6">
                <Lock className="w-3.5 h-3.5" />
                256-bit encrypted settlement · Your card is authorized only
                after concierge verification.
              </p>

              <button
                type="submit"
                className="w-full py-4 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35] transition-colors"
              >
                CONFIRM RESERVATION
              </button>
            </section>
          </div>

          {/* Right Stay Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-10 border border-[#E2DFD8] bg-[#FAF9F6] p-7">
              <div className="aspect-[16/10] overflow-hidden rounded-[2px] bg-[#E6E3DC] mb-5">
                <img
                  src={sanctuary.image}
                  alt={sanctuary.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                {sanctuary.locationShort}
              </p>
              <h3 className="font-serif text-2xl font-normal pb-5 border-b border-[#E2DFD8]">
                {sanctuary.name}
              </h3>

              <div className="flex items-center justify-between py-4 border-b border-[#E2DFD8] text-xs">
                <div>
                  <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                    DATES & GUESTS
                  </p>
                  <p>
                    {draftReservation.checkIn} – {draftReservation.checkOut} ·{" "}
                    {draftReservation.guests} Guests
                  </p>
                </div>
                <Link
                  to={`/sanctuary/${sanctuary.id}`}
                  className="text-[9px] tracking-editorial uppercase underline"
                >
                  EDIT
                </Link>
              </div>

              <div className="py-5 space-y-2.5 text-xs border-b border-[#E2DFD8]">
                <div className="flex justify-between">
                  <span className="text-[#6B6A66]">
                    {draftReservation.nights} nights × {formatINR(sanctuary.price)}
                  </span>
                  <span>{formatINR(staySubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6A66]">
                    Concierge & Arrival Service
                  </span>
                  <span>{formatINR(conciergeFee)}</span>
                </div>
                {chefFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#6B6A66]">Private Chef</span>
                    <span>{formatINR(chefFee)}</span>
                  </div>
                )}
                {transferFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#6B6A66]">Airport Transfer</span>
                    <span>{formatINR(transferFee)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#6B6A66]">Local Taxes</span>
                  <span>{formatINR(taxes)}</span>
                </div>
              </div>

              <div className="flex items-baseline justify-between py-5">
                <span className="text-[10px] tracking-editorial uppercase font-medium">
                  TOTAL (INR)
                </span>
                <span className="font-serif text-2xl">{formatINR(total)}</span>
              </div>

              <p className="text-[11px] text-[#6B6A66] leading-relaxed">
                Complimentary cancellation up to 14 days prior to arrival.
                Protected under the Vespera Private Guest & Data Charter.
              </p>
            </div>
          </aside>
        </form>
      </main>
    </div>
  );
}