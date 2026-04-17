"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Layanan", href: "#layanan" },
  { label: "Lokasi", href: "#lokasi" },
  { label: "Garansi", href: "#garansi" },
];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Layanan");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.08)]"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-68px">
            {/* Logo */}
            <motion.a
              href="/"
              className="flex items-center"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <span
                className="text-[22px] md:text-[24px] font-black tracking-tight"
                style={{ fontFamily: "'Outfit', sans-serif", color: "#0f1f3d" }}
              >
                Olix
              </span>
            </motion.a>

            {/* Desktop Nav Links — hidden on mobile */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  link={link}
                  active={activeLink === link.label}
                  onClick={() => setActiveLink(link.label)}
                />
              ))}
            </nav>

            {/* Right side actions */}
            <div className="flex items-center gap-3">
              {/* Booking Sekarang — visible on ALL screen sizes */}
              <motion.a
                href="https://wa.me/6281325913225?text=Halo%20saya%20ingin%20booking%20car%20wash%0A%0ANama:%20%0AJenis%20Mobil:%20%0AJadwal:%20"
                target="_blank"
                className="text-[13px] font-bold tracking-wide bg-[#0f1f3d] text-white px-4 py-2.5 md:px-5 rounded-lg hover:bg-[#1a3260] transition-colors duration-200 whitespace-nowrap"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Booking Sekarang
              </motion.a>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Spacer so content doesn't hide behind fixed navbar */}
      <div className="h-16 md:h-68px" />
    </>
  );
}

// Desktop Nav Link with animated underline
function NavLink({
  link,
  active,
  onClick,
}: {
  link: { label: string; href: string };
  active: boolean;
  onClick: () => void;
}) {
  return (
    <a href={link.href} onClick={onClick} className="relative px-4 py-2 group">
      <span
        className={`text-[13px] font-semibold tracking-widest uppercase transition-colors duration-200 ${
          active
            ? "text-[#06B6D4]"
            : "text-[#0f1f3d] group-hover:text-[#06B6D4]"
        }`}
      >
        {link.label}
      </span>

      {/* Animated underline */}
      <span className="absolute bottom-0 left-4 right-4 h-2px overflow-hidden">
        <motion.span
          className="block h-full bg-[#0099b2] rounded-full"
          initial={false}
          animate={
            active ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }
          }
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: 0 }}
        />
      </span>
    </a>
  );
}
