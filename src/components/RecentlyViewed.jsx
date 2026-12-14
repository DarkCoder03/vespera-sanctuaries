import { Link } from "react-router-dom";
import { SANCTUARIES } from "../data/sanctuaries";
import { useApp } from "../context/AppContext";
import LuxuryImage from "./LuxuryImage";

export default function RecentlyViewed({ excludeId = null }) {
  const { recentIds, clearRecent, formatPrice } = useApp();

  const items = recentIds
    .filter((id) => id !== excludeId)
    .map((id) => SANCTUARIES.find((s) => s.id === id))
    .filter(Boolean);

  if (items.length === 0) return null;

  return (
    <section className="max-w-[1440px] mx-auto px-6 md:px-14 py-20 border-t border-[#E2DFD8]">
      <div className="flex items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-[10px] tracking-editorial uppercase text-[#6B6A66] mb-2">
            RECENTLY CONSIDERED
          </p>
          <h2 className="font-serif text-3xl font-normal">
            Continue where you left off
          </h2>
        </div>

        <button
          type="button"
          onClick={clearRecent}
          className="text-[10px] tracking-editorial uppercase text-[#6B6A66] hover:text-[#1A1A1A] underline underline-offset-4"
        >
          CLEAR HISTORY
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {items.map((item) => (
          <Link
            key={item.id}
            to={`/sanctuary/${item.id}`}
            className="group block"
          >
            <LuxuryImage
              src={item.image}
              alt={item.name}
              wrapperClassName="aspect-[4/3] rounded-[4px] mb-3.5"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66] mb-1">
              {item.region}
            </p>
            <h3 className="font-serif text-xl font-normal group-hover:opacity-75 transition-opacity">
              {item.name}
            </h3>
            <p className="text-xs font-medium mt-1">
              From {formatPrice(item.price)} / night
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}