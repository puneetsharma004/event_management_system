import { Flower2 } from "lucide-react";

export function TempleMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[#5b0617]">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f5ece7] text-[#7a1f2b]">
        <Flower2 size={20} strokeWidth={1.7} aria-hidden />
      </span>
      {!compact && <span><span className="block text-lg font-semibold leading-5 tracking-tight">Temple Admin</span><span className="mt-0.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-[#755b00]">Event management</span></span>}
    </span>
  );
}
