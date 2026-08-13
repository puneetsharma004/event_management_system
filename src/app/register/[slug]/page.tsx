import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { PublicHeader } from "@/components/public-header";
import { RegistrationForm } from "@/components/registration-form";
import { demoEvents } from "@/lib/events";

export default async function RegisterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const event = demoEvents[slug]; if (!event) notFound();
  return <main className="app-shell min-h-screen"><PublicHeader /><div className="mx-auto max-w-2xl px-5 py-8 sm:px-8 sm:py-12"><Link href={`/events/${slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#7a1f2b]"><ArrowLeft size={16} /> Event details</Link><div className="mt-7"><p className="text-xs font-bold uppercase tracking-[.16em] text-[#755b00]">Event registration</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">{event.name}</h1><div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#564242]"><span className="inline-flex items-center gap-2"><CalendarDays size={16} className="text-[#755b00]" />{event.startAt}</span><span className="inline-flex items-center gap-2"><MapPin size={16} className="text-[#755b00]" />{event.venueName}</span></div></div><div className="mt-8"><RegistrationForm event={event} /></div></div></main>;
}
