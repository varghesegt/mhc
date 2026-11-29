import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  HOSPITAL_INFO,
  DEPARTMENTS,
  DOCTORS,
  HOME_FAQS,
} from "../src/data/hospitalData.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const publicDir = path.join(rootDir, "public");

const siteUrl = (process.env.SITE_URL || HOSPITAL_INFO.siteUrl).replace(/\/+$/, "");
const today = new Date().toISOString().slice(0, 10);

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const staticRoutes = [
  {
    route: "/",
    priority: "1.0",
    changefreq: "weekly",
    title: "Best Multi Speciality Hospital in Trichy | MHC — Dr. Murugan’s Health Care",
    description:
      "Dr. Murugan’s Health Care (MHC) Multi Speciality Hospital in Old Palpannai, Trichy. 24×7 emergency & ICU, nephrology, spine & orthopaedics, ENT, gastroenterology, and 30+ specialist doctors.",
    keywords:
      "best hospital in Trichy, multi speciality hospital Trichy, Dr Murugan Health Care, MHC Hospital Trichy, Old Palpannai hospital, nephrology Trichy, spine surgeon Trichy, ENT Trichy, 24x7 emergency Trichy",
    image: "/logo1.png",
    noscriptHtml: `<h1>${escapeHtml(HOSPITAL_INFO.fullName)}</h1><p>${escapeHtml(HOSPITAL_INFO.address)} • 24×7 Emergency: ${escapeHtml(HOSPITAL_INFO.phoneDisplay)}</p>`,
    schema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Hospital",
          name: HOSPITAL_INFO.fullName,
          url: `${siteUrl}/`,
          telephone: "+918098096555",
          email: HOSPITAL_INFO.email,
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
        },
        {
          "@type": "FAQPage",
          mainEntity: HOME_FAQS.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        },
      ],
    },
  },
  {
    route: "/about",
    priority: "0.85",
    changefreq: "monthly",
    title: "About MHC Hospital Trichy | Leadership, Mission & Legacy — Dr. Murugan’s Health Care",
    description:
      "Discover Dr. Murugan’s Health Care Multi Speciality Hospital in Trichy. Meet our founders, explore our clinical mission, 24×7 ICU, and 19 integrated medical specialities.",
    keywords:
      "about MHC Hospital, Dr Murugan Health Care founders, Trichy multi speciality hospital history, Dr T Murugan, Dr M Sundaravelu, Dr R Lavanya",
    image: "/images/hospital-building.png",
    noscriptHtml: `<h1>About ${escapeHtml(HOSPITAL_INFO.fullName)}</h1><p>24×7 Multi-Speciality Care in Old Palpannai, Tiruchirappalli.</p>`,
    schema: {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: `About ${HOSPITAL_INFO.fullName}`,
      url: `${siteUrl}/about`,
    },
  },
  {
    route: "/departments",
    priority: "0.9",
    changefreq: "weekly",
    title: "Medical & Surgical Specialities (19 Departments) | MHC Hospital Trichy",
    description:
      "Explore 19 medical, surgical, and diagnostic departments at MHC Hospital Trichy: Nephrology, Orthopaedics & Spine, Cardiology, ENT, Gastroenterology, Paediatrics, Oncology & more.",
    keywords:
      "hospital departments Trichy, nephrology Trichy, spine surgery Trichy, cardiology Trichy, ENT hospital Trichy, gastroenterology Trichy, obstetrics gynaecology Trichy",
    image: "/images/departments/cardiology.png",
    noscriptHtml: `<h1>Medical & Surgical Specialities at MHC Hospital Trichy</h1><ul>${DEPARTMENTS.map((d) => `<li>${escapeHtml(d.title)}: ${escapeHtml(d.desc)}</li>`).join("")}</ul>`,
    schema: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Medical & Surgical Specialities — MHC Hospital Trichy",
      url: `${siteUrl}/departments`,
    },
  },
  {
    route: "/doctors",
    priority: "0.95",
    changefreq: "weekly",
    title: "Specialist Doctors in Trichy (30+ Consultants) | MHC Hospital",
    description:
      "Find and book appointments with 30+ specialist doctors at MHC Hospital Trichy across Orthopaedics & Spine, ENT, Pulmonology, Gastroenterology, Obstetrics, Urology, Nephrology & Critical Care.",
    keywords:
      "doctors in Trichy, specialist doctors MHC Hospital, spine surgeon Trichy, ENT specialist Trichy, nephrologist Trichy, gynaecologist Trichy, orthopaedic doctor Trichy",
    image: "/images/doctor1.jpg",
    noscriptHtml: `<h1>Specialist Doctors at MHC Hospital Trichy</h1><ul>${DOCTORS.map((d) => `<li>${escapeHtml(d.name)} (${escapeHtml(d.degree)}) — ${escapeHtml(d.dept)}</li>`).join("")}</ul>`,
    schema: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Specialist Doctors in Trichy — MHC Hospital",
      url: `${siteUrl}/doctors`,
    },
  },
  {
    route: "/appointment",
    priority: "0.9",
    changefreq: "weekly",
    title: "Book Outpatient Appointment Online | MHC Hospital Trichy",
    description:
      "Schedule an appointment online with 30+ specialist doctors at Dr. Murugan’s Health Care Multi Speciality Hospital, Old Palpannai, Trichy. Choose morning or evening OPD slots.",
    keywords:
      "book doctor appointment Trichy, MHC Hospital appointment, OPD slot booking Trichy, Dr Murugan Health Care booking",
    image: "/logo1.png",
    noscriptHtml: `<h1>Book an Appointment — MHC Hospital Trichy</h1><p>Call ${escapeHtml(HOSPITAL_INFO.phoneDisplay)} or book online.</p>`,
    schema: {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: "Book Appointment — MHC Hospital Trichy",
      url: `${siteUrl}/appointment`,
    },
  },
  {
    route: "/contact",
    priority: "0.85",
    changefreq: "monthly",
    title: "Contact & 24×7 Emergency Helpline | MHC Hospital Trichy",
    description:
      "Contact MHC Hospital (Dr. Murugan’s Health Care) in Old Palpannai, Trichy. 24×7 emergency helpline +91 80980 96555, WhatsApp desk, email, and Google Maps directions.",
    keywords:
      "MHC Hospital contact number, Dr Murugan Health Care Trichy phone, Old Palpannai hospital address, Trichy emergency hospital helpline",
    image: "/images/hospital-building.png",
    noscriptHtml: `<h1>Contact MHC Hospital Trichy</h1><p>${escapeHtml(HOSPITAL_INFO.address)} • ${escapeHtml(HOSPITAL_INFO.phoneDisplay)}</p>`,
    schema: {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contact MHC Hospital Trichy",
      url: `${siteUrl}/contact`,
    },
  },
];

const doctorRoutes = DOCTORS.map((doc) => ({
  route: `/doctors/${doc.slug}`,
  priority: "0.8",
  changefreq: "monthly",
  title: `${doc.name} (${doc.degree}) — ${doc.dept} in Trichy | MHC Hospital`,
  description: `Book an outpatient consultation with ${doc.name} (${doc.degree}), ${doc.dept} specialist at MHC Hospital, Old Palpannai, Trichy. ${doc.bio}`,
  keywords: `${doc.name}, ${doc.dept}, ${doc.category} Trichy, ${doc.degree}, MHC Hospital Trichy`,
  image: doc.image || "/logo1.png",
  noscriptHtml: `<h1>${escapeHtml(doc.name)} — ${escapeHtml(doc.dept)}</h1><p>${escapeHtml(doc.degree)}</p><p>${escapeHtml(doc.bio)}</p><p>${escapeHtml(HOSPITAL_INFO.fullName)}, ${escapeHtml(HOSPITAL_INFO.address)} • ${escapeHtml(HOSPITAL_INFO.phoneDisplay)}</p>`,
  schema: {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: doc.name,
    medicalSpecialty: doc.dept,
    description: `${doc.degree} — ${doc.bio}`,
    telephone: "+918098096555",
    image: `${siteUrl}${doc.image || "/logo1.png"}`,
    url: `${siteUrl}/doctors/${doc.slug}`,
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
}));

const allRoutes = [...staticRoutes, ...doctorRoutes];

// 1. Write sitemap.xml to public/ and dist/
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (r) => `  <url>
    <loc>${escapeHtml(siteUrl + r.route)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

// 2. Write robots.txt with full sitemap URL to dist/
const robotsTxt = `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(distDir, "robots.txt"), robotsTxt, "utf8");

// 3. Emit per-route SEO HTML files in dist/
const baseHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

function buildRouteHtml(meta) {
  const canonical = `${siteUrl}${meta.route}`;
  const ogImage = `${siteUrl}${meta.image}`;
  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"[\s\S]*?\/>/,
    `<meta name="keywords" content="${escapeHtml(meta.keywords)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
  );
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />\n    <meta property="og:url" content="${escapeHtml(canonical)}" />\n    <script type="application/ld+json">${JSON.stringify(meta.schema)}</script>`
  );
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript><main style="max-width:860px;margin:2rem auto;padding:1.5rem;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;font-family:sans-serif;">${meta.noscriptHtml}</main></noscript>`
  );

  return html;
}

let generatedCount = 0;
for (const routeMeta of allRoutes) {
  const html = buildRouteHtml(routeMeta);
  if (routeMeta.route === "/") {
    fs.writeFileSync(path.join(distDir, "index.html"), html, "utf8");
  } else {
    const targetDir = path.join(distDir, routeMeta.route.replace(/^\/+/, ""));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, "index.html"), html, "utf8");
  }
  generatedCount++;
}

console.log(
  `SEO generator: emitted sitemap.xml (${allRoutes.length} URLs), robots.txt, and ${generatedCount} static SEO route HTML files.`
);
