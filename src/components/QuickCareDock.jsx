import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, MessageCircle, CalendarCheck, Headphones, X } from "lucide-react";
import { HOSPITAL_INFO } from "../data/hospitalData";

export default function QuickCareDock() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile Bottom Sticky Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-lg border-t border-slate-200 shadow-[0_-8px_24px_rgba(7,26,47,0.08)] px-3 py-2.5 flex items-center gap-2">
        <a
          href={HOSPITAL_INFO.phoneHref}
          className="flex-1 py-2.5 px-3 rounded-xl border border-slate-200 bg-slate-50 text-brand-navy text-xs font-semibold flex items-center justify-center gap-1.5"
        >
          <Phone className="w-3.5 h-3.5 text-rose-600" />
          24×7 Call
        </a>
        <Link
          to="/appointment"
          className="flex-[1.35] py-2.5 px-3 rounded-xl bg-brand-teal text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm"
        >
          <CalendarCheck className="w-3.5 h-3.5" />
          Book OPD
        </Link>
        <a
          href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="p-2.5 rounded-xl bg-emerald-600 text-white flex items-center justify-center"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
      </div>

      {/* Desktop Floating Care Concierge */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              className="w-72 bg-white rounded-2xl border border-slate-200 shadow-elevated p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                    24×7 Patient Desk
                  </p>
                  <p className="font-heading font-bold text-sm text-brand-navy">
                    How can we assist you?
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close patient desk"
                  onClick={() => setOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2">
                <Link
                  to="/appointment"
                  onClick={() => setOpen(false)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-brand-teal hover:bg-teal-700 text-white text-xs font-semibold flex items-center gap-2 transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book Specialist Appointment
                </Link>
                <a
                  href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-semibold flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" />
                  Chat on WhatsApp Desk
                </a>
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-brand-navy border border-slate-200 text-xs font-semibold flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-rose-600" />
                  Emergency: {HOSPITAL_INFO.phoneDisplay}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-brand-navy hover:bg-slate-800 text-white text-xs font-semibold shadow-elevated border border-white/15 transition-all"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <Headphones className="w-4 h-4 text-teal-300" />
          <span>24×7 Care Desk</span>
        </button>
      </div>
    </>
  );
}
