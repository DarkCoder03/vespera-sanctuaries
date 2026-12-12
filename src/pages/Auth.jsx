import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, X } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Auth() {
  const navigate = useNavigate();
  const { login } = useApp();

  const [mode, setMode] = useState("signin"); // "signin" | "signup"
  const [method, setMethod] = useState("email"); // "email" | "phone"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  // Private Membership Inquiry Modal
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const contact = method === "email" ? email.trim() : phone.trim();
    if (!contact) return;

    login({
      contact,
      method,
      name: mode === "signup" ? name : undefined,
    });
    navigate("/account");
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#F6F5F1] text-[#1A1A1A]">
      {/* Left Atmospheric Half */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 bg-[#1A1A1A] text-[#F6F5F1]">
        <img
          src="/images/pexels-basiciggy-9566002.jpg"
          alt="Atmospheric Misty Cabin at Dusk"
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/75" />

        <Link to="/" className="relative z-10 flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="Vespera"
            className="w-6 h-6 object-contain rounded-full invert brightness-200"
          />
          <span className="text-[11px] tracking-[0.24em] uppercase">
            VESPERA
          </span>
        </Link>

        <div className="relative z-10 space-y-3 max-w-md">
          <p className="text-[10px] tracking-editorial uppercase text-[#E2DFD8]/70">
            BY PRIVATE ACCESS
          </p>
          <blockquote className="font-serif text-4xl font-normal leading-snug">
            “Stillness is the rarest luxury.”
          </blockquote>
        </div>
      </div>

      {/* Right Auth Half */}
      <div className="flex items-center justify-center p-8 sm:p-14">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden inline-flex items-center gap-2 mb-10">
            <img src="/images/logo.png" alt="Vespera" className="w-6 h-6" />
            <span className="text-[11px] tracking-[0.24em] uppercase">VESPERA</span>
          </Link>

          {/* Sign In / Create Account Tabs */}
          <div className="flex items-center gap-8 border-b border-[#E2DFD8] mb-8">
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`pb-3 text-[10px] tracking-editorial uppercase transition-colors ${
                mode === "signin"
                  ? "border-b-2 border-[#1A1A1A] text-[#1A1A1A] font-medium"
                  : "text-[#6B6A66]"
              }`}
            >
              SIGN IN
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`pb-3 text-[10px] tracking-editorial uppercase transition-colors ${
                mode === "signup"
                  ? "border-b-2 border-[#1A1A1A] text-[#1A1A1A] font-medium"
                  : "text-[#6B6A66]"
              }`}
            >
              CREATE ACCOUNT
            </button>
          </div>

          <h1 className="font-serif text-4xl font-normal mb-2">
            {mode === "signin" ? "Member Access." : "Private Membership."}
          </h1>
          <p className="text-xs text-[#6B6A66] mb-7">
            {mode === "signin"
              ? "Sign in with your registered email or mobile number."
              : "Create your private profile to reserve sanctuaries and save itineraries."}
          </p>

          {/* Email vs Phone Method Switcher */}
          <div className="grid grid-cols-2 border border-[#D4D0C7] bg-[#FAF9F6] p-1 mb-6">
            <button
              type="button"
              onClick={() => setMethod("email")}
              className={`py-2 text-[10px] tracking-editorial uppercase transition-colors ${
                method === "email"
                  ? "bg-[#1A1A1A] text-[#F6F5F1]"
                  : "text-[#6B6A66] hover:text-[#1A1A1A]"
              }`}
            >
              EMAIL ADDRESS
            </button>
            <button
              type="button"
              onClick={() => setMethod("phone")}
              className={`py-2 text-[10px] tracking-editorial uppercase transition-colors ${
                method === "phone"
                  ? "bg-[#1A1A1A] text-[#F6F5F1]"
                  : "text-[#6B6A66] hover:text-[#1A1A1A]"
              }`}
            >
              MOBILE NUMBER
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === "signup" && (
              <div>
                <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                  FULL NAME
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Anup Narayan"
                  className="w-full bg-white border border-[#D4D0C7] px-4 py-3 text-xs text-[#1A1A1A] placeholder-[#9B9994] focus:outline-none focus:border-[#1A1A1A] transition-colors"
                />
              </div>
            )}

            {method === "email" ? (
              <div>
                <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@privateoffice.com"
                  className="w-full bg-white border border-[#D4D0C7] px-4 py-3 text-xs text-[#1A1A1A] placeholder-[#9B9994] focus:outline-none focus:border-[#1A1A1A] transition-colors"
                />
              </div>
            ) : (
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
                  className="w-full bg-white border border-[#D4D0C7] px-4 py-3 text-xs text-[#1A1A1A] placeholder-[#9B9994] focus:outline-none focus:border-[#1A1A1A] transition-colors"
                />
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] tracking-editorial uppercase text-[#4A4945]">
                  PASSCODE / PASSWORD
                </label>
                {mode === "signin" && (
                  <button
                    type="button"
                    onClick={() => setInquiryOpen(true)}
                    className="text-[11px] text-[#6B6A66] hover:text-[#1A1A1A]"
                  >
                    Need assistance?
                  </button>
                )}
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-white border border-[#D4D0C7] px-4 py-3 text-xs text-[#1A1A1A] placeholder-[#9B9994] focus:outline-none focus:border-[#1A1A1A] transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35] transition-colors"
            >
              {mode === "signin" ? "ENTER SANCTUARY" : "CREATE PRIVATE ACCOUNT"}
            </button>
          </form>

          {/* Zero-Spam Privacy Pledge */}
          <div className="mt-6 p-4 border border-[#E2DFD8] bg-[#FAF9F6] flex items-start gap-3">
            <ShieldCheck className="w-4 h-4 text-[#2F3A35] shrink-0 mt-0.5" />
            <p className="text-[11px] text-[#4A4945] leading-relaxed">
              <span className="font-medium text-[#1A1A1A]">
                Zero Spam Guarantee.
              </span>{" "}
              Your contact details are used strictly for reservation confirmations
              and concierge coordination. We never send promotional emails,
              marketing blasts, or spam—ever.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setInquirySent(false);
              setInquiryOpen(true);
            }}
            className="inline-flex items-center gap-2 text-xs text-[#6B6A66] hover:text-[#1A1A1A] mt-7"
          >
            Private membership inquiries <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Private Membership Inquiry Modal */}
      {inquiryOpen && (
        <div className="fixed inset-0 z-50 bg-[#1A1A1A]/75 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-[#FAF9F6] border border-[#E2DFD8] max-w-md w-full p-8 relative">
            <button
              onClick={() => setInquiryOpen(false)}
              className="absolute top-6 right-6 text-[#6B6A66] hover:text-[#1A1A1A]"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-2">
              PRIVATE DESK
            </p>
            <h2 className="font-serif text-3xl font-normal mb-3">
              Private Membership Inquiry
            </h2>

            {inquirySent ? (
              <div className="py-6 space-y-4">
                <p className="text-xs text-[#3A3936] leading-relaxed">
                  Your inquiry has been received. A Vespera membership director
                  will reach out discreetly within 24 hours.
                </p>
                <button
                  onClick={() => setInquiryOpen(false)}
                  className="px-6 py-2.5 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase"
                >
                  CLOSE
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setInquirySent(true);
                }}
                className="space-y-4 mt-5"
              >
                <div>
                  <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-1.5">
                    YOUR NAME
                  </label>
                  <input
                    required
                    placeholder="Full Name"
                    className="w-full bg-white border border-[#D4D0C7] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-1.5">
                    EMAIL OR PHONE
                  </label>
                  <input
                    required
                    placeholder="Preferred private contact"
                    className="w-full bg-white border border-[#D4D0C7] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-1.5">
                    NOTE (OPTIONAL)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Preferred destinations or off-market residence requests"
                    className="w-full bg-white border border-[#D4D0C7] px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1A1A1A]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35]"
                >
                  SUBMIT PRIVATE INQUIRY
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}