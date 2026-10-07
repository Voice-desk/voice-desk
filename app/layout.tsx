import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Ringlya · AI receptionist", template: "%s · Ringlya" },
  description: "An autonomous AI receptionist that answers calls, completes routine requests, and transfers only when a person is needed.",
  icons: { icon: "/assets/ringlya-logo-black.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
