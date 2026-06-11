import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "tripnote",
  description: "여행 플랜 공유 플랫폼",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
