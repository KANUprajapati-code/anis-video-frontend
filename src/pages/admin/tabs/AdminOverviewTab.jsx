import React from 'react';
import { Inbox, Sparkles, CalendarCheck, Calendar, CheckCircle2, Lock } from 'lucide-react';

export default function AdminOverviewTab({ overview }) {
  const stats = overview?.stats || {};
  const cards = [
    { label: 'Total Enquiries', value: stats.totalEnquiries ?? 0, icon: Inbox },
    { label: 'New Enquiries', value: stats.newEnquiries ?? 0, icon: Sparkles },
    { label: 'Confirmed Bookings', value: stats.confirmedBookings ?? 0, icon: CalendarCheck },
    { label: 'Upcoming Weddings', value: stats.upcomingWeddings ?? 0, icon: Calendar },
    { label: 'Completed Projects', value: stats.completedProjects ?? 0, icon: CheckCircle2 },
    { label: 'Active Client Galleries', value: stats.activeClientGalleries ?? 0, icon: Lock },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="bg-[#171717] rajvadi-border p-6 flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#B6B0A5]">{c.label}</p>
                <p className="font-serif text-4xl text-[#F7F3E8] mt-2">{c.value}</p>
              </div>
              <Icon className="w-7 h-7 text-[#D4B46A]/80" strokeWidth={1.4} />
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#171717] rajvadi-border p-6">
          <h3 className="font-serif text-2xl text-[#F7F3E8] mb-4">Recent Enquiries</h3>
          {overview?.recentEnquiries?.length ? (
            <div className="space-y-3">
              {overview.recentEnquiries.map((e) => (
                <div key={e._id} className="p-3 bg-[#0B0B0B] border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white font-medium">{e.fullName}</p>
                    <p className="text-xs text-[#B6B0A5]">
                      {e.weddingLocation} • {new Date(e.weddingDate).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 text-[10px] uppercase tracking-wider border border-[#D4B46A]/40 text-[#D4B46A]">
                    {e.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#B6B0A5]">No enquiries received yet.</p>
          )}
        </div>

        <div className="bg-[#171717] rajvadi-border p-6">
          <h3 className="font-serif text-2xl text-[#F7F3E8] mb-4">Upcoming Weddings</h3>
          {overview?.upcomingBookings?.length ? (
            <div className="space-y-3">
              {overview.upcomingBookings.map((b) => (
                <div key={b._id} className="p-3 bg-[#0B0B0B] border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white font-medium">{b.coupleNames}</p>
                    <p className="text-xs text-[#B6B0A5]">
                      {b.weddingLocation} • {new Date(b.weddingDate).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 text-[10px] uppercase tracking-wider bg-[#D4B46A] text-[#0B0B0B] font-semibold">
                    {b.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#B6B0A5]">No upcoming confirmed bookings yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
