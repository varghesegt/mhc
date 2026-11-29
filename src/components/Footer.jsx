import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUp, Clock } from "lucide-react";
import { HOSPITAL_INFO } from "../data/hospitalData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-dark text-slate-300 border-t border-slate-800 pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Summary */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="MHC Hospital Logo"
              className="h-11 w-auto object-contain bg-white rounded-xl p-1"
            />
            <div>
              <h4 className="font-heading text-lg font-bold text-white">
                {HOSPITAL_INFO.name}
              </h4>
              <p className="text-xs text-teal-400 font-medium">
                Dr. Murugan’s Health Care
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
            Multi-speciality clinical care in Tiruchirappalli uniting specialist
            physicians, modern surgical suites, and 24×7 emergency services with
            compassionate, affordable treatment.
          </p>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-emerald-300">
            <Clock className="w-3.5 h-3.5" />
            24×7 Emergency & Critical Care Open
          </div>
        </div>

        {/* Contact Details */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">
            Contact & Helpline
          </h4>
          <ul className="space-y-3.5 text-sm">
            <li>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="flex items-start gap-3 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{HOSPITAL_INFO.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${HOSPITAL_INFO.email}`}
                className="flex items-start gap-3 text-slate-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{HOSPITAL_INFO.email}</span>
              </a>
            </li>
            <li>
              <a
                href={HOSPITAL_INFO.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-slate-300 hover:text-white transition-colors"
              >
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{HOSPITAL_INFO.address}</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">
            Hospital
          </h4>
          <ul className="space-y-2.5 text-sm">
            {[
              ["Home", "/"],
              ["About Us", "/about"],
              ["Specialities", "/departments"],
              ["Our Doctors", "/doctors"],
              ["Book Appointment", "/appointment"],
              ["Contact Us", "/contact"],
            ].map(([label, to]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-slate-400 hover:text-teal-300 transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Location Map */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">
            Locate Us
          </h4>
          <div className="rounded-xl overflow-hidden border border-white/10 bg-slate-900">
            <iframe
              title="MHC Hospital Location"
              src={HOSPITAL_INFO.mapsEmbed}
              width="100%"
              height="180"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="border-0 block"
            />
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-black/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {HOSPITAL_INFO.fullName}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
