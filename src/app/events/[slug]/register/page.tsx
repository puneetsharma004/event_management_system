import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { RegistrationForm } from "@/components/registration-form";

export default async function RegisterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const event = await prisma.event.findUnique({
    where: { slug }
  });

  if (!event) {
    notFound();
  }

  const startDate = new Date(event.startAt);
  const formattedDate = startDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="font-body-lg text-on-surface antialiased min-h-screen flex flex-col bg-surface-container-low">
      <header className="w-full sticky top-0 z-50 bg-surface-bright shadow-sm border-b border-secondary/30">
        <div className="flex items-center justify-between px-container-padding-mb md:px-container-padding-dt py-base max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2 cursor-pointer active:scale-95 duration-200">
            <span className="material-symbols-outlined text-primary font-headline-lg-mobile" style={{ fontVariationSettings: "'FILL' 1" }}>temple_hindu</span>
            <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight font-extrabold hidden md:block">Mandir Seva</span>
          </Link>
          <Link href={`/events/${slug}`} className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            Back to Event
          </Link>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center w-full px-container-padding-mb md:px-container-padding-dt py-stack-lg max-w-7xl mx-auto">
        <div className="w-full max-w-2xl bg-surface-container-lowest rounded-xl shadow-[0px_4px_20px_rgba(122,31,43,0.04)] border border-secondary/10 overflow-hidden">
          <div className="bg-primary/5 p-6 border-b border-secondary/20">
            <h1 className="font-headline-lg text-headline-lg text-on-surface mb-2 tracking-tight">Event Registration</h1>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-on-surface-variant">
              <span className="font-title-md text-title-md font-medium text-primary">{event.name}</span>
              <span className="hidden sm:inline text-secondary/30">•</span>
              <span className="flex items-center gap-1.5 font-body-sm text-body-sm">
                <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                {formattedDate}
              </span>
            </div>
          </div>
          
          <div className="p-6 md:p-8">
            <RegistrationForm event={event as any} />
          </div>
        </div>
      </main>
    </div>
  );
}
