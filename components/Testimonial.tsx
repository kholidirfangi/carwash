"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Customer Mobil",
    text: "Hasil cuciannya bersih banget sampai detail kecil. Mobil jadi terlihat seperti baru lagi!",
  },
  {
    name: "Andi Pratama",
    role: "Customer Motor",
    text: "Pelayanannya cepat dan rapi. Sekarang saya selalu langganan di sini tiap minggu.",
  },
  {
    name: "Rizky Maulana",
    role: "Customer Tetap",
    text: "Tempatnya nyaman, hasilnya konsisten bersih, dan staff-nya profesional. Recommended!",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function TestimonialSection() {
  return (
    <section className="w-full py-16 px-4 bg-[#071c2f]">
      <div className="max-w-6xl mx-auto">
        {/* TITLE */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-3">
            Apa Kata Mereka?
          </h2>
          <p className="text-blue-200/70 text-sm md:text-base max-w-xl mx-auto">
            Testimoni dari pelanggan yang telah menggunakan layanan kami.
          </p>
        </motion.div>

        {/* GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="group relative p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-cyan-400/40 transition"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-cyan-500/10 blur-xl" />

              {/* Content */}
              <div className="relative z-10">
                {/* Quote */}
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  “{item.text}”
                </p>

                {/* User */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cyan-400/20 flex items-center justify-center text-cyan-300 font-semibold">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">
                      {item.name}
                    </p>
                    <p className="text-blue-200/60 text-xs">{item.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
