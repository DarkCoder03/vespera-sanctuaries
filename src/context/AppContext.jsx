import { createContext, useContext, useState, useEffect } from "react";
import { SANCTUARIES } from "../data/sanctuaries";

const AppContext = createContext();

export const CURRENCIES = {
  INR: { code: "INR", symbol: "₹", rate: 1, locale: "en-IN" },
  USD: { code: "USD", symbol: "$", rate: 0.012, locale: "en-US" },
  EUR: { code: "EUR", symbol: "€", rate: 0.011, locale: "en-IE" },
  CHF: { code: "CHF", symbol: "CHF ", rate: 0.0105, locale: "en-US" },
};

const DEFAULT_BOOKINGS = [
  {
    ref: "VSP-2048",
    sanctuaryId: "alpenhaus-glass-ridge",
    sanctuaryName: "Alpenhaus Glass Ridge",
    region: "Zermatt, Switzerland",
    image: "/images/pexels-alexandre-moreira-2527876-32622895.jpg",
    checkIn: "Dec 18, 2026",
    checkOut: "Dec 21, 2026",
    nights: 3,
    guests: 2,
    total: 231840,
    status: "Confirmed",
  },
];

export function AppProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    const saved = localStorage.getItem("vespera_currency");
    return saved && CURRENCIES[saved] ? saved : "INR";
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("vespera_user");
    return saved ? JSON.parse(saved) : null;
  });

  const [savedIds, setSavedIds] = useState(() => {
    const saved = localStorage.getItem("vespera_saved");
    return saved
      ? JSON.parse(saved)
      : ["deodar-ridge-house", "shola-mist-cabin"];
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem("vespera_bookings");
    return saved ? JSON.parse(saved) : DEFAULT_BOOKINGS;
  });

  const [searchCriteria, setSearchCriteria] = useState({
    region: "All Regions",
    checkIn: "Dec 18, 2026",
    checkOut: "Dec 21, 2026",
    guests: 2,
    terrain: "All",
  });

  const [draftReservation, setDraftReservation] = useState({
    sanctuaryId: SANCTUARIES[3].id,
    checkIn: "Dec 18, 2026",
    checkOut: "Dec 21, 2026",
    nights: 3,
    guests: 2,
    addons: { chef: false, transfer: false },
  });

  useEffect(() => {
    localStorage.setItem("vespera_currency", currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem("vespera_saved", JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem("vespera_bookings", JSON.stringify(bookings));
  }, [bookings]);

  const formatPrice = (inrAmount) => {
    const cfg = CURRENCIES[currency] || CURRENCIES.INR;
    const converted = Math.round(inrAmount * cfg.rate);
    return new Intl.NumberFormat(cfg.locale, {
      style: "currency",
      currency: cfg.code,
      maximumFractionDigits: 0,
    }).format(converted);
  };

  const formatCompactPrice = (inrAmount) => {
    const cfg = CURRENCIES[currency] || CURRENCIES.INR;
    const converted = Math.round(inrAmount * cfg.rate);
    if (cfg.code === "INR") {
      return `₹${Math.round(converted / 1000)}k`;
    }
    return `${cfg.symbol}${converted.toLocaleString("en-US")}`;
  };

  const login = ({ contact, method, name }) => {
    const cleanName =
      name?.trim() ||
      (method === "email"
        ? contact.split("@")[0].replace(/[._]/g, " ")
        : "Private Member");

    const initials = cleanName
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const profile = {
      name: cleanName,
      email: method === "email" ? contact : "Not provided",
      phone: method === "phone" ? contact : "Not provided",
      contact,
      method,
      initials: initials || "VM",
      memberId: `VSP-M-${Math.floor(1000 + Math.random() * 9000)}`,
      tier: "Private Member",
      joined: "December 2026",
    };

    setUser(profile);
    localStorage.setItem("vespera_user", JSON.stringify(profile));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("vespera_user");
  };

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const confirmBooking = (bookingData) => {
    const newBooking = {
      ref: `VSP-${Math.floor(1000 + Math.random() * 9000)}`,
      status: "Confirmed",
      ...bookingData,
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  return (
    <AppContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        formatCompactPrice,
        user,
        login,
        logout,
        savedIds,
        toggleSave,
        bookings,
        confirmBooking,
        searchCriteria,
        setSearchCriteria,
        draftReservation,
        setDraftReservation,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);