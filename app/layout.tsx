import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Noto_Sans_SC } from "next/font/google"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const _noto = Noto_Sans_SC({ subsets: ["latin"], variable: "--font-noto", weight: ["400", "500", "600", "700"] })

export const metadata: Metadata = {
  title: "HighEQ - 高情商回复助手",
  description: "帮你在情侣、职场、客户沟通等真实场景中，快速生成得体、有温度、不翻车的回复",
}

export const viewport: Viewport = {
  themeColor: "#dbdcff",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
