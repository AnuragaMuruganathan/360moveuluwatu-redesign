import type { Metadata, Viewport } from "next";
import { Lexend } from "next/font/google";
import MotionPrefs from "@/components/MotionPrefs";
import "./globals.css";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "360 MOVE Uluwatu | Gym, Classes & Hot Pilates in Bali",
  description:
    "Uluwatu's gym for strength, fitness and performance. Open gym, group classes, Hot Pilates, personal and surf coaching on Pantai Suluban St.",
  openGraph: {
    title: "360 MOVE Uluwatu",
    description: "Come for your workout, stay for the community.",
    images: ["/img/hero-dumbbell-1280.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0d0c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={lexend.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <MotionPrefs>{children}</MotionPrefs>
      </body>
    </html>
  );
}
