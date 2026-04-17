"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

/* ─── Data ─────────────────────────────────────────── */
const branches = [
  {
    id: "sruweng",
    name: "Olix Steam Sruweng",
    address: "Sidoharjo, Kabupaten Kebumen, Jawa Tengah",
    lat: -7.6563025,
    lng: 109.5920879,
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&fit=crop&crop=center",
    mapsUrl:
      "https://www.google.com/maps/search/olix+steam/@-7.6698752,109.6060428,14z?entry=s&sa=X&ved=1t%3A199789",
    hours: { open: 7, close: 18 }, // sesuaikan jam operasional
  },
  {
    id: "Karanganyar",
    name: "Olix Steam Karanganyar",
    address:
      "Jl. Nasional III, Karangpace, Purwodeso, Kec. Sruweng, Kabupaten Kebumen, Jawa Tengah 54362",
    lat: -7.6446754,
    lng: 109.5395407,
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80&fit=crop&crop=center",
    mapsUrl:
      "https://www.google.com/maps/place/OLIX+STEAM+KARANGANYAR/@-7.6446754,109.5422759,14z/data=!4m10!1m2!2m1!1solix+steam!3m6!1s0x2e7ab50037213d9b:0xdb0213fd131c25e4!8m2!3d-7.6446754!4d109.5803847!15sCgpvbGl4IHN0ZWFt4AEA!16s%2Fg%2F11x0g4qz2r?entry=ttu&g_ep=EgoyMDI2MDQxNC4wIKXMDSoASAFQAw%3D%3D",
    hours: { open: 9, close: 18 },
  },
  // {
  //   id: "adimulyo",
  //   name: "Olix Steam Adimulyo",
  //   address:
  //     "Area Sawah/Kebun, Adikarto, Kec. Adimulyo, Kabupaten Kebumen, Jawa Tengah 54363",
  //   lat: -7.6621785,
  //   lng: 109.6084882,
  //   image:
  //     "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?w=800&q=80&fit=crop&crop=center",
  //   mapsUrl:
  //     "https://www.google.com/maps/search/olix+steam/@-7.6708885,109.5847872,14z?entry=s&sa=X&ved=1t%3A199789",
  //   hours: { open: 9, close: 18 },
  // },
];

type Branch = (typeof branches)[0];

/* ─── Helpers ───────────────────────────────────────── */

/** Haversine formula — returns distance in km */
function haversine(lat1: number, lng1: number, lat2: number, lng2: number) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** Returns current hour (with fractional minutes) in WIB (UTC+7) */
function getJakartaHour() {
  const now = new Date();
  const jakarta = new Date(
    now.toLocaleString("en-US", { timeZone: "Asia/Jakarta" }),
  );
  return jakarta.getHours() + jakarta.getMinutes() / 60;
}

function isOpen(branch: Branch) {
  const hour = getJakartaHour();
  return hour >= branch.hours.open && hour < branch.hours.close;
}

function formatHours(branch: Branch) {
  const pad = (h: number) => String(h).padStart(2, "0") + ":00";
  return `${pad(branch.hours.open)} – ${pad(branch.hours.close)} WIB`;
}

function formatDist(km: number) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

/* ─── Icons ─────────────────────────────────────────── */
function CompassIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
      <path d="M15 5.764v15" />
      <path d="M9 3.236v15" />
    </svg>
  );
}

function CheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

/* ─── Card ───────────────────────────────────────────── */
function BranchCard({
  branch,
  index,
  isNearest,
  distance,
}: {
  branch: Branch;
  index: number;
  isNearest: boolean;
  distance?: number;
}) {
  const open = isOpen(branch);

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.1,
      }}
      className="relative flex flex-col overflow-hidden"
      style={{
        borderRadius: "20px",
        backgroundColor: "#ffffff",
        border: isNearest ? "2.5px solid #00c4de" : "1px solid #e2eaf0",
        boxShadow: isNearest
          ? "0 20px 60px rgba(0,196,222,0.18), 0 4px 20px rgba(0,0,0,0.08)"
          : "0 2px 20px rgba(0,0,0,0.06)",
      }}
    >
      {/* ── Nearest badge ── */}
      {isNearest && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
          <span
            className="block text-[9px] font-black tracking-[0.16em] uppercase px-4 rounded-b-lg"
            style={{
              backgroundColor: "#00c4de",
              color: "#0a1f3d",
              paddingTop: "4px",
              paddingBottom: "5px",
            }}
          >
            Cabang Terdekat
          </span>
        </div>
      )}

      {/* ── Image ── */}
      <div
        className="relative overflow-hidden"
        style={{ aspectRatio: "16/10" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={branch.image}
          alt={branch.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(8,18,40,0.45) 0%, transparent 55%)",
          }}
        />

        {/* Status badge — synced to WIB clock */}
        <span
          className="absolute top-3 left-3 text-[11px] font-black tracking-wide px-3 py-1 rounded-md"
          style={{
            backgroundColor: open ? "#22c55e" : "#ef4444",
            color: "#ffffff",
          }}
        >
          {open ? "BUKA" : "TUTUP"}
        </span>
      </div>

      {/* ── Info ── */}
      <div className="flex flex-col flex-1 p-5 pt-4 gap-3">
        <div>
          <h3
            className="text-[18px] font-black mb-1 leading-snug"
            style={{ color: "#0a1f3d" }}
          >
            {branch.name}
          </h3>
          <p className="text-[13px] leading-snug" style={{ color: "#6b8299" }}>
            {branch.address}
          </p>

          {/* Distance chip — only shown after GPS detected */}
          {distance !== undefined && (
            <span
              className="inline-flex items-center gap-1 mt-2 text-[12px] font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: "#e0f7fc", color: "#0099b2" }}
            >
              📍 {formatDist(distance)} dari lokasi Anda
            </span>
          )}

          {/* Hours */}
          <p className="text-[11px] mt-1.5" style={{ color: "#94a3b8" }}>
            {formatHours(branch)}
          </p>
        </div>

        {/* CTA */}
        <motion.a
          href={branch.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full rounded-[10px] py-3.5 text-[14px] font-bold transition-colors duration-200"
          style={
            isNearest
              ? { backgroundColor: "#0a1f3d", color: "#ffffff" }
              : { backgroundColor: "#f1f5f8", color: "#0a1f3d" }
          }
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          <MapIcon />
          Petunjuk Jalan
        </motion.a>
      </div>
    </motion.div>
  );
}

/* ─── Section ─────────────────────────────────────────── */
export default function LocationSection() {
  const [loading, setLoading] = useState(false);
  const [located, setLocated] = useState(false);
  const [gpsError, setGpsError] = useState(false);
  const [nearestId, setNearestId] = useState<string | null>(null);
  const [distances, setDistances] = useState<Record<string, number>>({});
  const [accuracy, setAccuracy] = useState<number | null>(null);

  // Re-compute open/closed status every minute
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 60_000);
    return () => clearInterval(id);
  }, []);

  const handleUseLocation = useCallback(() => {
    if (!navigator.geolocation) return;
    setLoading(true);
    setGpsError(false);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude, accuracy: acc } = pos.coords;

        // Calculate distances using Haversine formula
        const dists: Record<string, number> = {};
        let minDist = Infinity;
        let closestId = branches[0].id;

        branches.forEach((b) => {
          const d = haversine(latitude, longitude, b.lat, b.lng);
          dists[b.id] = d;
          if (d < minDist) {
            minDist = d;
            closestId = b.id;
          }
        });

        setDistances(dists);
        setNearestId(closestId);
        setAccuracy(Math.round(acc));
        setLoading(false);
        setLocated(true);
      },
      () => {
        setLoading(false);
        setGpsError(true);
      },
      { enableHighAccuracy: true, timeout: 10_000 },
    );
  }, []);

  // Sort branches: nearest first when GPS is available
  const sortedBranches = nearestId
    ? [...branches].sort((a, b) => {
        if (a.id === nearestId) return -1;
        if (b.id === nearestId) return 1;
        return (distances[a.id] ?? 0) - (distances[b.id] ?? 0);
      })
    : branches;

  return (
    <section
      id="lokasi"
      className="w-full py-16 md:py-24"
      style={{ backgroundColor: "#f4f6f9" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Header row ── */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5 mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h2
              className="text-[2rem] sm:text-[2.6rem] md:text-[3rem] font-black tracking-tight leading-tight mb-2"
              style={{ color: "#0a1f3d" }}
            >
              Cabang Terdekat
            </h2>
            <p
              className="text-[14px] md:text-[15px]"
              style={{ color: "#6b8299" }}
            >
              Temukan Olix di lokasi yang paling strategis bagi Anda.
            </p>
            {located && accuracy !== null && (
              <p className="text-[12px] mt-1" style={{ color: "#94a3b8" }}>
                Akurasi GPS: ±{accuracy} meter
              </p>
            )}
            {gpsError && (
              <p className="text-[12px] mt-1" style={{ color: "#ef4444" }}>
                Izin lokasi ditolak. Pastikan GPS aktif lalu coba lagi.
              </p>
            )}
          </div>

          {/* Location button */}
          <div className="sm:shrink-0 sm:mt-2">
            <motion.button
              onClick={handleUseLocation}
              disabled={loading || located}
              className="inline-flex items-center gap-2.5 rounded-[10px] border px-5 py-3 text-[14px] font-semibold transition-colors duration-200 disabled:opacity-60"
              style={{
                borderColor: located ? "#22c55e" : "#c5d5e4",
                color: located ? "#16a34a" : "#0a1f3d",
                backgroundColor: "#ffffff",
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              {loading ? (
                <svg
                  className="animate-spin"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="#c5d5e4"
                    strokeWidth="3"
                  />
                  <path
                    d="M12 2a10 10 0 0110 10"
                    stroke="#0099b2"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              ) : located ? (
                <CheckIcon size={16} />
              ) : (
                <CompassIcon size={16} />
              )}
              {located
                ? "Lokasi Ditemukan"
                : loading
                  ? "Mendeteksi..."
                  : "Gunakan Lokasi Saat Ini"}
            </motion.button>
          </div>
        </motion.div>

        {/* ── Cards grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
          {sortedBranches.map((branch, i) => (
            <BranchCard
              key={branch.id}
              branch={branch}
              index={i}
              isNearest={branch.id === nearestId}
              distance={distances[branch.id]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
