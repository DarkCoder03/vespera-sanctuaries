import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Toast() {
  const { toast, clearToast } = useApp();

  return (
    <div className="print:hidden fixed bottom-6 left-6 z-[110] pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto bg-[#1A1A1A] text-[#F6F5F1] border border-white/15 shadow-2xl px-5 py-3.5 flex items-center gap-3.5 max-w-sm"
          >
            <span className="w-5 h-5 rounded-full bg-[#2F3A35] flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 text-[#F6F5F1]" />
            </span>
            <p className="text-xs tracking-wide leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={clearToast}
              aria-label="Dismiss notification"
              className="text-[#A8A6A1] hover:text-white pl-2 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}