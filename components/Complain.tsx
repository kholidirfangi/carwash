"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

/* ─── Ganti dengan nomor WhatsApp tujuan (format: 628xxxxxxxxxx) ─── */
const WA_NUMBER = "6281325913225";

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
      delay,
    },
  },
});

type FormState = {
  nama: string;
  whatsapp: string;
  cabang: string;
  nota: string;
  file: File | null;
};

type Errors = Partial<Record<keyof FormState, string>>;

function validate(form: FormState): Errors {
  const errs: Errors = {};
  if (!form.nama.trim()) errs.nama = "Nama wajib diisi.";
  if (!form.whatsapp.trim()) errs.whatsapp = "Nomor WhatsApp wajib diisi.";
  else if (!/^08\d{8,12}$/.test(form.whatsapp.trim()))
    errs.whatsapp = "Format nomor tidak valid. Contoh: 081234567890";
  if (!form.nota.trim()) errs.nota = "Nomor nota wajib diisi.";
  if (!form.file) errs.file = "Foto bukti wajib diunggah.";
  return errs;
}

export default function ComplaintSection() {
  const [form, setForm] = useState<FormState>({
    nama: "",
    whatsapp: "",
    cabang: "Olix Sruweng",
    nota: "",
    file: null,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function set(field: keyof FormState, value: string | File | null) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit() {
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    // Foto tidak bisa dikirim via wa.me link — informasikan ke pengguna
    // untuk melampirkan foto di WhatsApp setelah chat terbuka.
    const pesan = [
      `*LAPORAN KLAIM GARANSI PRIVAT*`,
      ``,
      `*Nama:* ${form.nama.trim()}`,
      `*WhatsApp:* ${form.whatsapp.trim()}`,
      `*Cabang:* ${form.cabang}`,
      `*Nomor Nota:* ${form.nota.trim()}`,
      ``,
      `_Foto bukti akan saya lampirkan di chat ini._`,
    ].join("\n");

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  }

  function handleReset() {
    setForm({
      nama: "",
      whatsapp: "",
      cabang: "Olix Sruweng",
      nota: "",
      file: null,
    });
    setErrors({});
    setSubmitted(false);
  }

  return (
    <section id="garansi" className="w-full py-16 px-4 bg-[#071c2f]">
      <div className="max-w-5xl mx-auto">
        <div
          className="rounded-[28px] p-6 md:p-10 lg:p-14 border border-white/10"
          style={{
            background:
              "linear-gradient(145deg, #0d2a45 0%, #0a2238 60%, #081a2c 100%)",
          }}
        >
          {/* ICON */}
          <motion.div
            variants={fadeUp(0)}
            initial="hidden"
            animate="show"
            className="flex justify-center mb-6"
          >
            <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="#00DAF3"
                strokeWidth="0"
              >
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              </svg>
            </div>
          </motion.div>

          {/* TITLE */}
          <motion.h2
            variants={fadeUp(0.1)}
            initial="hidden"
            animate="show"
            className="text-center text-2xl md:text-4xl font-bold text-white mb-4"
          >
            Formulir Klaim Garansi Privat
          </motion.h2>

          {/* SUBTEXT */}
          <motion.p
            variants={fadeUp(0.2)}
            initial="hidden"
            animate="show"
            className="text-center text-sm md:text-base text-blue-200/80 max-w-xl mx-auto mb-10"
          >
            Kepuasan Anda adalah prioritas mutlak kami. Jika hasil kurang
            sempurna, laporkan secara langsung kepada tim manajemen kami.
          </motion.p>

          {/* SUCCESS STATE */}
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-5 py-10"
            >
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#00DAF3"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <p className="text-white text-xl font-bold text-center">
                Laporan Berhasil Dikirim!
              </p>
              <p className="text-blue-200/70 text-sm text-center max-w-sm">
                WhatsApp telah terbuka. Silakan{" "}
                <span className="text-cyan-300 font-semibold">
                  lampirkan foto bukti
                </span>{" "}
                langsung di chat tersebut, lalu kirim.
              </p>
              <button
                onClick={handleReset}
                className="mt-2 px-6 py-2.5 rounded-lg border border-white/20 text-white/70 text-sm hover:border-cyan-400 hover:text-cyan-300 transition"
              >
                Kirim Laporan Baru
              </button>
            </motion.div>
          ) : (
            <>
              {/* FORM */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Nama */}
                <motion.div
                  variants={fadeUp(0.3)}
                  initial="hidden"
                  animate="show"
                >
                  <label className="text-xs tracking-widest text-blue-200/70 uppercase mb-2 block">
                    Nama Lengkap <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.nama}
                    onChange={(e) => set("nama", e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className={`w-full rounded-lg bg-white/10 border px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition ${errors.nama ? "border-red-400" : "border-white/10"}`}
                  />
                  {errors.nama && (
                    <p className="text-red-400 text-xs mt-1">{errors.nama}</p>
                  )}
                </motion.div>

                {/* WhatsApp */}
                <motion.div
                  variants={fadeUp(0.35)}
                  initial="hidden"
                  animate="show"
                >
                  <label className="text-xs tracking-widest text-blue-200/70 uppercase mb-2 block">
                    Nomor WhatsApp <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => set("whatsapp", e.target.value)}
                    placeholder="081234567890"
                    className={`w-full rounded-lg bg-white/10 border px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition ${errors.whatsapp ? "border-red-400" : "border-white/10"}`}
                  />
                  {errors.whatsapp && (
                    <p className="text-red-400 text-xs mt-1">
                      {errors.whatsapp}
                    </p>
                  )}
                </motion.div>

                {/* Cabang */}
                <motion.div
                  variants={fadeUp(0.4)}
                  initial="hidden"
                  animate="show"
                >
                  <label className="text-xs tracking-widest text-blue-200/70 uppercase mb-2 block">
                    Pilih Cabang
                  </label>
                  <select
                    value={form.cabang}
                    onChange={(e) => set("cabang", e.target.value)}
                    className="w-full rounded-lg bg-white/10 border border-white/10 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option className="text-black">Olix Sruweng</option>
                    <option className="text-black">Olix Karanganyar</option>
                    <option className="text-black">Olix Adimulyo</option>
                  </select>
                </motion.div>

                {/* Nota */}
                <motion.div
                  variants={fadeUp(0.45)}
                  initial="hidden"
                  animate="show"
                >
                  <label className="text-xs tracking-widest text-blue-200/70 uppercase mb-2 block">
                    Nomor Nota / Resi <span className="text-cyan-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.nota}
                    onChange={(e) => set("nota", e.target.value)}
                    placeholder="OLX-2024-XXXX"
                    className={`w-full rounded-lg bg-white/10 border px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition ${errors.nota ? "border-red-400" : "border-white/10"}`}
                  />
                  {errors.nota && (
                    <p className="text-red-400 text-xs mt-1">{errors.nota}</p>
                  )}
                </motion.div>
              </div>

              {/* UPLOAD */}
              <motion.div
                variants={fadeUp(0.5)}
                initial="hidden"
                animate="show"
                className="mt-6"
              >
                <label className="text-xs tracking-widest text-blue-200/70 uppercase mb-2 block">
                  Unggah Foto Bukti <span className="text-cyan-400">*</span>
                </label>

                <label
                  className={`w-full h-40 flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-xl cursor-pointer transition ${
                    errors.file
                      ? "border-red-400"
                      : form.file
                        ? "border-cyan-400 bg-cyan-500/10"
                        : "border-white/20 hover:border-cyan-400"
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => set("file", e.target.files?.[0] ?? null)}
                  />

                  {form.file ? (
                    <>
                      {/* Preview thumbnail */}
                      <Image
                        width={1000}
                        height={1000}
                        src={URL.createObjectURL(form.file)}
                        alt="preview"
                        className="h-24 w-auto rounded-lg object-cover"
                      />
                      <span className="text-cyan-300 text-xs">
                        {form.file.name}
                      </span>
                    </>
                  ) : (
                    <>
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="rgba(255,255,255,0.4)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </svg>
                      <span className="text-white/50 text-sm text-center px-4">
                        Klik atau seret foto area yang kurang bersih
                      </span>
                    </>
                  )}
                </label>
                {errors.file && (
                  <p className="text-red-400 text-xs mt-1">{errors.file}</p>
                )}
                <p className="text-yellow-300 text-xs mt-2">
                  ⚠️ Foto ini hanya sebagai preview. Anda tetap perlu mengirim
                  ulang di WhatsApp.
                </p>
              </motion.div>

              {/* BUTTON */}
              <motion.div
                variants={fadeUp(0.6)}
                initial="hidden"
                animate="show"
                className="mt-8"
              >
                <button
                  onClick={handleSubmit}
                  className="w-full py-4 rounded-xl font-semibold text-black bg-cyan-300 hover:bg-cyan-200 active:scale-[0.98] transition shadow-[0_10px_40px_rgba(0,255,255,0.2)]"
                >
                  Kirim Laporan via WhatsApp
                </button>

                <p className="text-center text-xs text-blue-200/60 mt-4 tracking-widest">
                  LAPORAN ANDA AKAN DIPROSES DALAM MAKSIMAL 1 JAM KERJA
                </p>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
