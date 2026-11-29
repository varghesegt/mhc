import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HeartHandshake,
  Compass,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Award,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import PageHeader from "../components/PageHeader";
import {
  HOSPITAL_INFO,
  HOSPITAL_STATS,
  FOUNDERS,
  PATIENT_JOURNEY,
} from "../data/hospitalData";

function Counter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const steps = 40;
    const increment = end / steps;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 26);
    return () => clearInterval(timer);
  }, [end]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const ABOUT_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: "About MHC — Dr. Murugan’s Health Care Multi Speciality Hospital",
      description:
        "Learn about MHC Hospital in Old Palpannai, Trichy — our founders, mission, clinical standards, and 19 multi-speciality departments.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${HOSPITAL_INFO.siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "About Us", item: `${HOSPITAL_INFO.siteUrl}/about` },
      ],
    },
  ],
};

export default function About() {
  return (
    <div className="bg-brand-ivory text-slate-900">
      <SeoHead
        title="About MHC Hospital Trichy | Leadership, Mission & Legacy — Dr. Murugan’s Health Care"
        description="Discover Dr. Murugan’s Health Care Multi Speciality Hospital in Trichy. Meet our founders, explore our clinical mission, 24×7 ICU, and 19 integrated medical specialities."
        keywords="about MHC Hospital, Dr Murugan Health Care founders, Trichy multi speciality hospital history, Dr T Murugan, Dr M Sundaravelu, Dr R Lavanya"
        path="/about"
        image="/images/hospital-building.png"
        schema={ABOUT_SCHEMA}
      />

      <PageHeader
        breadcrumbs={[{ label: "About Us" }]}
        title="Healing with Clinical Precision &"
        accentWord="Genuine Empathy"
        subtitle={`${HOSPITAL_INFO.fullName} delivers dependable, multi-speciality medical and surgical care across Tiruchirappalli and central Tamil Nadu.`}
      />

      {/* Brand Story & Hospital Building */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-card bg-white">
              <img
                src="/images/hospital-building.png"
                alt="Dr. Murugan’s Health Care Multi Speciality Hospital Building in Trichy"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-elevated px-4 py-3 flex items-center gap-3">
              <img
                src="/logo1.png"
                alt="MHC Crest"
                className="h-10 w-auto object-contain"
              />
              <div>
                <p className="font-heading font-bold text-xs text-brand-navy">
                  {HOSPITAL_INFO.shortAddress}
                </p>
                <p className="text-[11px] text-teal-700 font-medium">
                  24×7 Emergency & Inpatient Care
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 space-y-5 pt-4 lg:pt-0"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy leading-tight">
              A Legacy of Care. A Future of Clinical Excellence.
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Founded on the principle that specialized medical care should be
              both modern and approachable, MHC Hospital serves as a
              comprehensive centre for preventive medicine, complex surgeries,
              and critical care recovery.
            </p>
            <p className="text-slate-600 text-base leading-relaxed">
              Every department collaborates seamlessly — from rapid diagnostics
              and perioperative anaesthesia to post-operative rehabilitation —
              so patients and families experience clarity and reassurance at
              every step.
            </p>

            <div className="pt-2 grid sm:grid-cols-2 gap-3">
              {[
                "19 Integrated Specialities",
                "Round-the-Clock ICU & Trauma",
                "Patient-First Nursing Team",
                "Transparent, Ethical Guidance",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2 text-sm text-slate-700 bg-white rounded-xl border border-slate-200/80 px-3.5 py-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span className="font-medium">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white border-y border-slate-200/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-brand-ivory border border-slate-200 p-8 sm:p-10 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-brand-teal" />
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 border border-teal-100 flex items-center justify-center mb-6">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-brand-navy mb-3">
              Our Mission
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              To deliver equitable, evidence-based, and compassionate healthcare
              through experienced clinicians, modern hospital infrastructure,
              and a human-first culture that treats every patient with dignity.
            </p>
          </div>

          <div className="rounded-2xl bg-brand-ivory border border-slate-200 p-8 sm:p-10 relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-brand-navy" />
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-brand-navy border border-blue-100 flex items-center justify-center mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-brand-navy mb-3">
              Our Vision
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              To stand as a regional benchmark in multi-speciality medicine —
              where clinical safety, continuous innovation, and ethical
              integrity redefine patient trust and recovery outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="bg-brand-navy bg-clinical-dots-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
              Milestones
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">
              Our Clinical Impact
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOSPITAL_STATS.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl bg-white/5 border border-white/10 p-7 text-center"
              >
                <div className="font-heading text-4xl sm:text-5xl font-extrabold text-white">
                  <Counter end={stat.number} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-base font-semibold text-slate-100">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-slate-400">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
            Governance & Stewardship
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
            Leadership Team
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            The clinical directors and founders shaping MHC’s standards of care.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {FOUNDERS.map((lead) => (
            <div
              key={lead.id}
              className="rounded-2xl bg-white border border-slate-200 shadow-card p-7 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-navy via-brand-teal to-emerald-500" />
              <div>
                <div className="flex items-center justify-between mb-6 pt-1">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-navy to-teal-700 text-white font-heading font-extrabold text-xl flex items-center justify-center shadow-sm">
                    {lead.initials}
                  </div>
                  <Award className="w-5 h-5 text-teal-600" />
                </div>

                <h3 className="text-xl font-bold text-brand-navy">{lead.name}</h3>
                <p className="text-sm font-semibold text-teal-700 mt-0.5">
                  {lead.role}
                </p>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {lead.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-500">
                  {lead.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Care Process */}
      <section className="bg-white border-t border-slate-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {PATIENT_JOURNEY.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl bg-brand-ivory border border-slate-200 p-6"
              >
                <span className="font-heading text-2xl font-extrabold text-teal-700">
                  {step.step}
                </span>
                <h3 className="mt-2 font-heading font-bold text-base text-brand-navy">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-teal-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold">
            Care That Combines Expertise with Heart
          </h2>
          <p className="mt-3 text-teal-100 text-sm sm:text-base max-w-2xl mx-auto">
            Schedule an outpatient consultation or connect with our specialists
            across 19 clinical departments.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link
              to="/appointment"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-brand-navy font-semibold text-sm shadow-sm hover:bg-slate-100 transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              Book an Appointment
            </Link>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-600 text-white border border-teal-500/50 font-semibold text-sm transition-colors"
            >
              Explore Specialists
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
