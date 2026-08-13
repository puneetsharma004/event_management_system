import Link from "next/link";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

async function checkInTicket(formData: FormData) {
  "use server";
  
  const ticketId = formData.get("ticketId") as string;
  if (!ticketId) return;

  try {
    await prisma.ticket.update({
      where: { id: ticketId },
      data: { checkedInAt: new Date() }
    });
    revalidatePath("/admin/scanner");
  } catch (error) {
    console.error("Error checking in ticket:", error);
  }
}

export default async function ScannerPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string; error?: string }>;
}) {
  const { success, error } = await searchParams;

  return (
    <div className="font-body-lg text-on-surface antialiased min-h-screen bg-surface flex flex-col items-center justify-center p-container-padding-mb md:p-container-padding-dt">
      <main className="w-full max-w-lg mx-auto flex flex-col gap-stack-lg items-center relative z-10 pt-12 md:pt-0">
        <div className="text-center flex flex-col items-center gap-stack-sm w-full">
          <Link href="/admin" className="self-start mb-4 text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center p-2 rounded-full hover:bg-surface-container">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mb-2 shadow-sm border border-secondary/20 relative">
            <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              qr_code_scanner
            </span>
          </div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-primary">Check-in Scanner</h1>
          <p className="font-body-sm text-on-surface-variant max-w-xs mx-auto">
            Scan QR code or enter Ticket ID manually to check-in attendees.
          </p>
        </div>

        <div className="w-full bg-surface-container-lowest rounded-xl p-8 shadow-[0px_4px_20px_rgba(122,31,43,0.04)] border border-secondary/10 flex flex-col">
          
          <div className="w-full aspect-video bg-inverse-surface rounded-lg mb-8 relative flex items-center justify-center overflow-hidden border-2 border-emerald-500/50">
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute inset-x-0 h-1 bg-emerald-500 opacity-50 shadow-[0_0_10px_2px_rgba(16,185,129,0.8)] animate-[scan_3s_linear_infinite]"></div>
            
            <div className="absolute inset-0 m-4 border-2 border-transparent">
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white/80 rounded-tl-lg"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white/80 rounded-tr-lg"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white/80 rounded-bl-lg"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white/80 rounded-br-lg"></div>
            </div>
            
            <p className="relative z-10 text-white/80 font-medium">Camera Feed (Simulated)</p>
          </div>

          <div className="flex items-center gap-4 my-4">
            <div className="h-px flex-1 bg-outline-variant/30"></div>
            <span className="font-label-caps text-label-caps text-on-surface-variant">OR ENTER ID</span>
            <div className="h-px flex-1 bg-outline-variant/30"></div>
          </div>

          <form action={checkInTicket} className="space-y-4">
            <Input 
              name="ticketId" 
              placeholder="e.g. cmr5j2k..." 
              required 
            />
            <Button variant="primary" type="submit" className="w-full">
              Check In
            </Button>
          </form>

          {success && (
            <div className="mt-4 p-4 bg-green-50 text-green-700 rounded-lg flex items-center gap-2">
              <span className="material-symbols-outlined">check_circle</span>
              <p>Successfully checked in!</p>
            </div>
          )}
        </div>
      </main>

      {/* Basic keyframes for scanner animation injected inline for simplicity */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scan {
          0% { top: 0%; }
          100% { top: 100%; }
        }
      `}} />
    </div>
  );
}
