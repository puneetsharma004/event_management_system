import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/Button";

export default async function AdminDashboard() {
  const eventsCount = await prisma.event.count();
  const upcomingEventsCount = await prisma.event.count({
    where: { startAt: { gte: new Date() } }
  });
  const registrationsCount = await prisma.registration.count();
  const checkinsCount = await prisma.ticket.count({
    where: { checkedInAt: { not: null } }
  });

  const recentEvents = await prisma.event.findMany({
    orderBy: { startAt: "desc" },
    take: 5,
    include: {
      _count: {
        select: { registrations: true }
      }
    }
  });

  return (
    <div className="font-body-lg text-on-surface antialiased min-h-screen bg-surface-container-low flex">
      {/* Sidebar - Desktop Only */}
      <nav className="hidden md:flex flex-col bg-surface-container h-screen w-64 pt-8 border-r border-outline-variant/30 fixed z-40">
        <div className="px-6 pb-8">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary tracking-tight">Sri Administration</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant">Event Management</p>
        </div>
        <div className="flex-1 flex flex-col space-y-2 px-4">
          <Link href="/admin" className="bg-primary/5 text-primary font-semibold border-r-4 border-secondary group flex items-center space-x-3 py-3 px-6 rounded-lg">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
            <span className="font-body-lg text-body-lg">Dashboard</span>
          </Link>
          <Link href="/admin/scanner" className="text-on-surface-variant hover:bg-surface-variant hover:text-on-surface group flex items-center space-x-3 py-3 px-6 rounded-lg transition-all">
            <span className="material-symbols-outlined">qr_code_scanner</span>
            <span className="font-body-lg text-body-lg">Check-in Scanner</span>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="w-full md:ml-64 p-6 md:p-8 max-w-7xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-stack-lg gap-4">
          <div>
            <h1 className="font-display-lg text-display-lg text-on-surface">Overview</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-2">Welcome back to the administration portal.</p>
          </div>
          <Link href="/admin/events/new">
            <Button variant="primary">
              <span className="material-symbols-outlined text-sm">add</span> New Event
            </Button>
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter mb-stack-lg">
          {/* Card 1 */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/20 hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-surface-container rounded-lg text-primary">
                <span className="material-symbols-outlined">event_note</span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-1">Total Events</p>
            <p className="font-headline-lg text-headline-lg text-on-surface">{eventsCount}</p>
          </div>
          {/* Card 2 */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/20 hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
                <span className="material-symbols-outlined">upcoming</span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-1">Upcoming Events</p>
            <p className="font-headline-lg text-headline-lg text-on-surface">{upcomingEventsCount}</p>
          </div>
          {/* Card 3 */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/20 hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-surface-container rounded-lg text-primary">
                <span className="material-symbols-outlined">group_add</span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-1">Total Registrations</p>
            <p className="font-headline-lg text-headline-lg text-on-surface">{registrationsCount}</p>
          </div>
          {/* Card 4 */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/20 hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 bg-secondary/10 rounded-lg text-secondary">
                <span className="material-symbols-outlined">how_to_reg</span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-1">Total Check-ins</p>
            <p className="font-headline-lg text-headline-lg text-on-surface">{checkinsCount}</p>
          </div>
        </div>

        {/* Recent Events Section */}
        <section className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/20 overflow-hidden">
          <div className="p-6 border-b border-secondary/20 flex justify-between items-center">
            <h3 className="font-title-md text-title-md text-on-surface">Recent Events</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface/50 border-b border-secondary/20 text-on-surface-variant font-label-caps text-label-caps uppercase tracking-wider">
                  <th className="p-4 font-medium">Event Name</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Registrations</th>
                  <th className="p-4 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-secondary/10">
                {recentEvents.map((event) => (
                  <tr key={event.id} className="hover:bg-surface-variant/30 transition-colors">
                    <td className="p-4 font-medium">{event.name}</td>
                    <td className="p-4 text-on-surface-variant">{new Date(event.startAt).toLocaleDateString()}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        event.status === "PUBLISHED" ? "bg-green-100 text-green-800" :
                        event.status === "DRAFT" ? "bg-gray-100 text-gray-800" :
                        "bg-yellow-100 text-yellow-800"
                      }`}>
                        {event.status}
                      </span>
                    </td>
                    <td className="p-4">{event._count.registrations}</td>
                    <td className="p-4 text-right">
                      <Link href={`/events/${event.slug}`} className="text-primary hover:underline text-sm font-medium">View</Link>
                    </td>
                  </tr>
                ))}
                {recentEvents.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-on-surface-variant">No events found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
