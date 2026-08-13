export type PublicEvent = {
  slug: string; name: string; startAt: string; endAt: string; venueName: string; venueAddress: string;
  priceInRupees: number; slotsRemaining: number; description: string; upiVpa: string; payeeName: string;
};

export const demoEvents: Record<string, PublicEvent> = {
  "janmashtami-mahotsav": { slug: "janmashtami-mahotsav", name: "Janmashtami Mahotsav", startAt: "19 August 2026, 6:00 PM", endAt: "10:00 PM", venueName: "Sri Radha Govind Mandir", venueAddress: "Temple Road, Vrindavan", priceInRupees: 151, slotsRemaining: 84, upiVpa: "temple@upi", payeeName: "Sri Radha Govind Mandir", description: "An evening of kirtan, darshan, celebration and prasadam." },
  "sunday-satsang": { slug: "sunday-satsang", name: "Sunday Satsang & Prasadam", startAt: "23 August 2026, 9:30 AM", endAt: "1:00 PM", venueName: "Temple Prayer Hall", venueAddress: "Temple Road, Vrindavan", priceInRupees: 0, slotsRemaining: 40, upiVpa: "", payeeName: "", description: "A morning satsang followed by community prasadam." },
};
