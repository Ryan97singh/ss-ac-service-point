import type { Metadata, Viewport } from "next";
import "./globals.css";
import StickyTopBar from "@/components/StickyTopBar";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SS AC Service Point | AC Repair & Service Bangalore",
  description:
    "SS AC Service Point offers expert AC repair, gas refilling, installation, deep cleaning and AMC plans in Bangalore. Same-day service, certified technicians, 30-day warranty. Call +91 98765 43210.",
  keywords:
    "AC repair Bangalore, air conditioner service Bangalore, AC gas refill, AC installation, AC cleaning, AMC plan Bangalore",
  openGraph: {
    title: "SS AC Service Point | AC Repair & Service Bangalore",
    description:
      "Expert AC repair & service in Bangalore. Same-day service, certified technicians, transparent pricing. 150+ happy customers.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <StickyTopBar />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
