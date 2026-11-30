import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Rifat Hossain — Webflow Developer & Frontend Engineer",
  description:
    "Webflow Developer & Frontend Engineer specializing in high-performance websites, CMS architecture, custom interactions, and third-party integrations.",
  openGraph: {
    title: "Rifat Hossain — Webflow Developer & Frontend Engineer",
    description: "Building high-performing websites that drive results.",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
