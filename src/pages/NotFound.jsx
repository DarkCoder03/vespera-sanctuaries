import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F6F5F1] text-[#1A1A1A] flex flex-col justify-between">
      <Navbar />

      <main className="max-w-2xl mx-auto px-6 py-32 text-center">
        <p className="text-[10px] tracking-[0.26em] uppercase text-[#6B6A66] mb-4">
          ERROR 404
        </p>
        <h1 className="font-serif text-4xl sm:text-6xl font-normal mb-5 leading-tight">
          This path leads beyond the ridge.
        </h1>
        <p className="text-xs text-[#6B6A66] leading-relaxed max-w-md mx-auto mb-10">
          The page or residence you are looking for may have been moved or is
          currently off-market. Return to our curated collection below.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="px-8 py-3.5 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase hover:bg-[#2F3A35] transition-colors"
          >
            RETURN HOME
          </Link>
          <Link
            to="/sanctuaries"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-[#1A1A1A] text-[10px] tracking-editorial uppercase hover:bg-[#1A1A1A] hover:text-[#F6F5F1] transition-colors"
          >
            EXPLORE SANCTUARIES <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}