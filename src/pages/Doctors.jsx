import React, { useState, useMemo, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Phone,
  Calendar,
  Clock,
  Send,
  X,
  GraduationCap,
  Stethoscope,
  ArrowUpRight,
  CalendarCheck,
  UserCheck,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import PageHeader from "../components/PageHeader";
import { DOCTORS, DOCTOR_CATEGORIES, HOSPITAL_INFO } from "../data/hospitalData";

const DOCTORS_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Specialist Doctors in Trichy — MHC Hospital",
      description:
        "Directory of 30+ specialist doctors and consultants across orthopaedics, spine surgery, ENT, nephrology, gastroenterology, obstetrics, paediatrics, and critical care in Trichy.",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: DOCTORS.map((d, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Physician",
            name: d.name,
            medicalSpecialty: d.dept,
            description: `${d.degree} — ${d.bio}`,
            url: `${HOSPITAL_INFO.siteUrl}/doctors/${d.slug}`,
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${HOSPITAL_INFO.siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Doctors", item: `${HOSPITAL_INFO.siteUrl}/doctors` },
      ],
    },
  ],
};

const MORNING_SLOTS = ["09:00 AM", "10:00 AM", "11:30 AM"];
const EVENING_SLOTS = ["03:00 PM", "05:00 PM", "06:30 PM"];

const todayISO = () => new Date().toISOString().slice(0, 10);

const maxDateISO = () => {
  const d = new Date();
  d.setMonth(d.getMonth() + 2);
  return d.toISOString().slice(0, 10);
};

const getGreeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
};

function QuickBookModal({ open, onClose, doctor }) {
  const [date, setDate] = useState(todayISO());
  const [time, setTime] = useState("10:00 AM");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setDate(todayISO());
      setTime("10:00 AM");
      setName("");
      setPhone("");
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open, doctor]);

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!doctor || !name.trim() || !date || !time) return;

    const msg =
      `Hello MHC Hospital, ${getGreeting()}.\n\n` +
      `I would like to book an appointment:\n` +
      `Doctor: ${doctor.name}\n` +
      `Qualification: ${doctor.degree}\n` +
      `Department: ${doctor.dept}\n` +
      `Date: ${date}\n` +
      `Time: ${time}\n` +
      `Patient Name: ${name.trim()}` +
      (phone.trim() ? `\nContact: ${phone.trim()}` : "");

    window.open(
      `https://wa.me/${doctor.whatsapp}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
    onClose();
  };

  return (
    <AnimatePresence>
      {open && doctor && (
        <motion.div
          className="fixed inset-0 z-50 bg-brand-navy/60 backdrop-blur-sm flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 12 }}
            className="bg-white rounded-3xl border border-slate-200 shadow-elevated max-w-lg w-full overflow-hidden relative"
          >
            <div className="bg-brand-navy text-white p-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                {doctor.image ? (
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-14 h-14 rounded-2xl object-cover object-top border border-white/20 shrink-0"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white font-heading font-bold text-base flex items-center justify-center shrink-0">
                    {doctor.initials}
                  </div>
                )}
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    Instant Outpatient Slot
                  </span>
                  <h2 className="text-lg font-bold truncate">{doctor.name}</h2>
                  <p className="text-xs text-slate-300 truncate">{doctor.dept}</p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close booking dialog"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirm} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Preferred Date
                </label>
                <div className="relative flex items-center">
                  <Calendar className="w-4 h-4 text-teal-600 absolute left-3.5 pointer-events-none" />
                  <input
                    type="date"
                    required
                    min={todayISO()}
                    max={maxDateISO()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-semibold text-slate-700">
                  Select Time Slot
                </label>
                <div className="space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Morning OPD
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {MORNING_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-colors flex items-center justify-center gap-1 ${
                          time === slot
                            ? "bg-brand-teal text-white border-brand-teal"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:border-teal-300"
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        {slot}
                      </button>
                    ))}
                  </div>

                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 pt-1">
                    Afternoon & Evening OPD
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {EVENING_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-colors flex items-center justify-center gap-1 ${
                          time === slot
                            ? "bg-brand-teal text-white border-brand-teal"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:border-teal-300"
                        }`}
                      >
                        <Clock className="w-3 h-3" />
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Patient Name *
                  </label>
                  <input
                    ref={inputRef}
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter patient name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-brand-teal hover:bg-teal-700 text-white text-sm font-semibold shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Confirm via WhatsApp
                </button>
                <a
                  href={`tel:${doctor.phone}`}
                  className="py-3 px-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-brand-navy text-sm font-semibold flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-4 h-4 text-teal-600" />
                  Call
                </a>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Doctors() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDept = searchParams.get("dept") || "All";

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(() => {
    const match = DOCTOR_CATEGORIES.find(
      (c) => c.toLowerCase() === initialDept.toLowerCase()
    );
    return match || "All";
  });
  const [bookingDoctor, setBookingDoctor] = useState(null);

  useEffect(() => {
    const paramDept = searchParams.get("dept");
    if (paramDept) {
      const match = DOCTOR_CATEGORIES.find(
        (c) =>
          c.toLowerCase() === paramDept.toLowerCase() ||
          c.toLowerCase().includes(paramDept.toLowerCase())
      );
      if (match) setActiveCategory(match);
    }
  }, [searchParams]);

  const categoryCounts = useMemo(() => {
    const counts = { All: DOCTORS.length };
    DOCTORS.forEach((d) => {
      counts[d.category] = (counts[d.category] || 0) + 1;
    });
    return counts;
  }, []);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === "All") {
      searchParams.delete("dept");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ dept: cat }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    const s = search.toLowerCase().trim();
    return DOCTORS.filter((d) => {
      const catMatch = activeCategory === "All" || d.category === activeCategory;
      if (!catMatch) return false;
      if (!s) return true;
      return (
        d.name.toLowerCase().includes(s) ||
        d.degree.toLowerCase().includes(s) ||
        d.dept.toLowerCase().includes(s) ||
        d.category.toLowerCase().includes(s)
      );
    });
  }, [search, activeCategory]);

  const photographedDoctors = filtered.filter((d) => Boolean(d.image));
  const consultantDirectory = filtered.filter((d) => !d.image);

  return (
    <div className="bg-brand-ivory text-slate-900 min-h-screen">
      <SeoHead
        title="Specialist Doctors in Trichy (30+ Consultants) | MHC Hospital"
        description="Find and book appointments with 30+ specialist doctors at MHC Hospital Trichy across Orthopaedics & Spine, ENT, Pulmonology, Gastroenterology, Obstetrics, Urology, Nephrology & Critical Care."
        keywords="doctors in Trichy, specialist doctors MHC Hospital, spine surgeon Trichy, ENT specialist Trichy, nephrologist Trichy, gynaecologist Trichy, orthopaedic doctor Trichy"
        path="/doctors"
        image="/images/doctor1.jpg"
        schema={DOCTORS_SCHEMA}
      />

      <PageHeader
        breadcrumbs={[{ label: "Doctors" }]}
        title="Our Specialist"
        accentWord="Doctors"
        subtitle={`Explore credentials and clinical focus across ${DOCTORS.length} consultants, and schedule an outpatient slot in two clicks.`}
      />

      {/* Search & Department Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
              <Search className="w-4 h-4 text-teal-600 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search doctor name, qualification (e.g., MS, DNB), or speciality..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 border-0 focus:ring-0 p-0"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <div className="text-xs font-semibold text-slate-500 px-1 shrink-0">
              Showing {filtered.length} of {DOCTORS.length} specialists
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {DOCTOR_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeCategory === cat
                    ? "bg-brand-navy text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat} ({categoryCounts[cat] || 0})
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="text-slate-600 text-sm">
              No doctors found matching your current search or department filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                handleCategoryChange("All");
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-teal-50 text-teal-800 text-xs font-semibold hover:bg-teal-100"
            >
              Show All Doctors
            </button>
          </div>
        )}

        {/* Doctors with Verified Portraits */}
        {photographedDoctors.length > 0 && (
          <section>
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                  Clinical Faculty
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                  Specialist Profiles ({photographedDoctors.length})
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {photographedDoctors.map((d) => (
                <article
                  key={d.id}
                  className="group bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover hover:border-teal-300 transition-all overflow-hidden flex flex-col"
                >
                  <Link
                    to={`/doctors/${d.slug}`}
                    className="block relative aspect-[4/5] bg-slate-100 overflow-hidden"
                  >
                    <img
                      src={d.image}
                      alt={d.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-navy/85 via-brand-navy/30 to-transparent" />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-semibold text-brand-navy">
                        {d.category}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/90 text-white text-[10px] font-semibold">
                        <UserCheck className="w-3 h-3" />
                        OP Available
                      </span>
                    </div>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <Link
                        to={`/doctors/${d.slug}`}
                        className="font-heading font-bold text-lg text-brand-navy hover:text-teal-700 transition-colors block"
                      >
                        {d.name}
                      </Link>
                      <p className="mt-1.5 text-xs font-semibold text-teal-700 flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                        <span>{d.degree}</span>
                      </p>
                      <p className="mt-1 text-xs text-slate-500 flex items-center gap-1.5">
                        <Stethoscope className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                        <span>{d.dept}</span>
                      </p>
                      <p className="mt-3 text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {d.bio}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setBookingDoctor(d)}
                        className="flex-1 py-2.5 px-3.5 rounded-xl bg-brand-teal hover:bg-teal-700 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <CalendarCheck className="w-3.5 h-3.5" />
                        Book Appointment
                      </button>
                      <Link
                        to={`/doctors/${d.slug}`}
                        className="py-2.5 px-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-brand-navy text-xs font-semibold transition-colors inline-flex items-center gap-1"
                      >
                        Profile
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Consultant Directory (Zero Empty Photo Holders) */}
        {consultantDirectory.length > 0 && (
          <section>
            <div className="mb-7">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Consultant Roster
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                Senior & Visiting Consultants ({consultantDirectory.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {consultantDirectory.map((d) => (
                <article
                  key={d.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover hover:border-teal-300 transition-all p-5 flex flex-col justify-between gap-4 relative overflow-hidden"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-navy to-teal-600" />
                  <div className="pt-1">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-navy to-teal-700 text-white font-heading font-bold text-sm flex items-center justify-center shrink-0">
                          {d.initials}
                        </div>
                        <div className="min-w-0">
                          <Link
                            to={`/doctors/${d.slug}`}
                            className="font-heading font-bold text-base text-brand-navy hover:text-teal-700 transition-colors block truncate"
                          >
                            {d.name}
                          </Link>
                          <span className="inline-block mt-0.5 text-[11px] font-semibold text-teal-700">
                            {d.category}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                      <span>{d.degree}</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-500 flex items-center gap-1.5">
                      <Stethoscope className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{d.dept}</span>
                    </p>
                    <p className="mt-3 text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {d.bio}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setBookingDoctor(d)}
                      className="flex-1 py-2.5 px-3.5 rounded-xl bg-brand-teal hover:bg-teal-700 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <CalendarCheck className="w-3.5 h-3.5" />
                      Book Appointment
                    </button>
                    <Link
                      to={`/doctors/${d.slug}`}
                      className="py-2.5 px-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-brand-navy text-xs font-semibold transition-colors inline-flex items-center gap-1"
                    >
                      Profile
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      <QuickBookModal
        open={Boolean(bookingDoctor)}
        doctor={bookingDoctor}
        onClose={() => setBookingDoctor(null)}
      />
    </div>
  );
}
