import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/Button";

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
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
  
  const endDate = new Date(event.endAt);
  const formattedTimeEnd = endDate.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit"
  });

  const isFree = event.priceInRupees === 0;

  return (
    <div className="font-body-lg text-on-surface antialiased min-h-screen flex flex-col bg-surface-container-low">
      <header className="w-full sticky top-0 z-50 bg-surface-bright shadow-sm border-b border-secondary/30">
        <div className="flex items-center justify-between px-container-padding-mb md:px-container-padding-dt py-base max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2 cursor-pointer active:scale-95 duration-200">
            <span className="material-symbols-outlined text-primary font-headline-lg-mobile" style={{ fontVariationSettings: "'FILL' 1" }}>temple_hindu</span>
            <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight font-extrabold hidden md:block">Mandir Seva</span>
          </Link>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center w-full max-w-7xl mx-auto">
        {event.bannerUrl ? (
          <div 
            className="w-full h-64 md:h-96 bg-cover bg-center" 
            style={{ backgroundImage: `url('${event.bannerUrl}')` }}
          />
        ) : (
          <div className="w-full h-48 md:h-64 bg-primary-container/20 flex items-center justify-center">
            <span className="material-symbols-outlined text-6xl text-primary/30">image</span>
          </div>
        )}

        <div className="w-full px-container-padding-mb md:px-container-padding-dt py-stack-md flex flex-col md:flex-row gap-stack-lg -mt-16 md:-mt-24 relative z-10">
          <div className="flex-grow bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-[0px_4px_20px_rgba(122,31,43,0.04)] border border-secondary/10">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-[#fefce8] text-secondary border border-secondary/20 px-3 py-1 rounded-full font-label-caps text-label-caps tracking-wider">
                {isFree ? "Free Entry" : `₹${event.priceInRupees} / Person`}
              </span>
            </div>
            
            <h1 className="font-display-lg text-headline-lg md:text-display-lg text-on-surface mb-6 leading-tight">
              {event.name}
            </h1>
            
            <div className="prose prose-on-surface max-w-none font-body-lg text-body-lg text-on-surface-variant mb-8 whitespace-pre-line">
              {event.description}
            </div>
          </div>

          <div className="w-full md:w-80 flex-shrink-0 flex flex-col gap-gutter">
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-secondary/10">
              <h3 className="font-title-md text-title-md text-on-surface mb-4 border-b border-secondary/20 pb-2">Event Details</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">calendar_month</span>
                  <div>
                    <p className="font-body-sm text-body-sm font-medium text-on-surface">Date & Time</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{formattedDate} - {formattedTimeEnd}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">location_on</span>
                  <div>
                    <p className="font-body-sm text-body-sm font-medium text-on-surface">{event.venueName}</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{event.venueAddress}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-1">group</span>
                  <div>
                    <p className="font-body-sm text-body-sm font-medium text-on-surface">Availability</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{event.slotsRemaining} spots remaining</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-secondary/20">
                <Link href={`/events/${event.slug}/register`} className="w-full">
                  <Button variant="primary" className="w-full">
                    Register Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
