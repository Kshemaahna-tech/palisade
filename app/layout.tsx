import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Palisade — AI-Native Security OS",
  description:
    "Kernel-enforced zero-trust, AI policy engine, and federated on-device learning.",
  openGraph: {
    title: "Palisade — AI-Native Security OS",
    description: "The OS layer across critical tech infrastructure is unclaimed. We are claiming it.",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
