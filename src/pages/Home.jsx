import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import {
  CalendarCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Phone,
  MapPin,
  Mail,
  MessageCircle,
  Stethoscope,
  ShieldCheck,
  Building2,
  Clock,
  Star,
  Quote,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import {
  HOSPITAL_INFO,
  HERO_SLIDES,
  HOSPITAL_STATS,
  FOUNDERS,
  DEPARTMENTS,
  TESTIMONIALS,
  PATIENT_JOURNEY,
  DOCTOR_CATEGORIES,
  HOME_FAQS,
} from "../data/hospitalData";

const featuredSpecialities = DEPARTMENTS.filter((d) => Boolean(d.image));

const pillars = [
  {
    icon: Stethoscope,
    title: "30+ Specialist Consultants",
    desc: "Senior physicians and surgeons across medical, surgical, dental, and diagnostic disciplines.",
  },
  {
    icon: Clock,
    title: "24×7 Emergency & ICU",
    desc: "Dedicated trauma stabilization, critical care beds, and on-call specialists around the clock.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence-Based Safety",
    desc: "Transparent treatment protocols, infection control standards, and ethical clinical guidance.",
  },
  {
    icon: Building2,
    title: "Integrated Diagnostics",
    desc: "In-house pathology, digital radiology, endoscopy, and modern operating suites under one roof.",
  },
];

const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Hospital",
      name: HOSPITAL_INFO.fullName,
      alternateName: "MHC Hospital Trichy",
      telephone: "+918098096555",
      email: HOSPITAL_INFO.email,
      priceRange: "₹₹",
      openingHours: "Mo-Su 00:00-23:59",
      address: {
        "@type": "PostalAddress",
        streetAddress: HOSPITAL_INFO.streetAddress,
        addressLocality: HOSPITAL_INFO.locality,
        addressRegion: HOSPITAL_INFO.region,
        postalCode: HOSPITAL_INFO.postalCode,
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: HOSPITAL_INFO.geo.lat,
        longitude: HOSPITAL_INFO.geo.lng,
      },
      medicalSpecialty: DEPARTMENTS.map((d) => d.title),
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: String(TESTIMONIALS.length),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: HOME_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [quickDept, setQuickDept] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);

  const activeSlide = HERO_SLIDES[current];

  const handleConciergeStart = (e) => {
    e.preventDefault();
    if (quickDept === "All") {
      navigate("/appointment");
    } else {
      navigate(`/appointment?dept=${encodeURIComponent(quickDept)}`);
    }
  };

  return (
    <div className="bg-brand-ivory text-slate-900">
      <SeoHead
        title="Best Multi Speciality Hospital in Trichy | MHC — Dr. Murugan’s Health Care"
        description="Dr. Murugan’s Health Care (MHC) Multi Speciality Hospital in Old Palpannai, Trichy. 24×7 emergency & ICU, nephrology, spine & orthopaedics, ENT, gastroenterology, and 30+ specialist doctors."
        keywords="best hospital in Trichy, multi speciality hospital Trichy, Dr Murugan Health Care, MHC Hospital Trichy, Old Palpannai hospital, nephrology Trichy, spine surgeon Trichy, ENT Trichy, 24x7 emergency Trichy"
        path="/"
        image="/logo1.png"
        schema={HOME_SCHEMA}
      />

      {/* =================== HERO SECTION =================== */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex items-center overflow-hidden bg-brand-navy">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={activeSlide.img}
              alt={`${activeSlide.title} — MHC Hospital Tiruchirappalli`}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/82 to-brand-navy/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Editorial Content (Stable SEO H1 + Slide Context) */}
            <div className="lg:col-span-7">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white leading-[1.1] tracking-tight">
                Dr. Murugan’s Health Care —{" "}
                <span className="font-serif italic font-normal text-emerald-300">
                  Multi Speciality Hospital
                </span>{" "}
                in Trichy
              </h1>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.4 }}
                  className="mt-5"
                >
                  <p className="text-sm sm:text-base font-semibold text-teal-300">
                    {activeSlide.title}
                  </p>
                  <p className="mt-2 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                    {activeSlide.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/appointment"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-teal hover:bg-teal-600 text-white text-sm font-semibold shadow-lg transition-all"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Book Appointment
                </Link>
                <Link
                  to={activeSlide.ctaTo}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md text-sm font-semibold transition-all"
                >
                  {activeSlide.ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Micro Trust Strip */}
              <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  19 Clinical Specialities
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  30+ Specialist Doctors
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  24×7 Emergency & ICU
                </span>
              </div>
            </div>

            {/* Right Quick Care Concierge Card */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="rounded-3xl bg-white/95 backdrop-blur-xl border border-white/60 shadow-elevated p-7 text-slate-900">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                      Instant Triage & Booking
                    </span>
                    <h2 className="font-heading text-xl font-extrabold text-brand-navy mt-0.5">
                      Schedule Your Visit
                    </h2>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>

                <form onSubmit={handleConciergeStart} className="space-y-4">
                  <div>
                    <label
                      htmlFor="hero-dept-select"
                      className="block text-xs font-semibold text-slate-600 mb-1.5"
                    >
                      Select Department or Speciality
                    </label>
                    <select
                      id="hero-dept-select"
                      value={quickDept}
                      onChange={(e) => setQuickDept(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-brand-navy focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      {DOCTOR_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat === "All" ? "Any / Help Me Choose" : cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl bg-brand-navy hover:bg-slate-800 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <CalendarCheck className="w-4 h-4 text-emerald-400" />
                    Continue to Time Slots
                  </button>
                </form>

                <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      24×7 Emergency Helpline
                    </p>
                    <a
                      href={HOSPITAL_INFO.phoneHref}
                      className="text-sm font-bold text-brand-navy hover:text-teal-700 transition-colors"
                    >
                      {HOSPITAL_INFO.phoneDisplay}
                    </a>
                  </div>
                  <Link
                    to="/doctors"
                    className="text-xs font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1"
                  >
                    Browse 30+ Doctors <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Slider Progress Controls */}
          <div className="mt-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setCurrent(idx)}
                  className={`relative h-2 rounded-full overflow-hidden transition-all ${
                    idx === current ? "w-10 bg-white/30" : "w-2.5 bg-white/30 hover:bg-white/55"
                  }`}
                >
                  {idx === current && (
                    <motion.span
                      key={activeSlide.id}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 6, ease: "linear" }}
                      style={{ originX: 0 }}
                      className="absolute inset-0 bg-emerald-400 rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={prevSlide}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={nextSlide}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================== QUICK ACCESS PATHWAYS =================== */}
      <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "Book Consultation",
              sub: "Instant WhatsApp scheduling",
              to: "/appointment",
              accent: "bg-teal-50 text-teal-700",
              icon: CalendarCheck,
            },
            {
              title: "Find a Specialist",
              sub: "30+ doctors across departments",
              to: "/doctors",
              accent: "bg-blue-50 text-blue-700",
              icon: Stethoscope,
            },
            {
              title: "19 Specialities",
              sub: "Renal, Ortho, ENT, Gastro & more",
              to: "/departments",
              accent: "bg-emerald-50 text-emerald-700",
              icon: Building2,
            },
            {
              title: "24×7 Emergency",
              sub: HOSPITAL_INFO.phoneDisplay,
              href: HOSPITAL_INFO.phoneHref,
              accent: "bg-rose-50 text-rose-700",
              icon: Phone,
            },
          ].map((card, i) => {
            const Icon = card.icon;
            const inner = (
              <div className="group bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all flex items-center justify-between gap-3 h-full">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading font-bold text-sm text-brand-navy truncate">
                      {card.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">{card.sub}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-teal-600 transition-colors shrink-0" />
              </div>
            );

            return card.href ? (
              <a key={i} href={card.href} className="block">
                {inner}
              </a>
            ) : (
              <Link key={i} to={card.to} className="block">
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* =================== WELCOME / ARCHITECTURAL OVERVIEW =================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-card bg-white">
                <img
                  src="/images/hospital-building.png"
                  alt="MHC Hospital Campus in Old Palpannai, Tiruchirappalli"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>

              {/* Floating Credential Badge */}
              <div className="sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 mt-4 sm:mt-0 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-elevated p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/logo1.png"
                    alt="MHC Hospital Crest"
                    className="h-12 w-auto object-contain shrink-0"
                  />
                  <div>
                    <p className="font-heading font-bold text-sm text-brand-navy">
                      {HOSPITAL_INFO.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      Old Palpannai, Tiruchirappalli
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold shrink-0">
                  24×7 Multi-Speciality
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 space-y-6 lg:pt-0 pt-4"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Trusted Healthcare in Tiruchirappalli
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-brand-navy leading-[1.15]">
              Evidence-Based Medicine Guided by{" "}
              <span className="font-serif italic font-normal text-teal-700">
                Human Compassion
              </span>
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              At{" "}
              <strong className="text-slate-900 font-semibold">
                {HOSPITAL_INFO.fullName}
              </strong>
              , we unite 30+ specialist doctors, modern surgical theatres, and
              patient-first nursing care so families across Trichy receive
              dependable treatment close to home.
            </p>

            <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
              {[
                "Dedicated Renal & Transplant Care",
                "Laparoscopic & Spine Surgical Suites",
                "24×7 Emergency & Intensive Care",
                "Transparent, Ethical Medical Guidance",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-slate-700 bg-white rounded-xl border border-slate-200/80 px-3.5 py-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-navy hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
              >
                About Our Hospital
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/doctors"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-sm font-semibold transition-colors"
              >
                View All 30+ Specialists
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =================== FEATURED CENTRES OF EXCELLENCE =================== */}
      <section className="bg-white border-y border-slate-200/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Clinical Specialities
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
                Centres of{" "}
                <span className="font-serif italic font-normal text-teal-700">
                  Excellence
                </span>
              </h2>
            </div>
            <Link
              to="/departments"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800"
            >
              Explore all 19 departments
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSpecialities.map((dept) => (
              <div
                key={dept.id}
                className="group rounded-2xl bg-brand-ivory border border-slate-200 overflow-hidden hover:shadow-card-hover hover:border-teal-300 transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  <img
                    src={dept.image}
                    alt={`${dept.title} department at MHC Hospital Trichy`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-brand-navy">
                    {dept.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-heading font-bold text-lg text-brand-navy group-hover:text-teal-700 transition-colors">
                    {dept.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed flex-1">
                    {dept.desc}
                  </p>
                  <div className="mt-4 pt-3.5 border-t border-slate-200/70 flex items-center justify-between">
                    <Link
                      to={`/doctors?dept=${encodeURIComponent(dept.doctorFilter)}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-navy hover:text-teal-700"
                    >
                      Doctors <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to={`/appointment?dept=${encodeURIComponent(dept.doctorFilter)}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800"
                    >
                      <CalendarCheck className="w-3.5 h-3.5" />
                      Book
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================== PATIENT CARE JOURNEY =================== */}
      <section className="bg-clinical-dots py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Seamless Experience
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
              How Care Works at MHC
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              From your first consultation request to diagnosis and recovery,
              every step is coordinated under one roof.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PATIENT_JOURNEY.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl border border-slate-200 shadow-card p-7 relative overflow-hidden"
              >
                <span className="font-heading text-4xl font-extrabold text-teal-600/20 block mb-3">
                  {step.step}
                </span>
                <h3 className="font-heading font-bold text-lg text-brand-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================== WHY CHOOSE MHC =================== */}
      <section className="bg-white border-y border-slate-200/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Why Families Trust Us
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
              Built Around Patient Safety & Dignity
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-brand-ivory rounded-2xl p-6 border border-slate-200 hover:border-teal-300 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 border border-teal-100 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================== CLINICAL LEADERSHIP =================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
            Clinical Leadership
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
            Meet Our Founders
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Guided by senior clinicians committed to accessible, ethical, and
            modern multi-speciality healthcare.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {FOUNDERS.map((leader) => (
            <div
              key={leader.id}
              className="rounded-2xl bg-white border border-slate-200 shadow-card p-7 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-navy via-brand-teal to-emerald-500" />
              <div>
                <div className="flex items-center justify-between gap-4 mb-6 pt-1">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-navy to-teal-700 text-white font-heading font-extrabold text-lg flex items-center justify-center shadow-sm">
                    {leader.initials}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-100 text-[11px] font-semibold text-teal-800">
                    {leader.tag}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-brand-navy">
                  {leader.name}
                </h3>
                <p className="text-sm font-semibold text-teal-700 mt-0.5">
                  {leader.role}
                </p>
                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {leader.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =================== IMPACT IN NUMBERS =================== */}
      <section className="bg-brand-navy bg-clinical-dots-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
              Our Clinical Footprint
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
              Impact in Numbers
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOSPITAL_STATS.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-7 text-center"
              >
                <div className="font-heading text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {stat.number.toLocaleString()}
                  <span className="text-emerald-400">{stat.suffix}</span>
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

      {/* =================== PATIENT TESTIMONIALS =================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
            Patient Stories
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
            Trusted by Families Across Trichy
          </h2>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
          className="pb-12"
        >
          {TESTIMONIALS.map((rev, i) => (
            <SwiperSlide key={i} className="h-auto">
              <div className="h-full bg-white rounded-2xl p-7 border border-slate-200 shadow-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-slate-200" />
                  </div>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    “{rev.msg}”
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-brand-navy text-white font-heading font-bold text-xs flex items-center justify-center">
                      {rev.initials}
                    </div>
                    <span className="font-heading font-bold text-sm text-brand-navy">
                      {rev.name}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
                    {rev.treatment}
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* =================== FREQUENTLY ASKED QUESTIONS (SEO RICH SNIPPETS) =================== */}
      <section className="bg-white border-t border-slate-200/80 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Patient Information
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-navy">
              Frequently Asked Questions
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Quick answers about consultations, 24×7 emergency care, and visiting
              MHC Hospital in Tiruchirappalli.
            </p>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-brand-ivory overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-heading font-bold text-sm sm:text-base text-brand-navy hover:bg-slate-100/60 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-teal-700 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================== CONTACT STRIP =================== */}
      <section className="bg-brand-ivory border-t border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: MapPin,
                title: "Visit Hospital",
                desc: HOSPITAL_INFO.shortAddress,
                href: HOSPITAL_INFO.mapsLink,
              },
              {
                icon: Phone,
                title: "24×7 Helpline",
                desc: HOSPITAL_INFO.phoneDisplay,
                href: HOSPITAL_INFO.phoneHref,
              },
              {
                icon: MessageCircle,
                title: "WhatsApp Desk",
                desc: "Instant booking support",
                href: `https://wa.me/${HOSPITAL_INFO.whatsappNumber}`,
              },
              {
                icon: Mail,
                title: "Email Us",
                desc: HOSPITAL_INFO.email,
                href: `mailto:${HOSPITAL_INFO.email}`,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="rounded-2xl p-5 bg-white border border-slate-200 hover:border-teal-300 hover:bg-teal-50/40 transition-colors flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-navy text-white flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading font-bold text-sm text-brand-navy">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 break-all">
                      {item.desc}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
