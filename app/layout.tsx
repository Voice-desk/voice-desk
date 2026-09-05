import "./globals.css";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import PageLoader from "@/components/PageLoader";
import ScrollToTop from "@/components/ScrollToTop";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

export const metadata = {
  title: `${SYSTEM_BRAND_CONFIG.name} — #1 Award-Winning Hospitality Voice Receptionist`,
  description: SYSTEM_BRAND_CONFIG.tagline,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${spaceGrotesk.variable} font-sans bg-slate-50 text-slate-900 antialiased selection:bg-[#a855f7] selection:text-white`} suppressHydrationWarning>
        <PageLoader />
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
