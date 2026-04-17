"use client";

import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const, delay },
  },
});

const fadeRight = {
  hidden: { opacity: 0, x: 48 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
      delay: 0.2,
    },
  },
};

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative w-full overflow-hidden"
      style={{
        minHeight: "calc(100vh - 68px)",
        /**
         * Design background:
         * White on left, soft cyan-blue radial glow bleeding from top-right corner
         */
        background:
          "radial-gradient(ellipse 70% 80% at 105% -5%, #b2ebf2 0%, #e0f7fa 35%, #ffffff 65%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* ═══════════════════════════════
              LEFT — Text content
          ═══════════════════════════════ */}
          <div className="flex flex-col order-2 lg:order-1">
            {/* Badge */}
            <motion.div
              variants={fadeUp(0)}
              initial="hidden"
              animate="show"
              className="mb-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full py-1 px-4 py-7px text-[11px] font-semibold tracking-[0.14em] uppercase bg-[#9CF0FF]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-shield-check-icon lucide-shield-check"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                Premium Car Detailer
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.div
              variants={fadeUp(0.1)}
              initial="hidden"
              animate="show"
              className="mb-7"
            >
              <h1
                className="font-semibold leading-[1.02] tracking-[-0.02em]"
                style={{
                  color: "#0a1f3d",
                  fontSize: "clamp(2.8rem, 5.5vw, 4.6rem)",
                }}
              >
                Mobil Bersih
              </h1>
              <h1
                className="font-semibold leading-[1.02] tracking-[-0.02em]"
                style={{ fontSize: "clamp(2.8rem, 5.5vw, 4.6rem)" }}
              >
                <span style={{ color: "#00DAF3" }}>Sempurna</span>
                <span style={{ color: "#0a1f3d" }}>, Atau</span>
              </h1>
              <h1
                className="font-semibold leading-[1.02] tracking-[-0.02em]"
                style={{
                  color: "#0a1f3d",
                  fontSize: "clamp(2.8rem, 5.5vw, 4.6rem)",
                }}
              >
                Kami Cuci Ulang
              </h1>
              <h1
                className="font-semibold leading-[1.02] tracking-[-0.02em]"
                style={{
                  color: "#0a1f3d",
                  fontSize: "clamp(2.8rem, 5.5vw, 4.6rem)",
                }}
              >
                Gratis
              </h1>
            </motion.div>

            {/* Subtext */}
            <motion.p
              variants={fadeUp(0.2)}
              initial="hidden"
              animate="show"
              className="mb-10 leading-relaxed"
              style={{ color: "#5c7a96", fontSize: "18px" }}
            >
              Pengalaman cuci mobil kelas dunia dengan presisi teknologi tinggi.
              Setiap sudut kendaraan Anda mendapatkan perhatian penuh dari ahli
              kami.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUp(0.3)}
              initial="hidden"
              animate="show"
              className="flex flex-wrap gap-3"
            >
              {/* Primary — dark navy filled */}
              <motion.a
                href="https://wa.me/6281325913225?text=Halo%20saya%20ingin%20booking%20car%20wash%0A%0ANama:%20%0AJenis%20Mobil:%20%0AJadwal:%20"
                target="_blank"
                className="inline-flex items-center gap-2.5 rounded-[10px] px-6 py-3.5 text-[14px] font-bold text-white"
                style={{ backgroundColor: "#0a1f3d" }}
                whileHover={{ scale: 1.03, backgroundColor: "#132d55" }}
                whileTap={{ scale: 0.97 }}
              >
                Booking Sekarang
                {/* Calendar icon */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect
                    x="3"
                    y="4"
                    width="18"
                    height="18"
                    rx="2"
                    stroke="white"
                    strokeWidth="2"
                  />
                  <path
                    d="M3 10h18M8 2v4M16 2v4"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.a>

              {/* Secondary — light grey border */}
              <motion.a
                href="#garansi"
                className="inline-flex items-center gap-2.5 rounded-[10px] border px-6 py-3.5 text-[14px] font-semibold"
                style={{
                  borderColor: "#c5d5e4",
                  color: "#0a1f3d",
                  backgroundColor: "rgba(255,255,255,0.6)",
                }}
                whileHover={{
                  scale: 1.03,
                  backgroundColor: "rgba(255,255,255,0.95)",
                }}
                whileTap={{ scale: 0.97 }}
              >
                Klaim Garansi / Komplain
                {/* Shield icon */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                    stroke="#0a1f3d"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.a>
            </motion.div>
          </div>

          {/* ═══════════════════════════════
              RIGHT — Image + Status card
          ═══════════════════════════════ */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate="show"
            className="relative order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            {/* Outer card wrapper */}
            <div
              className="relative w-full overflow-hidden"
              style={{
                maxWidth: "560px",
                borderRadius: "22px",
                aspectRatio: "16/11",
                boxShadow:
                  "0 30px 80px rgba(0,50,100,0.20), 0 6px 20px rgba(0,50,100,0.10)",
              }}
            >
              {/* ── Car wash photo ── */}
              {/* In production replace with Next.js <Image> component */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=1120&q=85&fit=crop&crop=center"
                alt="Mobil merah di car wash tunnel"
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Dark gradient overlay at bottom for legibility */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(5,15,35,0.80) 0%, rgba(5,15,35,0.25) 45%, transparent 72%)",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
