import { useState } from "react";
import { MessageSquare, X, Send, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const QUICK_REQUESTS = [
  "Private Helicopter / Airport Transfer",
  "In-Residence Chef & Dietary Menu",
  "Off-Market Sanctuary Inquiry",
  "Private Celebration Setup",
];

export default function ConciergeDrawer() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(QUICK_REQUESTS[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSent(true);
    setMessage("");
  };

  return (
    <>
      {/* Discreet Floating Trigger */}
      <button
        type="button"
        onClick={() => {
          setSent(false);
          setOpen(true);
        }}
        className="print:hidden fixed bottom-6 right-6 z-40 flex items-center gap-2.5 bg-[#1A1A1A] text-[#F6F5F1] px-5 py-3 shadow-2xl border border-white/15 hover:bg-[#2F3A35] transition-colors"
      >
        <MessageSquare className="w-3.5 h-3.5" />
        <span className="text-[10px] tracking-editorial uppercase">
          CONCIERGE
        </span>
      </button>

      {/* Slide-over Drawer */}
      <AnimatePresence>
        {open && (
          <div className="print:hidden fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-[#1A1A1A]/60 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-md bg-[#FAF9F6] border-l border-[#E2DFD8] h-full flex flex-col justify-between p-8 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#E2DFD8]">
                  <div>
                    <p className="text-[9px] tracking-editorial uppercase text-[#6B6A66]">
                      24/7 PRIVATE DESK
                    </p>
                    <h2 className="font-serif text-3xl font-normal mt-1">
                      Vespera Concierge
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="text-[#6B6A66] hover:text-[#1A1A1A]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {sent ? (
                  <div className="py-16 text-center space-y-4">
                    <CheckCircle2 className="w-8 h-8 text-[#2F3A35] mx-auto" />
                    <h3 className="font-serif text-2xl">
                      Your request is with our desk.
                    </h3>
                    <p className="text-xs text-[#6B6A66] leading-relaxed">
                      A senior Vespera house host will respond privately within
                      15 minutes.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-4 px-6 py-2.5 border border-[#1A1A1A] text-[10px] tracking-editorial uppercase hover:bg-[#1A1A1A] hover:text-[#F6F5F1] transition-colors"
                    >
                      NEW MESSAGE
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-6">
                    <div>
                      <p className="text-[10px] tracking-editorial uppercase text-[#4A4945] mb-3">
                        HOW MAY WE ASSIST?
                      </p>
                      <div className="space-y-2">
                        {QUICK_REQUESTS.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => setTopic(q)}
                            className={`w-full text-left px-4 py-2.5 text-xs border transition-colors ${
                              topic === q
                                ? "border-[#1A1A1A] bg-[#1A1A1A] text-[#F6F5F1]"
                                : "border-[#E2DFD8] bg-white text-[#4A4945] hover:border-[#1A1A1A]"
                            }`}
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-editorial uppercase text-[#4A4945] mb-2">
                        YOUR NOTE
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share preferred dates, sanctuary name, or bespoke arrangements..."
                        className="w-full bg-white border border-[#D4D0C7] p-3.5 text-xs focus:outline-none focus:border-[#1A1A1A]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-[#1A1A1A] text-[#F6F5F1] text-[10px] tracking-editorial uppercase inline-flex items-center justify-center gap-2 hover:bg-[#2F3A35] transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" /> SEND TO CONCIERGE
                    </button>
                  </form>
                )}
              </div>

              <div className="pt-6 border-t border-[#E2DFD8] text-[11px] text-[#6B6A66] space-y-1">
                <p>Direct Line: +91 22 6104 8800</p>
                <p>Private Desk: concierge@vespera.in</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}