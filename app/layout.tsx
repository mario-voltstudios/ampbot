import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AmpBot — Amplify Your Team with AI",
  description:
    "AmpBot deploys intelligent AI bots that supercharge your team. Automate workflows, engage customers, and scale without limits. A Volt Studios product.",
  keywords: ["AI bots", "AI automation", "team productivity", "AmpBot", "Volt Studios", "AI as a service"],
  openGraph: {
    title: "AmpBot — Amplify Your Team with AI",
    description: "AI bots that amplify your business. Deploy intelligent automation in minutes.",
    url: "https://ampbot.io",
    siteName: "AmpBot",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AmpBot — Amplify Your Team with AI",
    description: "AI bots that amplify your business. Deploy intelligent automation in minutes.",
  },
  icons: {
    icon: "/logo-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
