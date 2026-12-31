import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { FloatingDonationShortcut } from "@/components/FloatingDonationShortcut";

export const metadata: Metadata = {
  title: {
    default: "DQRS — Department of Qur’an and Related Sciences",
    template: "%s | DQRS — DHDC",
  },
  description:
    "Official website of the Department of Qur’an and Related Sciences (DQRS), Darul Hidaya Da’wa College (DHDC), Manoor, Kerala, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const officialQrFilePath = path.join(
    process.cwd(),
    "public",
    "images",
    "donation",
    "gpay-qr.png"
  );
  const hasOfficialQrImage = fs.existsSync(officialQrFilePath);

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#0f1729] selection:bg-[#e7b008]/30 selection:text-[#0f1729]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
        <FloatingDonationShortcut hasOfficialQrImage={hasOfficialQrImage} />
      </body>
    </html>
  );
}
