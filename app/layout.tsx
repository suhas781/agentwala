import type { Metadata } from "next";
import { Inter, Nunito } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  title: "AgentWala — AI Agents for Indian Businesses",
  description:
    "Custom AI agents for Indian businesses. One-time setup, low monthly maintenance. WhatsApp bots, lead follow-up, appointment booking, and 17 more agents. Setup once. Run forever.",
  keywords:
    "AI agents India, WhatsApp bot India, AI automation agency, chatbot India, business automation India, AgentWala",
  authors: [{ name: "AgentWala" }],
  creator: "AgentWala",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://agentwala.in",
    title: "AgentWala — AI Agents for Indian Businesses",
    description: "Custom AI agents for Indian businesses. Setup once. Run forever.",
    siteName: "AgentWala",
  },
  twitter: {
    card: "summary_large_image",
    title: "AgentWala — AI Agents for Indian Businesses",
    description: "Custom AI agents for Indian businesses. Setup once. Run forever.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${nunito.variable} antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
