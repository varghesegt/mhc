import React from "react";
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
} from "lucide-react";
import { DOCTORS, HOSPITAL_INFO } from "../data/hospitalData";

export default function DoctorProfile() {
  const { id } = useParams();

  const doc = DOCTORS.find(
    (d) => d.slug === id || String(d.id) === String(id)
  );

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

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <div>
          <Link
            to="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-brand-navy transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Specialist Directory
          </Link>
        </div>

        {/* Main Profile Card */}
        <article className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
          <div className={doc.image ? "grid md:grid-cols-12" : ""}>
            {doc.image ? (
              <div className="md:col-span-5 bg-slate-100">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full min-h-[320px] max-h-[460px] object-cover object-top"
                />
              </div>
            ) : (
              <div className="bg-gradient-to-r from-brand-navy to-teal-800 px-8 py-8 text-white flex items-center gap-5">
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
                  <p className="text-sm text-teal-100 mt-1">{doc.dept}</p>
                </div>
              </div>
            )}

            <div className={`${doc.image ? "md:col-span-7" : ""} p-7 sm:p-9 flex flex-col justify-between space-y-6`}>
              <div>
                {doc.image && (
                  <>
                    <span className="inline-block px-3 py-1 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold">
                      {doc.category}
                    </span>
                    <h1 className="mt-3 text-3xl font-extrabold text-brand-navy">
                      {doc.name}
                    </h1>
                  </>
                )}

                <div className={`${doc.image ? "mt-4" : ""} space-y-2.5 text-sm`}>
                  <p className="flex items-center gap-2.5 font-semibold text-teal-700">
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    <span>{doc.degree}</span>
                  </p>
                  <p className="flex items-center gap-2.5 text-slate-700 font-medium">
                    <Stethoscope className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{doc.dept}</span>
                  </p>
                  <p className="flex items-center gap-2.5 text-slate-600">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Mon – Sat • 09:00 AM – 06:00 PM (Outpatient)</span>
                  </p>
                  <p className="flex items-center gap-2.5 text-slate-600">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{HOSPITAL_INFO.shortAddress}</span>
                  </p>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Clinical Focus
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {doc.bio}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/appointment?doctor=${doc.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-teal hover:bg-teal-700 text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book Appointment
                </Link>
                <a
                  href={`tel:${doc.phone}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-teal-600" />
                  Call {HOSPITAL_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </article>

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
