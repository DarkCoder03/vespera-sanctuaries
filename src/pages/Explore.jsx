import { useState, useMemo, useRef, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Heart, MapPin, Calendar, ChevronDown, Check } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { SANCTUARIES, formatINR } from "../data/sanctuaries";
import { useApp } from "../context/AppContext";

const TERRAINS = ["All", "Alpine", "Forest", "Lakeside", "Coastal"];

const PRICE_OPTIONS = [
  { value: "all", label: "Price: Any" },
  { value: "55000", label: "Up to ₹55,000" },
  { value: "65000", label: "Up to ₹65,000" },
  { value: "85000", label: "Up to ₹85,000" },
];

const BEDROOM_OPTIONS = [
  { value: "all", label: "Bedrooms: Any" },
  { value: "1", label: "1+ Bedroom" },
  { value: "2", label: "2+ Bedrooms" },
  { value: "3", label: "3+ Bedrooms" },
];

const SORT_OPTIONS = [
  { value: "curated", label: "Sort: Curated" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function Explore() {
  const [searchParams] = useSearchParams();
  const { savedIds, toggleSave, searchCriteria } = useApp();
  const filterBarRef = useRef(null);

  const [terrain, setTerrain] = useState(searchParams.get("terrain") || "All");
  const [regionFilter, setRegionFilter] = useState(
    searchParams.get("region") || "All Regions"
  );
  const [maxPrice, setMaxPrice] = useState("all");
  const [minBedrooms, setMinBedrooms] = useState("all");
  const [sortBy, setSortBy] = useState("curated");
  const [mapView, setMapView] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    setTerrain(searchParams.get("terrain") || "All");
    setRegionFilter(searchParams.get("region") || "All Regions");
  }, [searchParams]);

  useEffect(() => {
    const closeOnOutside = (e) => {
      if (filterBarRef.current && !filterBarRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", closeOnOutside);
    return () => document.removeEventListener("mousedown", closeOnOutside);
  }, []);

  const filtered = useMemo(() => {
    let list = [...SANCTUARIES];
    if (terrain !== "All") {
      list = list.filter((s) => s.terrain === terrain);
    }
    if (regionFilter !== "All Regions") {
      list = list.filter((s) => s.region === regionFilter);
    }
    if (maxPrice !== "all") {
      list = list.filter((s) => s.price <= Number(maxPrice));
    }
    if (minBedrooms !== "all") {
      list = list.filter((s) => s.bedrooms >= Number(minBedrooms));
    }
    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [terrain, regionFilter, maxPrice, minBedrooms, sortBy]);

  const resetFilters = () => {
    setTerrain("All");
    setRegionFilter("All Regions");
    setMaxPrice("all");
    setMinBedrooms("all");
    setSortBy("curated");
  };

  const renderPopover = (id, currentValue, options, onSelect, alignRight = false) => {
    const activeLabel =
      options.find((o) => o.value === currentValue)?.label || options[0].label;

    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpenDropdown(openDropdown === id ? null : id)}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-xs border transition-colors ${
            openDropdown === id
              ? "border-[#1A1A1A] bg-[#FAF9F6]"
              : "border-[#E2DFD8] bg-[#FAF9F6] hover:border-[#1A1A1A]"
          }`}
        >
          <span>{activeLabel}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#6B6A66] transition-transform ${
              openDropdown === id ? "rotate-180" : ""
            }`}
          />
        </button>

        {openDropdown === id && (
          <div
            className={`absolute top-full mt-2 min-w-[190px] bg-[#FAF9F6] border border-[#E2DFD8] shadow-xl py-1.5 z-40 ${
              alignRight ? "right-0" : "left-0"
            }`}
          >
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onSelect(opt.value);
                  setOpenDropdown(null);
                }}
                className="w-full px-4 py-2 text-left text-xs flex items-center justify-between hover:bg-[#F2F0EA]"
              >
                <span
                  className={
                    currentValue === opt.value ? "font-medium" : "text-[#4A4945]"
                  }
                >
                  {opt.label}
                </span>
                {currentValue === opt.value && (
                  <Check className="w-3.5 h-3.5 text-[#1A1A1A]" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#1A1A1A]">
      <Navbar />

      {/* Page Header */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-14 pt-12 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-2">
            {filtered.length} PRIVATE RETREATS
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-normal">
            All Sanctuaries
          </h1>
        </div>

        {/* Search Summary Pill */}
        <div className="inline-flex flex-wrap items-center gap-4 px-5 py-2.5 border border-[#E2DFD8] bg-[#FAF9F6] text-xs">
          <span className="inline-flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-[#6B6A66]" />
            {searchCriteria.checkIn.replace(", 2026", "")} –{" "}
            {searchCriteria.checkOut.replace(", 2026", "")}
          </span>
          <span className="text-[#E2DFD8]">|</span>
          <span>{searchCriteria.guests} Guests</span>
          <span className="text-[#E2DFD8]">|</span>
          <span>{regionFilter}</span>
        </div>
      </section>

      {/* Filter Bar */}
      <div ref={filterBarRef} className="border-y border-[#E2DFD8] bg-[#F6F5F1]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {TERRAINS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTerrain(t)}
                className={`px-4 py-1.5 text-[10px] tracking-editorial uppercase rounded-full border transition-colors ${
                  terrain === t
                    ? "bg-[#1A1A1A] text-[#F6F5F1] border-[#1A1A1A]"
                    : "border-[#E2DFD8] text-[#6B6A66] hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                }`}
              >
                {t}
              </button>
            ))}

            <span className="hidden md:inline-block h-4 w-px bg-[#E2DFD8] mx-2" />

            {renderPopover("price", maxPrice, PRICE_OPTIONS, setMaxPrice)}
            {renderPopover("beds", minBedrooms, BEDROOM_OPTIONS, setMinBedrooms)}
          </div>

          <div className="flex items-center gap-5">
            {renderPopover("sort", sortBy, SORT_OPTIONS, setSortBy, true)}

            <button
              type="button"
              onClick={() => setMapView((m) => !m)}
              className="flex items-center gap-2.5 text-[10px] tracking-editorial uppercase"
            >
              <span>MAP VIEW</span>
              <span
                className={`w-8 h-4 rounded-full p-0.5 transition-colors flex items-center ${
                  mapView
                    ? "bg-[#1A1A1A] justify-end"
                    : "bg-[#D9D6CE] justify-start"
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-[#F6F5F1]" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Listing Grid */}
      <main className="max-w-[1440px] mx-auto px-6 md:px-14 py-14">
        {filtered.length === 0 ? (
          <div className="border border-[#E2DFD8] bg-[#FAF9F6] p-14 text-center">
            <h2 className="font-serif text-3xl mb-3">
              No sanctuaries match these filters.
            </h2>
            <p className="text-xs text-[#6B6A66] mb-6">
              Adjust your terrain, region, or price preferences to explore our
              full private collection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-6 py-3 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase"
            >
              RESET FILTERS
            </button>
          </div>
        ) : (
          <div
            className={`grid gap-8 ${
              mapView ? "grid-cols-1 lg:grid-cols-12" : "grid-cols-1"
            }`}
          >
            <div
              className={
                mapView
                  ? "lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8"
                  : "grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-14"
              }
            >
              {filtered.map((item) => {
                const isSaved = savedIds.includes(item.id);
                return (
                  <div key={item.id} className="group">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] bg-[#E6E3DC] mb-4">
                      <Link to={`/sanctuary/${item.id}`}>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleSave(item.id)}
                        aria-label="Save sanctuary"
                        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F6F5F1]/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            isSaved
                              ? "fill-[#1A1A1A] text-[#1A1A1A]"
                              : "text-[#1A1A1A]"
                          }`}
                        />
                      </button>
                    </div>

                    <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-1">
                      {item.region}
                    </p>
                    <Link to={`/sanctuary/${item.id}`}>
                      <h2 className="font-serif text-2xl font-normal mb-1 group-hover:opacity-75">
                        {item.name}
                      </h2>
                    </Link>
                    <p className="text-xs text-[#6B6A66] mb-2">
                      {item.highlights}
                    </p>
                    <p className="text-xs font-medium">
                      From {formatINR(item.price)} / night
                    </p>
                  </div>
                );
              })}
            </div>

            {mapView && (
              <aside className="lg:col-span-5">
                <div className="sticky top-28 border border-[#E2DFD8] bg-[#FAF9F6] p-8 rounded-[4px]">
                  <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-2">
                    ARCHITECTURAL COORDINATES
                  </p>
                  <h3 className="font-serif text-2xl mb-6">
                    Sanctuary Locations
                  </h3>
                  <div className="space-y-4">
                    {filtered.map((s) => (
                      <Link
                        key={s.id}
                        to={`/sanctuary/${s.id}`}
                        className="flex items-center justify-between py-3 border-b border-[#E2DFD8] hover:opacity-70 transition-opacity"
                      >
                        <div className="flex items-start gap-3">
                          <MapPin className="w-4 h-4 mt-0.5 text-[#2F3A35]" />
                          <div>
                            <p className="text-sm font-serif">{s.name}</p>
                            <p className="text-[11px] text-[#6B6A66]">
                              {s.locationShort} · {s.coordinates}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-medium">
                          {formatINR(s.price)}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}