import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import LightningCanvas from "@/components/LightningCanvas";
import { LanguageProvider } from "@/context/LanguageContext";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-title",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Nguyễn Lê Minh Phát | Lightning Portfolio",
  description: "Trang profile cá nhân của Nguyễn Lê Minh Phát - Full Stack Developer. Thiết kế độc đáo phong cách sấm sét điện tử và hiệu ứng tương tác canvas.",
  keywords: ["Nguyễn Lê Minh Phát", "Portfolio", "Full Stack Developer", "Next.js Portfolio", "UIT", "Khoa học Máy tính"],
  authors: [{ name: "Nguyễn Lê Minh Phát" }],
  openGraph: {
    title: "Nguyễn Lê Minh Phát | Lightning Portfolio",
    description: "Trang profile cá nhân phong cách sấm sét động cực đẹp.",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${spaceGrotesk.variable} ${inter.variable} bg-[#03030c]`}
    >
      <body className="bg-[#020208] text-[#f8f9fa] overflow-x-hidden leading-relaxed font-[var(--font-body)]">
        <LanguageProvider>
          {/* Background Grid & Vignette Overlay */}
          <div className="fixed inset-0 w-full h-full pointer-events-none z-1 bg-[linear-gradient(rgba(0,240,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,240,255,0.015)_1px,transparent_1px)] bg-[size:50px_50px]" />
          <div className="fixed inset-0 w-full h-full pointer-events-none z-2 bg-[radial-gradient(circle,transparent_40%,rgba(0,0,0,0.8)_100%)]" />

          {/* Interactive Lightning Canvas Background */}
          <LightningCanvas />

          {/* Main Content */}
          <div className="relative z-10">
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
