import Image from "next/image"

const links = [
  { label: "定价", href: "#" },
  { label: "使用须知", href: "#" },
  { label: "用户协议", href: "#" },
  { label: "隐私政策", href: "#" },
  { label: "数据处理协议", href: "#" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-12 md:flex-row md:items-start md:justify-between md:px-6">
        <div className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="HighEQ Logo" width={28} height={28} className="rounded-lg" style={{ width: "28px", height: "auto" }} />
          <span className="bg-gradient-to-r from-[#a497ff] to-[#4e3afd] bg-clip-text text-lg font-bold leading-normal text-transparent">
            {"HighEQ"}
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{l.label}</a>
          ))}
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        {"© 2026 High-EQ AI. All rights reserved."}
      </div>
    </footer>
  )
}
