import React from "react"
import { AdminShell } from "@/components/admin/admin-shell"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "HighEQ Admin",
  description: "HighEQ 后台管理系统",
  robots: { index: false, follow: false },
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>
}
