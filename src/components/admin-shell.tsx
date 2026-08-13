"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, ClipboardCheck, LayoutDashboard, LogOut, Settings, ShieldCheck, UsersRound } from "lucide-react";
import { TempleMark } from "@/components/temple-mark";

const navigation = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/events", label: "Events", icon: CalendarDays },
  { href: "/admin/reviews", label: "Registrations", icon: UsersRound },
  { href: "/check-in", label: "Check-in", icon: ClipboardCheck },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-[#fff8f5] lg:grid lg:grid-cols-[256px_1fr]">
      <aside className="border-b border-[#dcc0c0] bg-[#fffdfb] px-5 py-5 lg:fixed lg:inset-y-0 lg:w-64 lg:border-r lg:border-b-0 lg:px-6">
        <TempleMark />
        <nav className="mt-7 flex gap-1 overflow-x-auto pb-1 lg:block lg:space-y-1">
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
            return <Link key={href} href={href} className={`inline-flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition lg:flex ${active ? "bg-[#f5ece7] text-[#5b0617] shadow-[inset_-3px_0_0_#7a1f2b]" : "text-[#564242] hover:bg-[#fbf2ed] hover:text-[#5b0617]"}`}><Icon size={19} strokeWidth={1.8} />{label}</Link>;
          })}
        </nav>
        <div className="mt-5 hidden border-t border-[#dcc0c0] pt-5 lg:block">
          <div className="flex items-center gap-3 px-2"><span className="grid size-8 place-items-center rounded-full bg-[#ffe08e] text-[#5b0617]"><ShieldCheck size={17} /></span><span className="text-sm"><b className="block">Admin User</b><span className="text-xs text-[#756363]">Staff access</span></span></div>
          <Link href="/" className="mt-4 inline-flex items-center gap-2 px-2 text-sm font-semibold text-[#564242] hover:text-[#5b0617]"><LogOut size={17} /> Exit portal</Link>
        </div>
      </aside>
      <div className="min-w-0 lg:col-start-2">{children}</div>
    </div>
  );
}
