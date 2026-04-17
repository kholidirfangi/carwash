"use client";

import { motion } from "framer-motion";

/* ─── Data ─────────────────────────────────────────── */
const services = [
  {
    id: "reguler",
    name: "Reguler",
    description:
      "Pembersihan menyeluruh eksterior dan interior standar dengan presisi tinggi.",
    features: ["Snow Wash & Drying", "Vacuum Interior", "Tire Dressing"],
    cta: "Pilih Paket",
    ctaStyle: "outline",
    featured: false,
    icon: (
      /* Car wash icon */
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-car-front-icon lucide-car-front"
      >
        <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" />
        <path d="M7 14h.01" />
        <path d="M17 14h.01" />
        <rect width="18" height="8" x="3" y="10" rx="2" />
        <path d="M5 18v2" />
        <path d="M19 18v2" />
      </svg>
    ),
  },
  {
    id: "premium",
    name: "Premium",
    description:
      "Layanan paling populer untuk hasil akhir mengkilap dan perlindungan cat ekstra.",
    features: [
      "Engine Bay Cleaning",
      "Wax Polish High-Gloss",
      "Anti-Bacterial Fogging",
    ],
    cta: "Pesan Premium",
    ctaStyle: "filled",
    featured: true,
    icon: (
      /* Diamond icon */
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M6 3h12l4 6-10 12L2 9l4-6z"
          stroke="#00c4de"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M2 9h20M6 3l4 6M18 3l-4 6"
          stroke="#00c4de"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "coating",
    name: "Coating",
    description:
      "Perlindungan permanen untuk menjaga kejernihan cat mobil Anda selama bertahun-tahun.",
    features: [
      "Nano Ceramic 9H",
      "Paint Correction 3 Stages",
      "Hydrophobic Effect",
    ],
    cta: "Konsultasi",
    ctaStyle: "outline",
    featured: false,
    icon: (
      /* Magic wand / sparkle icon */
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path
          d="M15 4l5 5-9.5 9.5a2 2 0 01-2.83 0l-2.17-2.17a2 2 0 010-2.83L15 4z"
          stroke="#0a1f3d"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M19 9l-5-5"
          stroke="#0a1f3d"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M20 17l2 2M17 20l2 2M20 20l-1-1"
          stroke="#0a1f3d"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

/* ─── Check icon (feature list) ─────────────────────── */
function CheckIcon({ featured }: { featured: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0 mt-1px"
    >
      <circle cx="12" cy="12" r="10" stroke="#00c4de" strokeWidth="1.8" />
      <path
        d="M8 12l3 3 5-5"
        stroke="#00c4de"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─── Card ───────────────────────────────────────────── */
function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const { featured } = service;

  return (
    <motion.div
      initial={{ opacity: 0.5, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.1,
      }}
      className="relative flex flex-col rounded-[22px] p-7 w-full"
      style={
        featured
          ? {
              backgroundColor: "#0a1f3d",
              boxShadow:
                "0 24px 60px rgba(10,31,61,0.30), 0 4px 16px rgba(10,31,61,0.15)",
              /* Slight scale-up handled via CSS so it lifts above siblings */
              zIndex: 10,
            }
          : {
              backgroundColor: "#ffffff",
              boxShadow: "0 2px 24px rgba(0,0,0,0.07)",
            }
      }
    >
      {/* BERGARANSI badge */}
      <div className="absolute top-6 right-6">
        <span
          className="text-[10px] font-semibold tracking-[0.12em] uppercase px-3 py-1 rounded-full"
          style={
            featured
              ? { backgroundColor: "rgba(0,196,222,0.18)", color: "#00c4de" }
              : { backgroundColor: "#e8f4f8", color: "#0099b2" }
          }
        >
          Bergaransi
        </span>
      </div>

      {/* Icon box */}
      <div
        className="w-14.5 h-14.5 rounded-[14px] flex items-center justify-center mb-8"
        style={
          featured
            ? { backgroundColor: "rgba(255,255,255,0.1)" }
            : { backgroundColor: "#f1f5f8" }
        }
      >
        {service.icon}
      </div>

      {/* Name */}
      <h3
        className="text-[26px] font-black mb-3 leading-tight"
        style={{ color: featured ? "#ffffff" : "#0a1f3d" }}
      >
        {service.name}
      </h3>

      {/* Description */}
      <p
        className="text-[14px] leading-relaxed mb-7"
        style={{ color: featured ? "#8aaabf" : "#6b8299" }}
      >
        {service.description}
      </p>

      {/* Feature list */}
      <ul className="flex flex-col gap-3 mb-8 flex-1">
        {service.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <CheckIcon featured={featured} />
            <span
              className="text-[14px] font-medium"
              style={{ color: featured ? "#d0e4f0" : "#3d5a72" }}
            >
              {f}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA button */}
      {service.ctaStyle === "filled" ? (
        <motion.a
          href="#booking"
          className="block w-full text-center rounded-xl py-4 text-[15px] font-bold"
          style={{ backgroundColor: "#7ee8f5", color: "#0a1f3d" }}
          whileHover={{ scale: 1.02, backgroundColor: "#a8f0f8" }}
          whileTap={{ scale: 0.97 }}
        >
          {service.cta}
        </motion.a>
      ) : (
        <motion.a
          href="#booking"
          className="block w-full text-center rounded-xl py-4 text-[15px] font-bold border"
          style={{
            borderColor: "#c5d5e4",
            color: "#0a1f3d",
            backgroundColor: "transparent",
          }}
          whileHover={{ scale: 1.02, backgroundColor: "#f4f8fb" }}
          whileTap={{ scale: 0.97 }}
        >
          {service.cta}
        </motion.a>
      )}
    </motion.div>
  );
}

/* ─── Section ─────────────────────────────────────── */
export default function ServicesSection() {
  return (
    <section
      id="layanan"
      className="w-full py-20 md:py-28"
      style={{ backgroundColor: "#f0f2f5" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2
            className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] font-black tracking-tight mb-4"
            style={{ color: "#0a1f3d" }}
          >
            Layanan Eksklusif Kami
          </h2>
          <p
            className="text-[15px] md:text-[16px]"
            style={{ color: "#6b8299" }}
          >
            Standar kebersihan yang melampaui ekspektasi Anda dengan paket yang
            disesuaikan.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {services.map((service, i) => (
            <div
              key={service.id}
              className={service.featured ? "md:-mt-6 md:mb-0" : ""}
            >
              <ServiceCard service={service} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
