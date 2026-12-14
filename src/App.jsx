import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import { SANCTUARIES } from "./data/sanctuaries";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import SanctuaryDetail from "./pages/SanctuaryDetail";
import Checkout from "./pages/Checkout";
import Auth from "./pages/Auth";
import Account from "./pages/Account";
import Journal from "./pages/Journal";
import Experiences from "./pages/Experiences";
import NotFound from "./pages/NotFound";
import ConciergeDrawer from "./components/ConciergeDrawer";
import Toast from "./components/Toast";
import CommandSearch from "./components/CommandSearch";

const STATIC_TITLES = {
  "/": "Vespera Sanctuaries — Quiet Luxury Retreats",
  "/sanctuaries": "All Sanctuaries — Vespera",
  "/experiences": "Curated Experiences — Vespera",
  "/journal": "The Journal — Vespera",
  "/checkout": "Complete Reservation — Vespera",
  "/login": "Member Access — Vespera",
  "/account": "Member Account — Vespera",
};

function RouteEffects() {
  const { pathname, hash } = useLocation();
  const { recordVisit } = useApp();

  useEffect(() => {
    if (pathname.startsWith("/sanctuary/")) {
      const id = pathname.replace("/sanctuary/", "");
      const match = SANCTUARIES.find((s) => s.id === id);
      document.title = match
        ? `${match.name} — Vespera Sanctuaries`
        : "Sanctuary — Vespera";
      if (match) recordVisit(id);
    } else {
      document.title =
        STATIC_TITLES[pathname] || "Page Not Found — Vespera Sanctuaries";
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, recordVisit]);

  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <RouteEffects />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sanctuaries" element={<Explore />} />
          <Route path="/sanctuary/:id" element={<SanctuaryDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/account" element={<Account />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CommandSearch />
        <ConciergeDrawer />
        <Toast />
      </BrowserRouter>
    </AppProvider>
  );
}