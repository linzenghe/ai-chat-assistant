"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

const NAV_LINKS = [
  { label: "首页", href: "#hero" },
  { label: "场景", href: "#scenarios" },
  { label: "案例", href: "#cases" },
  { label: "特色", href: "#features" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-border/50 bg-background/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <a href="#hero" className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="HighEQ Logo" width={36} height={36} className="rounded-lg" style={{ width: "36px", height: "auto" }} />
          <span className="bg-gradient-to-r from-[#a497ff] to-[#4e3afd] bg-clip-text text-xl font-bold leading-normal text-transparent">
            {"HighEQ"}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button asChild>
            <a href="/chat">{"开始使用"}</a>
          </Button>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon"><Menu className="h-5 w-5" /></Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-64 bg-background">
            <div className="flex flex-col gap-6 pt-8">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="text-base font-medium text-foreground">
                  {l.label}
                </a>
              ))}
              <Button asChild className="w-full">
                <a href="/chat" onClick={() => setMobileOpen(false)}>{"开始使用"}</a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
