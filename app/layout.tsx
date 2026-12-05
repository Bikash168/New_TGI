import type { Metadata, Viewport } from "next";
// Fonts are self-hosted from npm (no request to Google at build or run time).
import "@fontsource-variable/inter";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://trident.ac.in"),
  title: "Trident Admissions 2027–28 | B.Tech, MBA, MCA, BBA, BCA, Biotech in Bhubaneswar",
  description:
    "Apply to Trident Group of Institutions, Bhubaneswar — NAAC & NBA accredited, AICTE approved. B.Tech, M.Tech, Diploma, MBA, MCA, BBA, BCA, B.Sc & M.Sc Biotechnology, MSW and MPH.",
  openGraph: {
    title: "Trident Admissions 2027–28 — Apply Now",
    description: "Engineering, Management, Computer Applications, Biotech & Social Sciences in Bhubaneswar.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0b1f3a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
