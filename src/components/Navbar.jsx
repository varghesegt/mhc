import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Phone,
  MapPin,
  CalendarCheck,
  Menu,
  X,
  ArrowRight,
  Clock,
  CornerDownLeft,
} from "lucide-react";
import { HOSPITAL_INFO, SEARCHABLE_ITEMS } from "../data/hospitalData";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Specialities", to: "/departments" },
  { name: "Doctors", to: "/doctors" },
  { name: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const filteredResults =
    query.trim() === ""
      ? []
      : SEARCHABLE_ITEMS.filter(
          (item) =>
            item.keywords.includes(query.toLowerCase().trim()) ||
            item.name.toLowerCase().includes(query.toLowerCase().trim())
        ).slice(0, 8);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSelect = (link) => {
    setQuery("");
    setSearchOpen(false);
    setDrawerOpen(false);
    navigate(link);
  };

  const handleSearchKeyDown = (e) => {
    if (!filteredResults.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filteredResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filteredResults.length) % filteredResults.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = filteredResults[activeIndex];
      if (target) handleSelect(target.link);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* Top Utility Strip */}
        <div className="bg-brand-navy text-slate-200 text-xs border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-2 font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                24×7 Emergency & Trauma Care
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-300">
                <Clock className="w-3.5 h-3.5 text-teal-400" />
                OP: Mon – Sat, 9:00 AM – 8:00 PM
              </span>
            </div>
            <div className="flex items-center gap-5">
              <a
                href={HOSPITAL_INFO.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                {HOSPITAL_INFO.shortAddress}
              </a>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-emerald-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                {HOSPITAL_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <nav
          aria-label="Primary navigation"
          className={`transition-all duration-200 border-b ${
            scrolled
              ? "bg-white/95 backdrop-blur-lg border-slate-200/90 shadow-md"
              : "bg-white/90 backdrop-blur-md border-slate-200/60"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            {/* Brand */}
            <Link to="/" className="flex items-center gap-3 shrink-0 group">
              <img
                src="/logo.png"
                alt="MHC Hospital Logo"
                className="h-10 sm:h-11 w-auto object-contain"
              />
              <div className="hidden sm:block leading-tight">
                <span className="block font-heading font-extrabold text-brand-navy text-base tracking-tight">
                  MHC Hospital
                </span>
                <span className="block text-[11px] font-medium text-slate-500">
                  Dr. Murugan’s Health Care
                </span>
              </div>
            </Link>

            {/* Desktop Links with Sliding Indicator */}
            <div className="hidden lg:flex items-center gap-1 bg-slate-100/70 p-1 rounded-xl border border-slate-200/70">
              {navLinks.map((item) => {
                const isActive =
                  item.to === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.to);
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={`relative px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? "text-brand-navy font-semibold"
                        : "text-slate-600 hover:text-brand-navy"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-white shadow-sm ring-1 ring-slate-900/5"
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </NavLink>
                );
              })}
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/80 text-slate-600 hover:text-brand-navy hover:border-slate-300 hover:bg-white text-sm transition-all"
              >
                <Search className="w-4 h-4 text-teal-600" />
                <span>Find doctor or care</span>
                <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 bg-white border border-slate-200 rounded">
                  Ctrl K
                </kbd>
              </button>

              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-teal hover:bg-teal-700 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                Book Appointment
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center gap-2">
              <button
                type="button"
                aria-label="Search doctors and specialities"
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setDrawerOpen(true)}
                className="p-2 rounded-xl bg-brand-navy text-white"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Command Search Palette */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-brand-navy/55 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-20 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-white rounded-2xl shadow-elevated border border-slate-200 overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
                <Search className="w-5 h-5 text-teal-600 shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Search doctors, specialities, or symptoms (e.g., Spine, ENT, Kidney)..."
                  className="w-full text-sm text-slate-900 placeholder:text-slate-400 border-0 focus:ring-0 p-0"
                />
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-96 overflow-y-auto divide-y divide-slate-100">
                {query.trim() === "" ? (
                  <div className="p-5 text-xs text-slate-500 space-y-4">
                    <div>
                      <p className="font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                        Quick Department Jump
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {[
                          "Orthopaedics",
                          "ENT",
                          "Nephrology",
                          "Pediatrics",
                          "Dermatology",
                          "General Medicine",
                          "Gastroenterology",
                          "Obstetrics & Gynecology",
                        ].map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() =>
                              handleSelect(`/doctors?dept=${encodeURIComponent(tag)}`)
                            }
                            className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-800 font-medium transition-colors"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Use ↑ ↓ arrows and Enter to navigate</span>
                      <span>ESC to close</span>
                    </div>
                  </div>
                ) : filteredResults.length > 0 ? (
                  filteredResults.map((item, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => handleSelect(item.link)}
                        className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors ${
                          active ? "bg-teal-50/90" : "hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-10 h-10 rounded-xl object-cover object-top border border-slate-200 shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-xl bg-brand-navy text-white font-heading font-bold text-xs flex items-center justify-center shrink-0">
                              {item.initials}
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-brand-navy truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-600">
                            {item.type}
                          </span>
                          {active ? (
                            <CornerDownLeft className="w-3.5 h-3.5 text-teal-600" />
                          ) : (
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                          )}
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="p-8 text-center text-sm text-slate-500">
                    No matching doctors or specialities found for “{query}”.
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Slide-Over Navigation */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-brand-navy/55 backdrop-blur-sm md:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 290, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-80 max-w-[85vw] h-full bg-white shadow-2xl flex flex-col"
            >
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img src="/logo.png" alt="MHC Logo" className="h-9 w-auto object-contain" />
                  <span className="font-heading font-bold text-brand-navy text-sm">
                    MHC Hospital
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 flex-1 overflow-y-auto space-y-1">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setDrawerOpen(false)}
                    className={({ isActive }) =>
                      `block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-teal-50 text-teal-800 font-semibold"
                          : "text-slate-700 hover:bg-slate-100"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>

              <div className="p-4 border-t border-slate-200 space-y-2.5 bg-slate-50">
                <Link
                  to="/appointment"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-teal text-white text-sm font-semibold shadow-sm"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book Appointment
                </Link>
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-medium"
                >
                  <Phone className="w-4 h-4 text-teal-600" />
                  {HOSPITAL_INFO.phoneDisplay}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
