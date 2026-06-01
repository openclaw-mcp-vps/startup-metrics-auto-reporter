import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Metrics Auto Reporter – Automated Investor KPI Updates",
  description: "Automatically pull data from Stripe, Google Analytics, and more to generate professional investor update reports every month."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="aa0bedb3-48c6-454b-985a-6a47c09369b9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
