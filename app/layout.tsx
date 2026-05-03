import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PayPredict – Know Which Clients Will Pay Late",
  description: "Analyze client payment patterns and flag high-risk late payers before they cost you money."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b21c548a-d9aa-4689-b63e-eab4f156caf7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
