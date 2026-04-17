import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";


const inter = Inter({
  weight:["400", "600", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Olix | Steam Car Wash",
  description: "Cuci Motoor dan Mobil Terlengkap di Kebumen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.className}  h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
