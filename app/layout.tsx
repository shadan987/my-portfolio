import type { Metadata } from "next";
import ChatWidget from "./components/ChatWidget";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shadan-saifi.vercel.app"),
  title: "Shadan Saifi | Web Developer & AI Chatbot Builder for Businesses",
  description:
    "I build fast websites and AI chatbots for businesses, so your customers get quick answers. Try the live Brew Bloom chatbot demo.",
  openGraph: {
    title: "Shadan Saifi | Web Developer & AI Chatbot Builder",
    description:
      "I build fast websites and AI chatbots for businesses, so your customers get quick answers. Try the live Brew Bloom chatbot demo.",
    url: "/",
    siteName: "Shadan Saifi",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shadan Saifi portfolio preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shadan Saifi | Web Developer & AI Chatbot Builder",
        description:
      "I build fast websites and AI chatbots for businesses, so your customers get quick answers. Try the live Brew Bloom chatbot demo.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
  {children}
  <ChatWidget />
</body>
    </html>
  );
}
