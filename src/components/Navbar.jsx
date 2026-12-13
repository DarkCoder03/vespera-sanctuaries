import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "../context/AppContext";

export default function Navbar({ transparent = false }) {
  const { pathname, hash } = useLocation();
  const { user } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close drawer on route/hash change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const textColor = transparent ? "text-[#F6F5F1]" : "text-[#1A1A1A]";
  const borderStyle = transparent
    ? "border-[#F6F5F1]/40 hover:bg-[#F6F5F1] hover:text-[#1A1A1A]"
    : "border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F6F5F1]";

  const navLinks = [
    { label: "SANCTUARIES", to: "/sanctuaries" },
    { label: "COLLECTIONS", to: "/#collections" },
    { label: "EXPERIENCES", to: "/#manifesto" },
    { label: "JOURNAL", to: "/journal" },
  ];

  return (
    <>
      <header
        className={`w-full z-40 transition-colors ${
          transparent
            ? "absolute top-0 left-0 bg-transparent"
            : "sticky top-0 bg-[#F6F5F1]/95 backdrop-blur-sm border-b border-[#E2DFD8]"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 h-20 flex items-center justify-between">
          {/* Left: Logo + Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/images/logo.png"
              alt="Vespera Logo"
              className={`w-7 h-7 object-contain rounded-full ${
                transparent ? "invert brightness-200" : ""
              }`}
            />
            <span
              className={`text-[11px] font-medium tracking-[0.24em] uppercase ${textColor}`}
            >
              VESPERA
            </span>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`text-[10px] tracking-editorial uppercase transition-opacity hover:opacity-70 pb-1 ${textColor} ${
                    active ? "border-b border-current font-medium" : "opacity-85"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Desktop Auth & Reserve + Mobile Menu Button */}
          <div className="flex items-center gap-4 md:gap-6">
            {user ? (
              <Link
                to="/account"
                className={`flex items-center gap-2.5 text-[10px] tracking-editorial uppercase hover:opacity-80 transition-opacity ${textColor}`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium border ${
                    transparent
                      ? "border-[#F6F5F1]/50 text-[#F6F5F1]"
                      : "border-[#1A1A1A] text-[#1A1A1A]"
                  }`}
                >
                  {user.initials}
                </span>
                <span className="hidden sm:inline max-w-[110px] truncate">
                  {user.name.split(" ")[0]}
                </span>
              </Link>
            ) : (
              <Link
                to="/login"
                className={`hidden sm:inline text-[10px] tracking-editorial uppercase hover:opacity-70 transition-opacity ${textColor}`}
              >
                SIGN IN
              </Link>
            )}

            <Link
              to="/sanctuaries"
              className={`hidden sm:inline-block px-5 py-2 text-[10px] tracking-editorial uppercase border transition-colors ${borderStyle} ${textColor}`}
            >
              RESERVE
            </Link>

            {/* Mobile Hamburger Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={`md:hidden p-2 -mr-2 ${textColor}`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#1A1A1A] text-[#F6F5F1] flex flex-col justify-between p-6 sm:p-10 md:hidden"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-6 border-b border-white/15">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3"
              >
                <img
                  src="/images/logo.png"
                  alt="Vespera"
                  className="w-6 h-6 object-contain rounded-full invert brightness-200"
                />
                <span className="text-[11px] tracking-[0.24em] uppercase">
                  VESPERA
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 -mr-2 text-[#A8A6A1] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Primary Links */}
            <nav className="flex flex-col gap-6 my-auto py-8">
              {navLinks.map((item, idx) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-white/10 pb-4 group"
                >
                  <span className="font-serif text-3xl font-normal group-hover:opacity-75 transition-opacity">
                    {item.label.charAt(0) + item.label.slice(1).toLowerCase()}
                  </span>
                  <span className="text-[10px] tracking-editorial text-[#7C7B76]">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Drawer Footer Actions */}
            <div className="space-y-3 pt-6 border-t border-white/15">
              <Link
                to="/sanctuaries"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 bg-[#F6F5F1] text-[#1A1A1A] text-[10px] tracking-editorial uppercase flex items-center justify-center gap-2"
              >
                EXPLORE SANCTUARIES <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to={user ? "/account" : "/login"}
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 border border-white/25 text-[#F6F5F1] text-[10px] tracking-editorial uppercase text-center block"
              >
                {user ? `MEMBER ACCOUNT (${user.name.split(" ")[0]})` : "MEMBER SIGN IN"}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}