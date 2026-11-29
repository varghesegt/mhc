import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageCircle,
  Clock,
  CalendarCheck,
  Copy,
  Check,
} from "lucide-react";
import SeoHead from "../components/SeoHead";
import PageHeader from "../components/PageHeader";
import { HOSPITAL_INFO } from "../data/hospitalData";

const CONTACT_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      name: "Contact MHC Hospital Trichy",
      description:
        "24×7 emergency helpline (+91 80980 96555), WhatsApp reception desk, email, and directions to Dr. Murugan’s Health Care Multi Speciality Hospital in Old Palpannai, Trichy.",
      mainEntity: {
        "@type": "Hospital",
        name: HOSPITAL_INFO.fullName,
        telephone: "+918098096555",
        email: HOSPITAL_INFO.email,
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
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${HOSPITAL_INFO.siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Contact Us", item: `${HOSPITAL_INFO.siteUrl}/contact` },
      ],
    },
  ],
};

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [copiedKey, setCopiedKey] = useState("");

  const handleCopy = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 1800);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setErrorMsg("Please fill in your name, phone number, and message.");
      return;
    }
    setErrorMsg("");

    const message = encodeURIComponent(
      `New Inquiry — MHC Hospital Website\n\n` +
        `Subject: ${form.subject}\n` +
        `Name: ${form.name.trim()}\n` +
        `Phone: ${form.phone.trim()}\n` +
        `Message: ${form.message.trim()}`
    );
    window.open(
      `https://wa.me/${HOSPITAL_INFO.whatsappNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="bg-brand-ivory text-slate-900 min-h-screen">
      <SeoHead
        title="Contact & 24×7 Emergency Helpline | MHC Hospital Trichy"
        description="Contact MHC Hospital (Dr. Murugan’s Health Care) in Old Palpannai, Trichy. 24×7 emergency helpline +91 80980 96555, WhatsApp desk, email, and Google Maps directions."
        keywords="MHC Hospital contact number, Dr Murugan Health Care Trichy phone, Old Palpannai hospital address, Trichy emergency hospital helpline"
        path="/contact"
        image="/images/hospital-building.png"
        schema={CONTACT_SCHEMA}
      />

      <PageHeader
        breadcrumbs={[{ label: "Contact Us" }]}
        title="Get in Touch with"
        accentWord="MHC Hospital"
        subtitle="Reach our 24×7 reception desk for consultations, emergency assistance, surgical inquiries, or directions in Tiruchirappalli."
      />

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 shadow-card p-7 sm:p-9">
            <h2 className="text-2xl font-extrabold text-brand-navy">
              Send an Inquiry
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Our care coordinators respond promptly via WhatsApp and phone.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Inquiry Type
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Outpatient Appointment">Outpatient Appointment</option>
                  <option value="Emergency / Admission">Emergency / Admission</option>
                  <option value="Health Checkup / Diagnostics">Health Checkup / Diagnostics</option>
                  <option value="Feedback">Patient Feedback</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="How can our team assist you?"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none"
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
                Send via WhatsApp
              </button>
            </form>
          </div>

          {/* Direct Details & Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 flex items-start justify-between gap-2">
                <a href={HOSPITAL_INFO.phoneHref} className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500">
                      24×7 Helpline
                    </p>
                    <p className="font-heading font-bold text-sm text-brand-navy mt-0.5">
                      {HOSPITAL_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  aria-label="Copy phone number"
                  onClick={() => handleCopy("phone", HOSPITAL_INFO.phoneDisplay)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-teal-700 hover:bg-teal-50 shrink-0"
                >
                  {copiedKey === "phone" ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <a
                href={`https://wa.me/${HOSPITAL_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 hover:border-teal-300 transition-colors flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    WhatsApp Desk
                  </p>
                  <p className="font-heading font-bold text-sm text-brand-navy mt-0.5">
                    Chat with Reception
                  </p>
                </div>
              </a>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 flex items-start justify-between gap-2">
                <a href={`mailto:${HOSPITAL_INFO.email}`} className="flex items-start gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-navy flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500">Email</p>
                    <p className="font-heading font-bold text-xs sm:text-sm text-brand-navy mt-0.5 break-all">
                      {HOSPITAL_INFO.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  aria-label="Copy email address"
                  onClick={() => handleCopy("email", HOSPITAL_INFO.email)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-teal-700 hover:bg-teal-50 shrink-0"
                >
                  {copiedKey === "email" ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-brand-navy flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Hours</p>
                  <p className="font-heading font-bold text-sm text-brand-navy mt-0.5">
                    24×7 Emergency Open
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading font-bold text-sm text-brand-navy">
                      {HOSPITAL_INFO.fullName}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {HOSPITAL_INFO.address}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Copy hospital address"
                  onClick={() => handleCopy("address", HOSPITAL_INFO.address)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-teal-700 hover:bg-teal-50 shrink-0"
                >
                  {copiedKey === "address" ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <iframe
                title="MHC Hospital Location"
                src={HOSPITAL_INFO.mapsEmbed}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[320px] border-0 block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-teal-800 text-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Ready to Schedule Your Consultation?
          </h2>
          <p className="mt-2.5 text-teal-100 text-sm sm:text-base">
            Book directly with any of our 30+ specialist doctors in just a few
            clicks.
          </p>
          <div className="mt-6">
            <Link
              to="/appointment"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-brand-navy font-semibold text-sm shadow-sm hover:bg-slate-100 transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
