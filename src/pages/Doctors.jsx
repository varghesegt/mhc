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
} from "lucide-react";
import { DOCTORS, DOCTOR_CATEGORIES } from "../data/hospitalData";

const timeSlots = ["09:00 AM", "10:00 AM", "11:30 AM", "03:00 PM", "05:00 PM"];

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

function BookingModal({ open, onClose, onConfirm, doctor, date, time }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setName("");
      setPhone("");
    }
  }, [open]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onConfirm(name.trim(), phone.trim());
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 relative"
          >
            <button
              type="button"
              aria-label="Close booking dialog"
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
              Confirm Consultation
            </span>
            <h2 className="text-xl font-bold text-brand-navy mt-1">
              {doctor?.name}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{doctor?.dept}</p>

            <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-teal-50 border border-teal-100 text-xs font-medium text-teal-900 flex items-center justify-between">
              <span>Date: {date}</span>
              <span>Time: {time}</span>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Patient Full Name *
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
                  Phone Number (optional)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g., +91 98765 43210"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-brand-teal hover:bg-teal-700 text-white text-sm font-semibold shadow-sm transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Send via WhatsApp
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DoctorBookingControls({
  doctor,
  selectedDate,
  setSelectedDate,
  selectedTime,
  setSelectedTime,
  onOpenModal,
}) {
  const ready = Boolean(selectedDate && selectedTime);

  return (
    <div className="space-y-3 pt-3 border-t border-slate-100">
      <div className="flex items-center gap-2">
        <Calendar className="w-4 h-4 text-teal-600 shrink-0" />
        <input
          type="date"
          aria-label={`Select appointment date for ${doctor.name}`}
          min={todayISO()}
          max={maxDateISO()}
          value={selectedDate || ""}
          onChange={(e) => setSelectedDate(doctor.id, e.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>

      <div className="flex items-start gap-2">
        <Clock className="w-4 h-4 text-teal-600 shrink-0 mt-1" />
        <div className="flex flex-wrap gap-1.5">
          {timeSlots.map((slot) => {
            const active = selectedTime === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedTime(doctor.id, slot)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                  active
                    ? "bg-brand-teal text-white border-brand-teal"
                    : "border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-teal-800"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onClick={() => onOpenModal(doctor)}
          disabled={!ready}
          className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
            ready
              ? "bg-brand-teal hover:bg-teal-700 text-white shadow-sm"
              : "bg-slate-100 text-slate-400 cursor-not-allowed"
          }`}
        >
          <Send className="w-3.5 h-3.5" />
          Book Slot
        </button>

        <a
          href={`tel:${doctor.phone}`}
          className="py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-teal-600" />
          Call Desk
        </a>
      </div>
    </div>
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

  const [selectedDate, setSelectedDate] = useState({});
  const [selectedTime, setSelectedTime] = useState({});
  const [modal, setModal] = useState({ open: false, doctor: null });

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

  const updateDate = (id, val) =>
    setSelectedDate((prev) => ({ ...prev, [id]: val }));
  const updateTime = (id, val) =>
    setSelectedTime((prev) => ({ ...prev, [id]: val }));

  const handleConfirm = (patientName, patientPhone) => {
    const d = modal.doctor;
    if (!d) return;
    const msg =
      `Hello MHC Hospital, ${getGreeting()}.\n\n` +
      `I would like to book an appointment:\n` +
      `Doctor: ${d.name}\n` +
      `Qualification: ${d.degree}\n` +
      `Department: ${d.dept}\n` +
      `Date: ${selectedDate[d.id]}\n` +
      `Time: ${selectedTime[d.id]}\n` +
      `Patient Name: ${patientName}` +
      (patientPhone ? `\nContact: ${patientPhone}` : "");

    window.open(
      `https://wa.me/${d.whatsapp}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setModal({ open: false, doctor: null });
  };

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      {/* Header */}
      <section className="bg-brand-navy text-white py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 text-xs font-semibold uppercase tracking-wider mb-4">
              Medical Faculty • {DOCTORS.length} Specialists
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Our Specialist Doctors
            </h1>
            <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              Browse specialists by department, review qualifications, and select
              a convenient date and time slot for instant booking.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Department Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-10">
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
              Showing {filtered.length} of {DOCTORS.length} doctors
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
                    ? "bg-brand-navy text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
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
            <div className="mb-7">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Clinical Faculty
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-brand-navy">
                Specialist Profiles ({photographedDoctors.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {photographedDoctors.map((d) => (
                <article
                  key={d.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all overflow-hidden flex flex-col"
                >
                  <Link
                    to={`/doctors/${d.slug}`}
                    className="block relative aspect-[4/5] bg-slate-100 overflow-hidden group"
                  >
                    <img
                      src={d.image}
                      alt={d.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-navy/80 via-brand-navy/25 to-transparent" />
                    <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[11px] font-semibold text-brand-navy">
                      {d.category}
                    </span>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/doctors/${d.slug}`}
                          className="font-heading font-bold text-lg text-brand-navy hover:text-teal-700 transition-colors"
                        >
                          {d.name}
                        </Link>
                        <Link
                          to={`/doctors/${d.slug}`}
                          aria-label={`View profile for ${d.name}`}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-teal-700 hover:bg-teal-50 shrink-0"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>

                      <p className="mt-1.5 text-xs font-medium text-teal-700 flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                        <span>{d.degree}</span>
                      </p>
                      <p className="mt-1 text-xs text-slate-600 flex items-center gap-1.5">
                        <Stethoscope className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                        <span>{d.dept}</span>
                      </p>
                    </div>

                    <DoctorBookingControls
                      doctor={d}
                      selectedDate={selectedDate[d.id]}
                      setSelectedDate={updateDate}
                      selectedTime={selectedTime[d.id]}
                      setSelectedTime={updateTime}
                      onOpenModal={(doc) => setModal({ open: true, doctor: doc })}
                    />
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
                  className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover transition-all p-5 flex flex-col justify-between gap-4"
                >
                  <div>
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

                      <Link
                        to={`/doctors/${d.slug}`}
                        aria-label={`View profile for ${d.name}`}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-teal-700 hover:bg-teal-50 shrink-0"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <p className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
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

                  <DoctorBookingControls
                    doctor={d}
                    selectedDate={selectedDate[d.id]}
                    setSelectedDate={updateDate}
                    selectedTime={selectedTime[d.id]}
                    setSelectedTime={updateTime}
                    onOpenModal={(doc) => setModal({ open: true, doctor: doc })}
                  />
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      <BookingModal
        open={modal.open}
        doctor={modal.doctor}
        date={modal.doctor ? selectedDate[modal.doctor.id] : ""}
        time={modal.doctor ? selectedTime[modal.doctor.id] : ""}
        onClose={() => setModal({ open: false, doctor: null })}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
