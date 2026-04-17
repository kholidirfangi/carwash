"use client";

import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
      delay,
    },
  },
});

export default function Footer() {
  return (
    <footer className="w-full bg-[#1f2e5a] text-white px-6 md:px-10 lg:px-20 py-14">
      <div className="max-w-7xl mx-auto">
        
        {/* TOP GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 place-content-center gap-10">
          
          {/* LEFT */}
          <motion.div variants={fadeUp(0)} initial="hidden" animate="show">
            <h3 className="text-xl font-semibold mb-4">Olix</h3>
            <p className="text-sm text-white/70 leading-relaxed mb-5">
              Destinasi premium untuk perawatan kendaraan dengan standar ketelitian tertinggi.
            </p>

            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition cursor-pointer">
                🌐
              </div>
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition cursor-pointer">
                💬
              </div>
            </div>
          </motion.div>

          {/* LAYANAN */}
          <motion.div variants={fadeUp(0.1)} initial="hidden" animate="show">
            <h4 className="text-sm tracking-widest text-cyan-400 font-semibold mb-4">
              LAYANAN
            </h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="hover:text-white cursor-pointer">Cuci Eksterior</li>
              <li className="hover:text-white cursor-pointer">Detailing Interior</li>
              <li className="hover:text-white cursor-pointer">Ceramic Coating</li>
              <li className="hover:text-white cursor-pointer">Engine Care</li>
            </ul>
          </motion.div>

          {/* PERUSAHAAN */}
          {/* <motion.div variants={fadeUp(0.2)} initial="hidden" animate="show">
            <h4 className="text-sm tracking-widest text-cyan-400 font-semibold mb-4">
              PERUSAHAAN
            </h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="hover:text-white cursor-pointer">Tentang Kami</li>
              <li className="hover:text-white cursor-pointer">Karir</li>
              <li className="hover:text-white cursor-pointer">Kebijakan Privasi</li>
              <li className="hover:text-white cursor-pointer">Syarat & Ketentuan</li>
            </ul>
          </motion.div> */}

          {/* CONTACT */}
          <motion.div variants={fadeUp(0.3)} initial="hidden" animate="show">
            <h4 className="text-sm tracking-widest text-cyan-400 font-semibold mb-4">
              HUBUNGI KAMI
            </h4>

            <p className="text-sm text-white/70 mb-3">
              Butuh bantuan segera?
            </p>

            <p className="text-lg font-semibold mb-2">
              +62 21 555 0123
            </p>

            <p className="text-sm text-white/70">
              support@olixwash.id
            </p>
          </motion.div>
        </div>

        {/* BOTTOM */}
        <motion.div
          variants={fadeUp(0.4)}
          initial="hidden"
          animate="show"
          className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6"
        >
          <p className="text-xs text-white/60 text-center md:text-left">
            © 2024 Olix Premium Car Wash. Spotless Perfection.
          </p>

          <div className="flex gap-6 text-sm text-white/70">
            <span className="hover:text-white cursor-pointer">Indonesia</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}