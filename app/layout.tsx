import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Axion Studio — Independent design. Lasting impact.",
  description:
    "An independent digital design studio. Strategy, brand identities and websites for brands ready to define their category.",
  openGraph: {
    title: "Axion Studio",
    description:
      "Strategy-led creatives. Digital experiences with a point of view.",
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
