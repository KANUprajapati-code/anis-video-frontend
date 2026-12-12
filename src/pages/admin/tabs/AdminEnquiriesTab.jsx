import React, { useEffect, useState, useCallback } from 'react';
import { CalendarCheck, Save } from 'lucide-react';
import { api, getAdminAuthHeaders } from '../../../utils/api';

const STATUSES = ['New', 'Contacted', 'Quoted', 'Booked', 'Completed', 'Archived'];
const BOOKING_STATUSES = ['Confirmed', 'In Progress', 'Completed', 'Cancelled'];

export default function AdminEnquiriesTab({ onStatsChange }) {
  const [enquiries, setEnquiries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('All');
  const [editing, setEditing] = useState({});
  const [msg, setMsg] = useState('');

  const loadData = useCallback(async () => {
    const headers = getAdminAuthHeaders();
    const [eRes, bRes] = await Promise.all([
      api.get('/admin/enquiries', { headers, params: { status: filter } }),
      api.get('/admin/bookings', { headers }),
    ]);
    setEnquiries(eRes.data.enquiries || []);
    setBookings(bRes.data.bookings || []);
  }, [filter]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSaveEnquiry = async (id) => {
    const patch = editing[id];
    if (!patch) return;
    await api.patch(`/admin/enquiries/${id}`, patch, { headers: getAdminAuthHeaders() });
    setMsg('Enquiry updated.');
    await loadData();
    onStatsChange?.();
  };

  const handleConvert = async (enq) => {
    await api.post(
      `/admin/enquiries/${enq._id}/convert`,
      { coupleNames: enq.fullName },
      { headers: getAdminAuthHeaders() }
    );
    setMsg(`Converted ${enq.fullName} into a Confirmed Booking.`);
    await loadData();
    onStatsChange?.();
  };

  const handleBookingStatus = async (id, status) => {
    await api.patch(`/admin/bookings/${id}`, { status }, { headers: getAdminAuthHeaders() });
    await loadData();
    onStatsChange?.();
  };

  return (
    <div className="space-y-8">
      {msg ? <div className="p-3 bg-[#171717] border border-[#D4B46A] text-xs text-[#D4B46A]">{msg}</div> : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-serif text-3xl text-[#F7F3E8]">Enquiry Management</h2>
        <div className="flex flex-wrap gap-2">
          {['All', ...STATUSES].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 text-xs border ${
                filter === s
                  ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                  : 'border-white/15 text-[#B6B0A5]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {enquiries.map((e) => {
          const draft = editing[e._id] || {
            status: e.status,
            internalNotes: e.internalNotes || '',
            followUpDate: e.followUpDate ? e.followUpDate.slice(0, 10) : '',
          };
          return (
            <div key={e._id} className="bg-[#171717] rajvadi-border p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-[#D4B46A] font-mono">{e.referenceCode}</p>
                  <h3 className="font-serif text-2xl text-white">{e.fullName}</h3>
                  <p className="text-xs text-[#B6B0A5] mt-1">
                    {e.phoneNumber} • {e.email} • {e.weddingLocation} •{' '}
                    {new Date(e.weddingDate).toLocaleDateString('en-IN')} ({e.numberOfEvents} events)
                  </p>
                  <p className="text-xs text-[#F7F3E8]/85 mt-2">
                    Services: {(e.requiredServices || []).join(', ')}
                  </p>
                  {e.additionalMessage ? (
                    <p className="text-xs text-[#B6B0A5] mt-1 italic">“{e.additionalMessage}”</p>
                  ) : null}
                </div>
                {e.conversionStatus !== 'Converted' ? (
                  <button
                    type="button"
                    onClick={() => handleConvert(e)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-wider font-semibold"
                  >
                    <CalendarCheck className="w-3.5 h-3.5" /> Convert to Booking
                  </button>
                ) : (
                  <span className="px-3 py-1 bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs">
                    Converted to Booking
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-3 border-t border-white/10">
                <select
                  value={draft.status}
                  onChange={(ev) =>
                    setEditing({ ...editing, [e._id]: { ...draft, status: ev.target.value } })
                  }
                  className="bg-[#0B0B0B] border border-white/15 px-3 py-2 text-xs text-white"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>

                <input
                  type="date"
                  value={draft.followUpDate}
                  onChange={(ev) =>
                    setEditing({ ...editing, [e._id]: { ...draft, followUpDate: ev.target.value } })
                  }
                  className="bg-[#0B0B0B] border border-white/15 px-3 py-2 text-xs text-white"
                />

                <input
                  type="text"
                  placeholder="Internal studio notes..."
                  value={draft.internalNotes}
                  onChange={(ev) =>
                    setEditing({ ...editing, [e._id]: { ...draft, internalNotes: ev.target.value } })
                  }
                  className="bg-[#0B0B0B] border border-white/15 px-3 py-2 text-xs text-white"
                />

                <button
                  type="button"
                  onClick={() => handleSaveEnquiry(e._id)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 border border-[#D4B46A] text-xs text-[#D4B46A] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
                >
                  <Save className="w-3.5 h-3.5" /> Save Changes
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Confirmed Bookings */}
      <div className="pt-6 border-t border-white/10">
        <h3 className="font-serif text-3xl text-[#F7F3E8] mb-4">Confirmed Bookings</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookings.map((b) => (
            <div key={b._id} className="bg-[#171717] rajvadi-border p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#D4B46A] font-mono">{b.bookingCode}</p>
                <p className="font-serif text-xl text-white">{b.coupleNames}</p>
                <p className="text-xs text-[#B6B0A5]">
                  {b.weddingLocation} • {new Date(b.weddingDate).toLocaleDateString('en-IN')}
                </p>
              </div>
              <select
                value={b.status}
                onChange={(ev) => handleBookingStatus(b._id, ev.target.value)}
                className="bg-[#0B0B0B] border border-white/15 px-3 py-2 text-xs text-white"
              >
                {BOOKING_STATUSES.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
