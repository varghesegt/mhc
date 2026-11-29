import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ArrowRight,
  CalendarCheck,
  Users,
  HeartPulse,
  Bone,
  Activity,
  Droplets,
  Wind,
  Baby,
  Ear,
  Sparkles,
  Syringe,
  Smile,
  HeartHandshake,
  Stethoscope,
  Scissors,
  ShieldCheck,
  Brain,
  Microscope,
  Layers,
  Scan,
  Shield,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import PageHeader from "../components/PageHeader";
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from "../data/hospitalData";

const DEPARTMENTS_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Medical & Surgical Specialities — MHC Hospital Trichy",
      description:
        "19 medical, surgical, and diagnostic departments at Dr. Murugan’s Health Care Multi Speciality Hospital, Tiruchirappalli.",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: DEPARTMENTS.map((d, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "MedicalSpecialty",
            name: d.title,
            description: d.desc,
          },
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${HOSPITAL_INFO.siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Specialities", item: `${HOSPITAL_INFO.siteUrl}/departments` },
      ],
    },
  ],
};

const ICON_MAP = {
  HeartPulse,
  Bone,
  Activity,
  Droplets,
  Wind,
  Baby,
  Ear,
  Sparkles,
  Syringe,
  Smile,
  HeartHandshake,
  Stethoscope,
  Scissors,
  ShieldCheck,
  Brain,
  Microscope,
  Layers,
  Scan,
  Shield,
};

function getDoctorCount(filterKey) {
  const key = filterKey.toLowerCase();
  return DOCTORS.filter(
    (d) =>
      d.category.toLowerCase().includes(key) ||
      d.dept.toLowerCase().includes(key)
  ).length;
}

export default function Departments() {
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState("all");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return DEPARTMENTS.filter((d) => {
      if (viewMode === "featured" && !d.image) return false;
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.desc.toLowerCase().includes(q) ||
        d.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [query, viewMode]);

  const featuredDepts = filtered.filter((d) => Boolean(d.image));
  const clinicalDepts = filtered.filter((d) => !d.image);

  return (
    <div className="bg-brand-ivory text-slate-900 min-h-screen">
      <SeoHead
        title="Medical & Surgical Specialities (19 Departments) | MHC Hospital Trichy"
        description="Explore 19 medical, surgical, and diagnostic departments at MHC Hospital Trichy: Nephrology, Orthopaedics & Spine, Cardiology, ENT, Gastroenterology, Paediatrics, Oncology & more."
        keywords="hospital departments Trichy, nephrology Trichy, spine surgery Trichy, cardiology Trichy, ENT hospital Trichy, gastroenterology Trichy, obstetrics gynaecology Trichy"
        path="/departments"
        image="/images/departments/cardiology.png"
        schema={DEPARTMENTS_SCHEMA}
      />

      <PageHeader
        breadcrumbs={[{ label: "Specialities" }]}
        title="Medical & Surgical"
        accentWord="Specialities"
        subtitle="Integrated multidisciplinary care uniting senior consultants, diagnostic laboratories, and modern surgical suites under one roof."
      />

      {/* Search & Filter Toolbar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative z-10">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
            <Search className="w-4 h-4 text-teal-600 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search specialities, procedures, or symptoms..."
              className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 border-0 focus:ring-0 p-0"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("all")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                viewMode === "all"
                  ? "bg-brand-navy text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              All Specialities ({DEPARTMENTS.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode("featured")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                viewMode === "featured"
                  ? "bg-brand-navy text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Centres of Excellence (8)
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <p className="text-slate-600 text-sm">
              No specialities matched “{query}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setViewMode("all");
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-teal-50 text-teal-800 text-xs font-semibold hover:bg-teal-100"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Featured Departments (Verified Photography Only) */}
        {featuredDepts.length > 0 && (
          <section>
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Core Clinical Units
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-brand-navy">
                Featured Centres of Excellence
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredDepts.map((d) => {
                const count = getDoctorCount(d.doctorFilter);
                return (
                  <article
                    key={d.id}
                    className="group bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover hover:border-teal-300 transition-all overflow-hidden flex flex-col"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={d.image}
                        alt={d.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-brand-navy">
                        {d.category}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading font-bold text-lg text-brand-navy">
                          {d.title}
                        </h3>
                      </div>

                      {count > 0 && (
                        <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700">
                          <Users className="w-3.5 h-3.5" />
                          {count} {count === 1 ? "Specialist" : "Specialists"}
                        </span>
                      )}

                      <p className="mt-2 text-xs text-slate-600 leading-relaxed flex-1">
                        {d.desc}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {d.highlights.slice(0, 2).map((h) => (
                          <span
                            key={h}
                            className="px-2.5 py-1 rounded-md bg-slate-100 text-[11px] font-medium text-slate-700"
                          >
                            {h}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                        <Link
                          to={`/doctors?dept=${encodeURIComponent(d.doctorFilter)}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-navy hover:text-teal-700"
                        >
                          View Doctors <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          to={`/appointment?dept=${encodeURIComponent(d.doctorFilter)}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                        >
                          <CalendarCheck className="w-3.5 h-3.5" />
                          Book
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Icon-Led Clinical Directory (Zero Empty Photo Holders) */}
        {clinicalDepts.length > 0 && (
          <section>
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Comprehensive Care
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-brand-navy">
                Specialized Medical, Surgical & Diagnostic Units
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {clinicalDepts.map((d) => {
                const Icon = ICON_MAP[d.iconName] || Stethoscope;
                const count = getDoctorCount(d.doctorFilter);
                return (
                  <article
                    key={d.id}
                    className="bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-card-hover hover:border-teal-300 transition-all p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-4">
                        <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 border border-teal-100 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex items-center gap-2">
                          {count > 0 && (
                            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[11px] font-semibold text-emerald-800">
                              {count} {count === 1 ? "Doctor" : "Doctors"}
                            </span>
                          )}
                          <span className="px-2.5 py-1 rounded-full bg-slate-100 text-[11px] font-semibold text-slate-600">
                            {d.category}
                          </span>
                        </div>
                      </div>

                      <h3 className="font-heading font-bold text-lg text-brand-navy">
                        {d.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {d.desc}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {d.highlights.map((h) => (
                          <span
                            key={h}
                            className="px-2.5 py-1 rounded-md bg-brand-ivory border border-slate-200/80 text-[11px] font-medium text-slate-700"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        to={`/doctors?dept=${encodeURIComponent(d.doctorFilter)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy hover:text-teal-700"
                      >
                        View Specialists <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to={`/appointment?dept=${encodeURIComponent(d.doctorFilter)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800"
                      >
                        <CalendarCheck className="w-3.5 h-3.5" />
                        Book Consult
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
