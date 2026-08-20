import "./globals.css";
import type { Metadata } from "next";
import AppBar from "@/src/components/AppBar";
import Footer from "@/src/components/Footer";
import { Exo } from "next/font/google";
import { Toaster } from "sonner";

const exo = Exo({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Dolphin Pay (D pay) — A New Way to Manage Your Digital Lifestyle",
  description:
    "Seamlessly control your finances and experiences with Dolphin Pay — a secure, elegant digital platform designed for your modern life.",
  keywords: [
    "dolphin pay",
    "dpay",
    "digital payments",
    "fintech",
    "digital wallet",
  ],
  authors: [{ name: "Dolphin Pay" }],
  openGraph: {
    title: "Dolphin Pay — A New Way to Manage Your Digital Lifestyle",
    description:
      "Seamlessly control your finances and experiences with a secure, elegant digital platform designed for your modern life.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Exo:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${exo.className} bg-gray-100`}>
        <AppBar />
        <div className="pt-[95px] lg:pt-[130px] bg-gray-100" />
        {children}
        <Toaster
          richColors
          toastOptions={{
            classNames: {
              error: "bg-[#FF4D4F] text-white border-none",
            },
          }}
        />
        <Footer />
      </body>
    </html>
  );
}
