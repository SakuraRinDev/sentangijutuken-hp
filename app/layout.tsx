import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "日本最大級のAIコミュニティ | Sakura Rin",
  description: "6,000人超のメンバーと月間3,000件以上のやり取り。毎月のオフラインイベント、ラジオなどから生まれる最新のAI情報・知見を共有しています。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
