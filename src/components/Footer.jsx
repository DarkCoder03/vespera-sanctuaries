import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleInvite = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#F6F5F1] pt-20 pb-12 px-6 md:px-14">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Vespera"
                className="w-6 h-6 object-contain rounded-full invert brightness-200"
              />
              <span className="text-[11px] tracking-[0.24em] uppercase">
                VESPERA
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[#A8A6A1] max-w-xs">
              Private architectural retreats curated for quiet contemplation
              across alpine ridges, forests, and still waters.
            </p>
          </div>

          {/* Private Invitations */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[10px] tracking-editorial uppercase text-[#A8A6A1]">
              PRIVATE INVITATIONS
            </p>
            {joined ? (
              <p className="text-xs text-[#E2DFD8] py-2">
                Thank you. You will receive our next seasonal release privately.
              </p>
            ) : (
              <form
                onSubmit={handleInvite}
                className="flex items-center border-b border-white/25 pb-2 max-w-sm"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="bg-transparent text-xs text-[#F6F5F1] placeholder-[#7C7B76] focus:outline-none w-full"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="text-[#A8A6A1] hover:text-white transition-colors pl-3"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
            <p className="text-[11px] text-[#7C7B76]">
              Seasonal releases and off-market residences, twice a year.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[10px] tracking-editorial uppercase text-[#A8A6A1]">
              RESIDENCES
            </p>
            <ul className="space-y-2.5 text-xs text-[#D6D4CE]">
              <li>
                <Link to="/sanctuaries" className="hover:text-white">
                  Sanctuaries
                </Link>
              </li>
              <li>
                <Link to="/sanctuaries?terrain=Alpine" className="hover:text-white">
                  Winter Chalets
                </Link>
              </li>
              <li>
                <Link to="/sanctuaries?terrain=Lakeside" className="hover:text-white">
                  Lakeside Solitude
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-[10px] tracking-editorial uppercase text-[#A8A6A1]">
              HOUSE
            </p>
            <ul className="space-y-2.5 text-xs text-[#D6D4CE]">
              <li>
                <a href="/#manifesto" className="hover:text-white">
                  Manifesto
                </a>
              </li>
              <li>
                <Link to="/account" className="hover:text-white">
                  Concierge
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white">
                  Private Inquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-editorial uppercase text-[#7C7B76]">
          <span>VESPERA SANCTUARIES</span>
          <span>SHIMLA · NAINITAL · COORG · ZERMATT</span>
        </div>
      </div>
    </footer>
  );
}