import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  Calendar,
  Clock,
  Send,
  ChevronLeft,
  Phone,
  MapPin,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DOCTORS, DOCTOR_CATEGORIES, HOSPITAL_INFO } from "../data/hospitalData";

const timeSlots = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "03:00 PM",
  "04:30 PM",
  "06:00 PM",
];

const todayISO = () => new Date().toISOString().slice(0, 10);

const maxDateISO = () => {
  const d = new Date();
  d.setMonth(d.getMonth() + 2);
  return d.toISOString().slice(0, 10);
};

function ConfirmModal({
  open,
  onClose,
  doctor,
  department,
  date,
  time,
  name,
  phone,
  onConfirm,
}) {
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
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-6 w-full max-w-md relative"
          >
            <button
              type="button"
              aria-label="Close confirmation"
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
              Review Details
            </span>
            <h3 className="text-xl font-bold text-brand-navy mt-1">
              Confirm Appointment Request
            </h3>

            <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Doctor</span>
                <span className="font-semibold text-brand-navy text-right">
                  {doctor ? doctor.name : "Any Available Specialist"}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Department</span>
                <span className="font-medium text-slate-800 text-right">
                  {doctor ? doctor.dept : department === "All" ? "General Consultation" : department}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Date & Time</span>
                <span className="font-medium text-teal-700 text-right">
                  {date} • {time}
                </span>
              </div>
              <div className="flex justify-between gap-2 pt-2 border-t border-slate-200">
                <span className="text-slate-500">Patient</span>
                <span className="font-semibold text-slate-900 text-right">
                  {name} ({phone})
                </span>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 font-semibold text-sm text-slate-700 transition-colors"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="flex-1 py-2.5 rounded-xl bg-brand-teal hover:bg-teal-700 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-1.5"
              >
                <Send className="w-4 h-4" />
                Send via WhatsApp
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Appointment() {
  const [params] = useSearchParams();
  const docParam = params.get("doctor");
  const deptParam = params.get("dept");

  const initialDoctor = useMemo(() => {
    if (!docParam) return null;
    return (
      DOCTORS.find(
        (d) =>
          d.slug === docParam ||
          String(d.id) === String(docParam) ||
          d.name.toLowerCase().includes(docParam.toLowerCase())
      ) || null
    );
  }, [docParam]);

  const [selectedDept, setSelectedDept] = useState(() => {
    if (initialDoctor) return initialDoctor.category;
    if (deptParam) {
      const match = DOCTOR_CATEGORIES.find(
        (c) =>
          c.toLowerCase() === deptParam.toLowerCase() ||
          c.toLowerCase().includes(deptParam.toLowerCase())
      );
      if (match) return match;
    }
    return "All";
  });

  const [selectedDoctorSlug, setSelectedDoctorSlug] = useState(
    initialDoctor ? initialDoctor.slug : "any"
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const filteredDoctors = useMemo(() => {
    if (selectedDept === "All") return DOCTORS;
    return DOCTORS.filter((d) => d.category === selectedDept);
  }, [selectedDept]);

  useEffect(() => {
    if (
      selectedDoctorSlug !== "any" &&
      !filteredDoctors.some((d) => d.slug === selectedDoctorSlug)
    ) {
      setSelectedDoctorSlug("any");
    }
  }, [filteredDoctors, selectedDoctorSlug]);

  const selectedDoctor = useMemo(
    () => DOCTORS.find((d) => d.slug === selectedDoctorSlug) || null,
    [selectedDoctorSlug]
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date || !time) {
      setErrorMsg("Please enter patient name, phone number, preferred date, and time slot.");
      return;
    }
    setErrorMsg("");
    setModalOpen(true);
  };

  const handleConfirm = () => {
    const formattedDate = new Date(date).toLocaleDateString("en-IN", {
      weekday: "long",
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const doctorLabel = selectedDoctor
      ? selectedDoctor.name
      : "Any Available Specialist";
    const deptLabel = selectedDoctor
      ? selectedDoctor.dept
      : selectedDept === "All"
      ? "General Outpatient Consultation"
      : selectedDept;

    const msg =
      `Hello MHC Hospital, ${getGreeting()}!\n\n` +
      `I would like to request an appointment booking:\n` +
      `Doctor: ${doctorLabel}\n` +
      `Department: ${deptLabel}\n` +
      `Preferred Date: ${formattedDate}\n` +
      `Preferred Time: ${time}\n` +
      `Patient Name: ${name.trim()}\n` +
      `Phone: ${phone.trim()}` +
      (notes.trim() ? `\nReason / Notes: ${notes.trim()}` : "");

    window.open(
      `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setModalOpen(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <section className="bg-brand-navy text-white py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/doctors"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:text-white mb-4"
          >
            <ChevronLeft className="w-4 h-4" />
            Browse All Specialists
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold">
            Book an Appointment
          </h1>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-2xl">
            Select your department and preferred specialist, choose a date and
            outpatient slot, and send your request directly to our reception
            desk.
          </p>
        </div>
      </section>

      {/* Main Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-8 space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Speciality / Department
                </label>
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  {DOCTOR_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "All" ? "All Specialities" : cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Select Doctor
                </label>
                <select
                  value={selectedDoctorSlug}
                  onChange={(e) => setSelectedDoctorSlug(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="any">Any Available Specialist</option>
                  {filteredDoctors.map((d) => (
                    <option key={d.id} value={d.slug}>
                      {d.name} ({d.category})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter patient name"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Preferred Date *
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
                  className="w-full rounded-xl border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Preferred Time Slot *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {timeSlots.map((slot) => {
                  const active = time === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors flex items-center justify-center gap-1.5 ${
                        active
                          ? "bg-brand-teal text-white border-brand-teal shadow-sm"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-300 hover:bg-teal-50/40"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Symptoms or Reason for Visit (optional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Briefly describe your concern or mention if this is a follow-up..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-brand-teal hover:bg-teal-700 text-white font-semibold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              Review & Confirm Booking
            </button>
          </form>

          {/* Summary Sidebar */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                Selected Consultant
              </span>

              {selectedDoctor ? (
                <div className="mt-4 flex items-center gap-4">
                  {selectedDoctor.image ? (
                    <img
                      src={selectedDoctor.image}
                      alt={selectedDoctor.name}
                      className="w-20 h-20 rounded-2xl object-cover object-top border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-navy to-teal-700 text-white font-heading font-extrabold text-xl flex items-center justify-center shrink-0">
                      {selectedDoctor.initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h2 className="font-heading font-bold text-lg text-brand-navy">
                      {selectedDoctor.name}
                    </h2>
                    <p className="text-xs font-semibold text-teal-700 mt-0.5">
                      {selectedDoctor.degree}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {selectedDoctor.dept}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <UserCheck className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="font-heading font-bold text-base text-brand-navy">
                      Any Available Specialist
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {selectedDept === "All"
                        ? "Our outpatient triage desk will assign the right specialist."
                        : `Department: ${selectedDept}`}
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-6 space-y-4">
              <h3 className="font-heading font-bold text-base text-brand-navy">
                Hospital Desk Information
              </h3>

              <div className="space-y-3 text-sm text-slate-600">
                <p className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>{HOSPITAL_INFO.hours}</span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>{HOSPITAL_INFO.address}</span>
                </p>
                <p className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>
                    Instant confirmation sent via WhatsApp reception desk. For
                    urgent emergencies, please call directly.
                  </span>
                </p>
              </div>

              <a
                href={HOSPITAL_INFO.phoneHref}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-brand-navy font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-600" />
                Call Helpline: {HOSPITAL_INFO.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <ConfirmModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        doctor={selectedDoctor}
        department={selectedDept}
        date={date}
        time={time}
        name={name}
        phone={phone}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
