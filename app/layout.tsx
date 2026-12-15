import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kyoto Student Hub",
  description: "京都留学生择校与生活指南",
  icons: {
    icon: "/kst-logo.png",
    shortcut: "/kst-logo.png",
    apple: "/kst-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
