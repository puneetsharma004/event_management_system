import Link from "next/link";
import { Menu, Ticket } from "lucide-react";
import { TempleMark } from "@/components/temple-mark";

export function PublicHeader() {
  return (
    <header className="border-b border-[#dcc0c0] bg-[#fff8f5]/95 px-5 py-3.5 backdrop-blur sm:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <Link href="/" aria-label="Temple Events home"><TempleMark compact /></Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-[#564242] sm:flex">
          <Link href="/" className="hover:text-[#5b0617]">Events</Link>
          <Link href="/tickets" className="inline-flex items-center gap-2 hover:text-[#5b0617]"><Ticket size={16} /> Find my ticket</Link>
          <Link href="/admin" className="rounded-lg bg-[#5b0617] px-4 py-2 text-white shadow-sm hover:bg-[#7a1f2b]">Admin portal</Link>
        </nav>
        <Link href="/tickets" className="grid size-10 place-items-center rounded-lg border border-[#dcc0c0] text-[#5b0617] sm:hidden" aria-label="Find my ticket"><Menu size={20} /></Link>
      </div>
    </header>
  );
}
