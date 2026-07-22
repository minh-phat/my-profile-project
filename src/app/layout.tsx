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
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      style={{ backgroundColor: "#03030c" }}
    >
      <body>
        <LanguageProvider>
          {/* Background Grid & Vignette Overlay */}
          <div className="grid-overlay" />
          <div className="vignette" />

          {/* Interactive Lightning Canvas Background */}
          <LightningCanvas />

          {/* Main Content */}
          <div style={{ position: "relative", zIndex: 10 }}>
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
