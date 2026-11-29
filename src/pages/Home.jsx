import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import {
  CalendarCheck,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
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
} from "lucide-react";
import {
  HOSPITAL_INFO,
  HERO_SLIDES,
  HOSPITAL_STATS,
  FOUNDERS,
  DEPARTMENTS,
  TESTIMONIALS,
} from "../data/hospitalData";

const featuredSpecialities = DEPARTMENTS.filter((d) => d.image).slice(0, 4);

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

export default function Home() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);

  const activeSlide = HERO_SLIDES[current];

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* =================== HERO BANNER =================== */}
      <section className="relative min-h-[540px] lg:min-h-[620px] flex items-center overflow-hidden bg-brand-navy">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={activeSlide.img}
              alt={activeSlide.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-brand-navy/35" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-200 text-xs font-semibold tracking-wide uppercase mb-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {activeSlide.eyebrow}
                </span>

                <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white leading-[1.12] tracking-tight">
                  {activeSlide.title}
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
                  {activeSlide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-teal hover:bg-teal-600 text-white text-sm font-semibold shadow-lg transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                Book Appointment
              </Link>
              <Link
                to={activeSlide.ctaTo}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm text-sm font-semibold transition-colors"
              >
                {activeSlide.ctaLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Hero Slider Controls */}
          <div className="mt-12 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setCurrent(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === current
                      ? "w-8 bg-emerald-400"
                      : "w-2.5 bg-white/35 hover:bg-white/60"
                  }`}
                />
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

      {/* =================== QUICK ACCESS BAR =================== */}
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
              <div className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-card hover:shadow-card-hover transition-all flex items-center gap-4 h-full">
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

      {/* =================== WELCOME / ABOUT HOSPITAL =================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl bg-white border border-slate-200 p-8 shadow-card flex flex-col items-center text-center">
              <img
                src="/logo1.png"
                alt="Dr. Murugan’s Health Care Crest"
                className="w-56 sm:w-64 h-auto object-contain"
              />
              <div className="mt-6 pt-6 border-t border-slate-100 w-full flex items-center justify-center gap-6 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  Trichy’s Trusted Care
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                  Affordable Excellence
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
              Welcome to MHC Hospital
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy leading-tight">
              Precision Medicine Guided by Human Compassion
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              At{" "}
              <strong className="text-slate-900 font-semibold">
                {HOSPITAL_INFO.fullName}
              </strong>
              , we unite experienced specialists, modern diagnostic technology, and
              patient-first nursing care so families receive dependable treatment
              close to home.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              {[
                "Dedicated Renal & Transplant Care",
                "Laparoscopic & Spine Surgical Suites",
                "24×7 Emergency & Intensive Care",
                "Transparent, Ethical Medical Guidance",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>{item}</span>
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
                View All Specialists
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
                Centres of Excellence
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
              <Link
                key={dept.id}
                to={`/doctors?dept=${encodeURIComponent(dept.doctorFilter)}`}
                className="group rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden hover:shadow-card-hover transition-all flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                  <img
                    src={dept.image}
                    alt={dept.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
                    {dept.category}
                  </span>
                  <h3 className="mt-1 font-heading font-bold text-lg text-brand-navy group-hover:text-teal-700 transition-colors">
                    {dept.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed flex-1">
                    {dept.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-navy group-hover:text-teal-700">
                    Find specialists <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =================== WHY CHOOSE MHC =================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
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
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-card"
              >
                <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-5">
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
      </section>

      {/* =================== CLINICAL LEADERSHIP =================== */}
      <section className="bg-white border-y border-slate-200/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                className="rounded-2xl bg-slate-50 border border-slate-200 p-7 flex flex-col justify-between hover:border-teal-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-navy to-teal-700 text-white font-heading font-extrabold text-lg flex items-center justify-center shadow-sm">
                      {leader.initials}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-teal-800">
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
        </div>
      </section>

      {/* =================== IMPACT IN NUMBERS =================== */}
      <section className="bg-brand-navy text-white py-20">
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
                className="rounded-2xl bg-white/5 border border-white/10 p-7 text-center"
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
            What Our Patients Say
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

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="font-heading font-bold text-sm text-brand-navy">
                    {rev.name}
                  </span>
                  <span className="text-xs font-medium text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
                    {rev.treatment}
                  </span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* =================== CONTACT STRIP =================== */}
      <section className="bg-white border-t border-slate-200 py-16">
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
                  className="rounded-2xl p-5 bg-slate-50 border border-slate-200 hover:border-teal-300 hover:bg-teal-50/40 transition-colors flex items-start gap-4"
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
