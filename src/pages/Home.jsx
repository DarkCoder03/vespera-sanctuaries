import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookingDock from "../components/BookingDock";
import LuxuryImage from "../components/LuxuryImage";
import RecentlyViewed from "../components/RecentlyViewed";
import { SANCTUARIES } from "../data/sanctuaries";
import { useApp } from "../context/AppContext";

export default function Home() {
  const { formatPrice } = useApp();
  const featured = SANCTUARIES.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#1A1A1A]">
      <Navbar transparent />

      {/* Hero Section */}
      <section className="relative h-[86vh] min-h-[620px] w-full flex flex-col justify-center items-center">
        <img
          src="/images/julian-zwengel-HbBfZi_sGnU-unsplash.jpg"
          alt="Misty Alpine Forest"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/65" />

        <div className="relative z-10 text-center px-6 max-w-3xl -mt-10">
          <p className="text-[10px] tracking-[0.26em] uppercase text-[#E2DFD8]/85 mb-5">
            PRIVATE ARCHITECTURAL RETREATS
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-[68px] font-normal text-[#F6F5F1] leading-[1.08] tracking-tight">
            Escape the Noise. Find Your Peace.
          </h1>
        </div>

        {/* Custom Luxury Booking Dock */}
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 z-30 w-[92%] max-w-5xl">
          <BookingDock />
        </div>
      </section>

      {/* Curated Sanctuaries */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-14 pt-32 pb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-3">
              CURATED SANCTUARIES
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-normal">
              Quiet residences in remote landscapes
            </h2>
          </div>
          <p className="text-xs text-[#6B6A66] max-w-xs leading-relaxed">
            Selected for architectural restraint, natural light, and complete
            privacy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((item) => (
            <Link
              key={item.id}
              to={`/sanctuary/${item.id}`}
              className="group block"
            >
              <LuxuryImage
                src={item.image}
                alt={item.name}
                wrapperClassName="aspect-[4/5] rounded-[4px] mb-5"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-1.5">
                {item.region}
              </p>
              <h3 className="font-serif text-2xl font-normal mb-1.5 group-hover:opacity-75 transition-opacity">
                {item.name}
              </h3>
              <p className="text-xs text-[#6B6A66] leading-relaxed mb-2.5">
                {item.tagline}
              </p>
              <p className="text-xs font-medium">
                From {formatPrice(item.price)} / night
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial Manifesto Banner */}
      <section
        id="manifesto"
        className="relative py-32 md:py-40 px-6 flex items-center justify-center text-center overflow-hidden"
      >
        <img
          src="/images/tobias-tullius-RhjVGxILcqE-unsplash.jpg"
          alt="Atmospheric Pine Forest"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/70" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#E2DFD8]/70 mb-6">
            THE HOUSE ETHOS
          </p>
          <blockquote className="font-serif text-2xl sm:text-4xl text-[#F6F5F1] leading-snug font-normal">
            Architecture that bows to the silence of old-growth pines. Designed
            for unhurried mornings, cold mountain air, and complete stillness.
          </blockquote>
        </div>
      </section>

      {/* Seasonal Collections */}
      <section
        id="collections"
        className="max-w-[1440px] mx-auto px-6 md:px-14 py-24"
      >
        <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-3">
          SEASONAL COLLECTIONS
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-normal mb-12">
          Curated by climate and solitude
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link
            to="/sanctuaries?terrain=Alpine"
            className="group relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[#1A1A1A]"
          >
            <img
              src="/images/pexels-freestockpro-12932834.jpg"
              alt="Winter Chalets"
              className="w-full h-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 text-[#F6F5F1]">
              <h3 className="font-serif text-3xl font-normal mb-2">
                Winter Chalets
              </h3>
              <span className="inline-flex items-center gap-2 text-[10px] tracking-editorial uppercase border-b border-white/50 pb-1">
                EXPLORE COLLECTION <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </Link>

          <Link
            to="/sanctuaries?terrain=Lakeside"
            className="group relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[#1A1A1A]"
          >
            <img
              src="/images/ian-keefe-OgcJIKRnRC8-unsplash.jpg"
              alt="Lakeside Solitude"
              className="w-full h-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-8 left-8 text-[#F6F5F1]">
              <h3 className="font-serif text-3xl font-normal mb-2">
                Lakeside Solitude
              </h3>
              <span className="inline-flex items-center gap-2 text-[10px] tracking-editorial uppercase border-b border-white/50 pb-1">
                EXPLORE COLLECTION <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* Personalized Recently Considered Rail */}
      <RecentlyViewed />

      <Footer />
    </div>
  );
}