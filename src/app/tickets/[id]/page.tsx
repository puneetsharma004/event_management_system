import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { TicketQR } from "@/components/ticket-qr";
import { Button } from "@/components/ui/Button";

export default async function TicketPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const ticket = await prisma.ticket.findUnique({
    where: { id },
    include: {
      registration: {
        include: { event: true }
      }
    }
  });

  if (!ticket) {
    notFound();
  }

  const { registration } = ticket;
  const { event } = registration;

  const startDate = new Date(event.startAt);
  const formattedDate = startDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  
  const endDate = new Date(event.endAt);
  const formattedTimeRange = `${startDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit"
  })} - ${endDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit"
  })}`;

  const attendees = registration.answers && (registration.answers as any).attendees ? (registration.answers as any).attendees : 1;

  return (
    <div className="font-body-lg text-on-surface antialiased min-h-screen flex flex-col bg-surface-container-low p-container-padding-mb md:p-container-padding-dt items-center justify-center">
      <main className="w-full max-w-lg mx-auto flex flex-col gap-stack-lg items-center relative z-10 pt-12 md:pt-0">
        <div className="text-center flex flex-col items-center gap-stack-sm w-full">
          <div className="w-16 h-16 rounded-full bg-surface-container-lowest flex items-center justify-center mb-2 shadow-sm border border-secondary/20 relative">
            <span className="material-symbols-outlined text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
              local_florist
            </span>
            <div className="absolute inset-0 rounded-full border border-secondary/30 scale-110 opacity-50"></div>
            <div className="absolute inset-0 rounded-full border border-secondary/20 scale-125 opacity-20"></div>
          </div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-primary">Booking Confirmed</h1>
          <p className="font-body-sm text-on-surface-variant max-w-xs mx-auto">
            Your reservation for the {event.name} is successful. May the divine blessings be with you.
          </p>
        </div>

        <div className="ticket-shape w-full ticket-bg-pattern flex flex-col">
          <div className="p-stack-md flex flex-col items-center justify-center relative pb-12">
            <div className="w-48 h-48 bg-surface-bright rounded-lg border border-secondary/20 flex items-center justify-center shadow-sm p-4 mb-4">
              <TicketQR data={ticket.id} />
            </div>
            <div className="font-label-caps text-on-surface-variant flex items-center gap-2 uppercase">
              <span className="material-symbols-outlined text-[16px]">confirmation_number</span>
              BOOKING ID: {registration.referenceCode}
            </div>
          </div>

          <div className="relative w-full">
            <div className="ticket-notch-left"></div>
            <div className="ticket-divider"></div>
            <div className="ticket-notch-right"></div>
          </div>

          <div className="p-stack-md flex flex-col gap-stack-sm pt-8">
            <div className="flex flex-col mb-2">
              <span className="font-label-caps text-on-surface-variant mb-1 uppercase">Event</span>
              <h2 className="font-title-md text-primary font-semibold">{event.name}</h2>
            </div>
            <div className="grid grid-cols-2 gap-gutter">
              <div className="flex flex-col">
                <span className="font-label-caps text-on-surface-variant mb-1 flex items-center gap-1 uppercase"><span className="material-symbols-outlined text-[14px]">calendar_today</span> Date</span>
                <span className="font-body-lg text-on-surface font-medium">{formattedDate}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-caps text-on-surface-variant mb-1 flex items-center gap-1 uppercase"><span className="material-symbols-outlined text-[14px]">schedule</span> Time</span>
                <span className="font-body-lg text-on-surface font-medium">{formattedTimeRange}</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-label-caps text-on-surface-variant mb-1 flex items-center gap-1 uppercase"><span className="material-symbols-outlined text-[14px]">person</span> Devotee Name</span>
              <span className="font-body-lg text-on-surface font-medium">{registration.fullName}</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-caps text-on-surface-variant mb-1 flex items-center gap-1 uppercase"><span className="material-symbols-outlined text-[14px]">location_on</span> Location</span>
              <span className="font-body-lg text-on-surface font-medium">{event.venueName}, {event.venueAddress}</span>
            </div>
            <div className="mt-4 pt-4 border-t border-secondary/10 flex justify-between items-center">
              <span className="font-label-caps text-on-surface-variant uppercase">Admit</span>
              <span className="font-title-md text-primary font-bold bg-surface-container px-3 py-1 rounded-md">{attendees} Person{attendees > 1 ? 's' : ''}</span>
            </div>
          </div>
        </div>

        <div className="w-full flex flex-col gap-stack-sm">
          <Link href="/" className="w-full">
            <Button variant="primary" className="w-full">
              <span className="material-symbols-outlined">home</span>
              Return Home
            </Button>
          </Link>
        </div>

        <div className="h-8 md:hidden"></div>
      </main>
    </div>
  );
}
