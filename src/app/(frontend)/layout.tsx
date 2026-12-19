import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "車買取一括査定 | 最大10社から無料見積もり",
  description: "あなたの愛車を最大10社の買取業者が無料で査定。簡単60秒入力で最高額がわかる！",
};

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0, fontFamily: "Hiragino Sans, Noto Sans JP, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
