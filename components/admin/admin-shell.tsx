"use client"

import { AdminAuthProvider, useAdminAuth } from "@/lib/admin-auth"
import { AdminSidebar } from "./admin-sidebar"
import { AdminLogin } from "./admin-login"
import type { ReactNode } from "react"

function AdminGuard({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAdminAuth()
  if (!isAuthenticated) return <AdminLogin />
  return (
    <div className="flex h-dvh bg-background">
      <AdminSidebar />
      <main className="flex-1 overflow-auto p-4 pl-14 md:p-8 md:pl-8">
        {children}
      </main>
    </div>
  )
}

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <AdminAuthProvider>
      <AdminGuard>{children}</AdminGuard>
    </AdminAuthProvider>
  )
}
