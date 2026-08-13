import React from "react";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import Image from "next/image";
import { Event } from "@/generated/prisma/client";

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  // Format dates nicely
  const startDate = new Date(event.startAt);
  const formattedDate = startDate.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  const isFree = event.priceInRupees === 0;

  return (
    <Link href={`/events/${event.slug}`} className="block h-full">
      <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(122,31,43,0.04)] border border-secondary/10 flex flex-col group hover:shadow-md transition-shadow h-full">
        <div className="h-48 w-full relative overflow-hidden bg-surface-container">
          {event.bannerUrl ? (
            <div
              className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url('${event.bannerUrl}')` }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-outline/30">
              <span className="material-symbols-outlined text-4xl">image</span>
            </div>
          )}
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-[#fefce8] text-secondary border border-secondary/20 px-2 py-0.5 rounded font-label-caps text-label-caps">
              {isFree ? "Free Entry" : `₹${event.priceInRupees}`}
            </span>
          </div>
          <h3 className="font-title-md text-title-md text-on-surface mb-2 line-clamp-2">
            {event.name}
          </h3>
          <div className="space-y-2 mb-6 flex-grow">
            <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
              <span className="material-symbols-outlined text-[18px]">event</span>
              <span className="line-clamp-1">{formattedDate}</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              <span className="line-clamp-1">{event.venueName}</span>
            </div>
          </div>
          <div className="mt-auto pt-4 border-t border-secondary/10">
            <span className="text-primary font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
              View Details <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
