import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { EventCard } from "@/components/EventCard";
import { Button } from "@/components/ui/Button";

export default async function Home() {
  const events = await prisma.event.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { startAt: "asc" },
    take: 6,
  });

  return (
    <div className="font-body-lg text-on-surface antialiased pb-24 md:pb-0 min-h-screen flex flex-col">
      <header className="w-full sticky top-0 z-50 bg-surface-bright shadow-sm border-b border-secondary/30">
        <div className="flex items-center justify-between px-container-padding-mb md:px-container-padding-dt py-base max-w-7xl mx-auto">
          <div className="flex items-center gap-2 cursor-pointer active:scale-95 duration-200">
            <span className="material-symbols-outlined text-primary font-headline-lg-mobile" style={{ fontVariationSettings: "'FILL' 1" }}>temple_hindu</span>
            <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight font-extrabold hidden md:block">Mandir Seva</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-primary font-bold border-b-2 border-secondary hover:bg-primary-container/10 transition-colors px-2 py-1" href="/">Home</Link>
            <Link className="text-on-surface-variant hover:bg-primary-container/10 transition-colors px-2 py-1" href="#events">Events</Link>
          </nav>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center w-full px-container-padding-mb md:px-container-padding-dt py-stack-md gap-stack-lg max-w-7xl mx-auto">
        <section className="w-full grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="col-span-1 md:col-span-8 rounded-xl overflow-hidden relative shadow-[0px_4px_20px_rgba(122,31,43,0.04)] h-96 group">
            <div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBWXAsTvPbMcTvfvOG4fLoR2REdv87FO5HRrLjKy_F-6OZFVM10Oz_Hg6HpR8ET9EXJlY-JnQ_LWzpsFoWaPOzEN1peImJ4MtfzsuxiR55wmJ64vSi9JCdr23Lfv6T0d_UjiBYGi2X8mms0o54B7srKqANobqmfcHI5c-wAPOwlY3okXRE-8TUJhUhrSjv-7wSu04O0JeEpZ9eJsigCieIcTqM1KRL409HGo6atYsulzPYwOOGzybNaaw')" }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8">
              <div className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full w-fit mb-4 font-label-caps text-label-caps">
                <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                Upcoming Highlight
              </div>
              <h1 className="font-display-lg text-display-lg text-white mb-2">Temple Celebrations</h1>
              <p className="font-body-lg text-body-lg text-white/90 mb-6 max-w-2xl">Join us for an evening of devotional bhajans, cultural performances, and aarti.</p>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary">
                  Explore Events
                  <span className="material-symbols-outlined">arrow_forward</span>
                </Button>
              </div>
            </div>
          </div>
          <div className="col-span-1 md:col-span-4 flex flex-col gap-gutter">
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0px_4px_20px_rgba(122,31,43,0.04)] border border-secondary/10 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-title-md text-title-md text-primary mb-2">Today's Darshan</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">Temple is open for public viewing.</p>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-secondary/30 pb-2">
                  <span className="font-body-sm text-body-sm text-on-surface">Morning</span>
                  <span className="font-title-md text-title-md text-primary font-medium">06:00 AM - 12:00 PM</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-body-sm text-body-sm text-on-surface">Evening</span>
                  <span className="font-title-md text-title-md text-primary font-medium">04:00 PM - 09:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="events" className="w-full">
          <div className="flex justify-between items-end mb-stack-md border-b border-secondary/30 pb-4">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Upcoming Events</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {events.length > 0 ? (
              events.map((event) => (
                <EventCard key={event.id} event={event as any} />
              ))
            ) : (
              <p className="col-span-full text-center py-10 text-on-surface-variant">No events currently scheduled. Check back later.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
