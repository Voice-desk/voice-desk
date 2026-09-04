import "./globals.css";
import { SYSTEM_BRAND_CONFIG } from "@/lib/brand-config";
import PageLoader from "@/components/PageLoader";
import ScrollToTop from "@/components/ScrollToTop";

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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans bg-slate-50 text-slate-900 antialiased selection:bg-[#a855f7] selection:text-white" suppressHydrationWarning>
        <PageLoader />
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
