import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IELTS 在线备考 - 听力·口语·写作",
  description: "免费雅思备考练习平台，包含听力、口语、写作三大模块的模拟练习",
  keywords: "IELTS, 雅思, 雅思听力, 雅思口语, 雅思写作, 雅思备考",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-slate-200 bg-white/80 backdrop-blur-sm mt-auto">
          <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm text-slate-500">
            <p>IELTS 在线备考平台 &copy; {new Date().getFullYear()} &mdash; 免费雅思练习资源</p>
            <p className="mt-1 text-xs text-slate-400">本网站仅供学习用途，所有练习内容为示例参考</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
