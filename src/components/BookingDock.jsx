import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, ChevronDown, Minus, Plus, Check } from "lucide-react";
import { useApp } from "../context/AppContext";

const REGIONS = [
  "All Regions",
  "Himachal, India",
  "Uttarakhand, India",
  "Coorg, India",
  "Goa, India",
  "Rajasthan, India",
  "Ladakh, India",
  "Kerala, India",
  "Swiss Alps",
  "Kyoto, Japan",
  "Aurland, Norway",
  "California, USA",
  "Dolomites, Italy",
];

const TERRAINS = [
  { value: "All", label: "Any Terrain" },
  { value: "Alpine", label: "Alpine Ridges" },
  { value: "Forest", label: "Old-Growth Forest" },
  { value: "Lakeside", label: "Lakeside Solitude" },
  { value: "Coastal", label: "Coastal Cliffs" },
];

const TERRAINS = [
  { value: "All", label: "Any Terrain" },
  { value: "Alpine", label: "Alpine Ridges" },
  { value: "Forest", label: "Old-Growth Forest" },
  { value: "Lakeside", label: "Lakeside Solitude" },
];

const DEC_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);

export default function BookingDock() {
  const navigate = useNavigate();
  const { searchCriteria, setSearchCriteria } = useApp();
  const dockRef = useRef(null);

  const [openMenu, setOpenMenu] = useState(null); // "location" | "dates" | "terrain" | null
  const [region, setRegion] = useState(searchCriteria.region || "All Regions");
  const [terrain, setTerrain] = useState(searchCriteria.terrain || "All");
  const [guests, setGuests] = useState(searchCriteria.guests || 2);
  const [startDay, setStartDay] = useState(18);
  const [endDay, setEndDay] = useState(21);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dockRef.current && !dockRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDaySelect = (day) => {
    if (day < startDay || endDay - startDay >= 1) {
      setStartDay(day);
      setEndDay(Math.min(31, day + 3));
    } else if (day > startDay) {
      setEndDay(day);
      setOpenMenu(null);
    }
  };

  const handleExplore = () => {
    setOpenMenu(null);
    setSearchCriteria({
      region,
      terrain,
      guests,
      checkIn: `Dec ${startDay}, 2026`,
      checkOut: `Dec ${endDay}, 2026`,
    });
    const params = new URLSearchParams();
    if (terrain !== "All") params.set("terrain", terrain);
    if (region !== "All Regions") params.set("region", region);
    navigate(`/sanctuaries?${params.toString()}`);
  };

  const selectedTerrainLabel =
    TERRAINS.find((t) => t.value === terrain)?.label || "Any Terrain";

  return (
    <div
      ref={dockRef}
      className="relative bg-[#FAF9F6] border border-[#E2DFD8] shadow-[0_24px_60px_rgba(26,26,26,0.12)] grid grid-cols-1 md:grid-cols-12 items-stretch"
    >
      {/* 1. Location Popover */}
      <div className="relative md:col-span-3 border-b md:border-b-0 md:border-r border-[#E2DFD8]">
        <button
          type="button"
          onClick={() =>
            setOpenMenu(openMenu === "location" ? null : "location")
          }
          className={`w-full h-full px-6 py-4 text-left flex flex-col justify-center transition-colors ${
            openMenu === "location" ? "bg-[#F2F0EA]" : "hover:bg-[#F6F5F1]"
          }`}
        >
          <span className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
            LOCATION
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#1A1A1A] truncate">
              {region}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#6B6A66] transition-transform ${
                openMenu === "location" ? "rotate-180" : ""
              }`}
            />
          </div>
        </button>

        {openMenu === "location" && (
          <div className="absolute left-0 top-full mt-2 w-full min-w-[240px] bg-[#FAF9F6] border border-[#E2DFD8] shadow-2xl py-2 z-50">
            {REGIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setRegion(item);
                  setOpenMenu(null);
                }}
                className="w-full px-5 py-2.5 text-left text-xs flex items-center justify-between hover:bg-[#F2F0EA] transition-colors"
              >
                <span className={region === item ? "font-medium" : "text-[#4A4945]"}>
                  {item}
                </span>
                {region === item && <Check className="w-3.5 h-3.5 text-[#1A1A1A]" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2. Interactive Dates Popover */}
      <div className="relative md:col-span-3 border-b md:border-b-0 md:border-r border-[#E2DFD8]">
        <button
          type="button"
          onClick={() => setOpenMenu(openMenu === "dates" ? null : "dates")}
          className={`w-full h-full px-6 py-4 text-left flex flex-col justify-center transition-colors ${
            openMenu === "dates" ? "bg-[#F2F0EA]" : "hover:bg-[#F6F5F1]"
          }`}
        >
          <span className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
            DATES
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#1A1A1A]">
              Dec {startDay} — Dec {endDay}
            </span>
            <Calendar className="w-3.5 h-3.5 text-[#6B6A66]" />
          </div>
        </button>

        {openMenu === "dates" && (
          <div className="absolute left-0 top-full mt-2 w-[300px] bg-[#FAF9F6] border border-[#E2DFD8] shadow-2xl p-5 z-50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] tracking-editorial uppercase font-medium">
                DECEMBER 2026
              </span>
              <span className="text-[10px] text-[#6B6A66]">
                {endDay - startDay} nights
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <span key={i} className="text-[#6B6A66] py-1 text-[10px]">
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
                    type="button"
                    onClick={() => handleDaySelect(day)}
                    className={`py-1.5 text-xs transition-colors ${
                      isEdge
                        ? "bg-[#1A1A1A] text-[#F6F5F1]"
                        : isBetween
                        ? "bg-[#E6E3DC] text-[#1A1A1A]"
                        : "hover:bg-[#E2DFD8]/70"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 3. Guests Counter */}
      <div className="md:col-span-2 px-5 py-4 border-b md:border-b-0 md:border-r border-[#E2DFD8] flex flex-col justify-center">
        <span className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
          GUESTS
        </span>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium">{guests} Guests</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - 1))}
              className="w-6 h-6 rounded-full border border-[#D4D0C7] flex items-center justify-center hover:border-[#1A1A1A] transition-colors"
              aria-label="Decrease guests"
            >
              <Minus className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(8, g + 1))}
              className="w-6 h-6 rounded-full border border-[#D4D0C7] flex items-center justify-center hover:border-[#1A1A1A] transition-colors"
              aria-label="Increase guests"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. Terrain Popover */}
      <div className="relative md:col-span-2 border-b md:border-b-0 md:border-r border-[#E2DFD8]">
        <button
          type="button"
          onClick={() =>
            setOpenMenu(openMenu === "terrain" ? null : "terrain")
          }
          className={`w-full h-full px-5 py-4 text-left flex flex-col justify-center transition-colors ${
            openMenu === "terrain" ? "bg-[#F2F0EA]" : "hover:bg-[#F6F5F1]"
          }`}
        >
          <span className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
            SETTING
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#1A1A1A] truncate">
              {selectedTerrainLabel}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#6B6A66] transition-transform ${
                openMenu === "terrain" ? "rotate-180" : ""
              }`}
            />
          </div>
        </button>

        {openMenu === "terrain" && (
          <div className="absolute right-0 top-full mt-2 w-full min-w-[200px] bg-[#FAF9F6] border border-[#E2DFD8] shadow-2xl py-2 z-50">
            {TERRAINS.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => {
                  setTerrain(t.value);
                  setOpenMenu(null);
                }}
                className="w-full px-5 py-2.5 text-left text-xs flex items-center justify-between hover:bg-[#F2F0EA] transition-colors"
              >
                <span className={terrain === t.value ? "font-medium" : "text-[#4A4945]"}>
                  {t.label}
                </span>
                {terrain === t.value && <Check className="w-3.5 h-3.5 text-[#1A1A1A]" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 5. CTA */}
      <div className="md:col-span-2 p-2.5 flex items-center">
        <button
          type="button"
          onClick={handleExplore}
          className="w-full h-full min-h-[46px] bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35] transition-colors"
        >
          EXPLORE STAYS
        </button>
      </div>
    </div>
  );
}