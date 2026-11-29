import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ChevronLeft,
  CalendarCheck,
  Phone,
  GraduationCap,
  Stethoscope,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Send,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import { DOCTORS, HOSPITAL_INFO } from "../data/hospitalData";

const SLOTS = ["09:00 AM", "10:30 AM", "12:00 PM", "03:00 PM", "04:30 PM", "06:00 PM"];
const todayISO = () => new Date().toISOString().slice(0, 10);

export default function DoctorProfile() {
  const { id } = useParams();

  const doc = DOCTORS.find(
    (d) => d.slug === id || String(d.id) === String(id)
  );

  const [date, setDate] = useState(todayISO());
  const [time, setTime] = useState("10:30 AM");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  if (!doc) {
    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-card p-10">
          <h1 className="text-2xl font-extrabold text-brand-navy">
            Specialist Profile Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            The requested doctor profile could not be located. Browse our full
            medical directory below.
          </p>
          <Link
            to="/doctors"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-teal text-white text-sm font-semibold"
          >
            <ChevronLeft className="w-4 h-4" />
            Browse All Doctors
          </Link>
        </div>
      </section>
    );
  }

  const relatedDoctors = DOCTORS.filter(
    (d) => d.id !== doc.id && d.category === doc.category
  ).slice(0, 3);

  const handleQuickBook = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date || !time) return;

    const msg =
      `Hello MHC Hospital, I would like to book an appointment:\n` +
      `Doctor: ${doc.name} (${doc.degree})\n` +
      `Department: ${doc.dept}\n` +
      `Date: ${date}\n` +
      `Time: ${time}\n` +
      `Patient Name: ${name.trim()}\n` +
      `Phone: ${phone.trim()}`;

    window.open(
      `https://wa.me/${doc.whatsapp}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const doctorSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Physician",
        name: doc.name,
        medicalSpecialty: doc.dept,
        description: `${doc.degree} — ${doc.bio}`,
        telephone: "+918098096555",
        image: doc.image ? `${HOSPITAL_INFO.siteUrl}${doc.image}` : `${HOSPITAL_INFO.siteUrl}/logo1.png`,
        worksFor: {
          "@type": "Hospital",
          name: HOSPITAL_INFO.fullName,
          address: {
            "@type": "PostalAddress",
            streetAddress: HOSPITAL_INFO.streetAddress,
            addressLocality: HOSPITAL_INFO.locality,
            addressRegion: HOSPITAL_INFO.region,
            postalCode: HOSPITAL_INFO.postalCode,
            addressCountry: "IN",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${HOSPITAL_INFO.siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Doctors", item: `${HOSPITAL_INFO.siteUrl}/doctors` },
          { "@type": "ListItem", position: 3, name: doc.name, item: `${HOSPITAL_INFO.siteUrl}/doctors/${doc.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="bg-brand-ivory min-h-screen py-12">
      <SeoHead
        title={`${doc.name} (${doc.degree}) — ${doc.dept} in Trichy | MHC Hospital`}
        description={`Book an outpatient consultation with ${doc.name} (${doc.degree}), ${doc.dept} specialist at MHC Hospital, Old Palpannai, Trichy. ${doc.bio}`}
        keywords={`${doc.name}, ${doc.dept}, ${doc.category} Trichy, ${doc.degree}, MHC Hospital Trichy`}
        path={`/doctors/${doc.slug}`}
        image={doc.image || "/logo1.png"}
        type="profile"
        schema={doctorSchema}
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand-navy transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Specialist Directory
          </Link>
          <Link
            to={`/doctors?dept=${encodeURIComponent(doc.category)}`}
            className="text-xs font-semibold text-teal-700 hover:text-teal-800"
          >
            All {doc.category} Specialists →
          </Link>
        </div>

        {/* Profile Overview + Quick Book Split */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Clinician Card */}
          <article className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
            {doc.image ? (
              <div className="grid sm:grid-cols-12 border-b border-slate-100">
                <div className="sm:col-span-5 bg-slate-100">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="w-full h-full min-h-[280px] max-h-[360px] object-cover object-top"
                  />
                </div>
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
                  <span className="inline-block w-fit px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold">
                    {doc.category}
                  </span>
                  <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-brand-navy">
                    {doc.name}
                  </h1>
                  <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-teal-700">
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    <span>{doc.degree}</span>
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-slate-600">
                    <Stethoscope className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{doc.dept}</span>
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-brand-navy to-teal-800 px-7 py-8 text-white flex items-center gap-5">
                <div className="w-20 h-20 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-sm flex items-center justify-center font-heading font-extrabold text-2xl shrink-0">
                  {doc.initials}
                </div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-emerald-200 text-xs font-semibold">
                    {doc.category}
                  </span>
                  <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold">
                    {doc.name}
                  </h1>
                  <p className="text-sm text-teal-100 mt-1">{doc.degree}</p>
                  <p className="text-xs text-slate-300 mt-0.5">{doc.dept}</p>
                </div>
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Clinical Overview
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {doc.bio}
                </p>
              </div>

              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Areas of Clinical Focus
                </h2>
                <div className="grid sm:grid-cols-3 gap-2.5">
                  {doc.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-start gap-2 rounded-xl bg-brand-ivory border border-slate-200/80 p-3 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 grid sm:grid-cols-2 gap-3 text-xs text-slate-600">
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Mon – Sat • 09:00 AM – 06:30 PM</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{HOSPITAL_INFO.shortAddress}</span>
                </p>
              </div>
            </div>
          </article>

          {/* Right In-Page Booking Card */}
          <aside className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-card p-6 sm:p-7 space-y-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                Direct Consultation
              </span>
              <h2 className="text-xl font-extrabold text-brand-navy mt-0.5">
                Book with {doc.name}
              </h2>
            </div>

            <form onSubmit={handleQuickBook} className="space-y-4">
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
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Preferred Time Slot
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2 px-2 rounded-xl text-[11px] font-semibold border transition-colors ${
                        time === slot
                          ? "bg-brand-teal text-white border-brand-teal"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:border-teal-300"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Patient Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-brand-teal hover:bg-teal-700 text-white text-sm font-semibold shadow-sm transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Request Slot via WhatsApp
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <a
                href={`tel:${doc.phone}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy hover:text-teal-700"
              >
                <Phone className="w-3.5 h-3.5 text-teal-600" />
                Call {HOSPITAL_INFO.phoneDisplay}
              </a>
              <Link
                to={`/appointment?doctor=${doc.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                Full Booking Form
              </Link>
            </div>
          </aside>
        </div>

        {/* Related Specialists */}
        {relatedDoctors.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-brand-navy mb-5">
              Other Specialists in {doc.category}
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {relatedDoctors.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/doctors/${rel.slug}`}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-card hover:border-teal-300 transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {rel.image ? (
                      <img
                        src={rel.image}
                        alt={rel.name}
                        className="w-12 h-12 rounded-xl object-cover object-top shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-brand-navy text-white font-heading font-bold text-sm flex items-center justify-center shrink-0">
                        {rel.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-heading font-bold text-sm text-brand-navy truncate">
                        {rel.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">{rel.degree}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
