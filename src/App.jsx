import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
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

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollHandler />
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