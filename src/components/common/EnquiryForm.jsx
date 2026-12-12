import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { api } from '../../utils/api';
import { useSiteData } from '../../context/SiteContext';
import { trackConversion } from '../../utils/analytics';

const SERVICE_OPTIONS = [
  'Traditional Wedding Photography',
  'Candid Wedding Photography',
  'Cinematic Wedding Films',
  'Pre-Wedding Photography',
  'Engagement Photography',
  'Haldi & Mehndi Photography',
  'Reception Photography',
  'Drone Wedding Coverage',
  'Wedding Albums & Prints',
  'Destination Wedding Photography',
];

const EVENT_TYPES = [
  'Gujarati Traditional Wedding',
  'Destination Wedding',
  'Pre-Wedding Shoot',
  'Engagement / Gol Dhana',
  'Haldi & Mehndi Celebration',
  'Reception',
  'Custom Multi-Event Celebration',
];

const BUDGET_RANGES = [
  'Share Custom Quotation After Discussion',
  'Flexible Based on Deliverables',
  'Essential Coverage Tier',
  'Premium Multi-Event Tier',
  'Luxury / Destination Tier',
];

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  phoneNumber: z.string().trim().min(7, 'Please enter a valid phone/WhatsApp number'),
  email: z.string().trim().email('Please enter a valid email address'),
  weddingDate: z.string().min(1, 'Please choose your wedding or shoot date'),
  weddingLocation: z.string().trim().min(2, 'Please enter the wedding city/venue'),
  eventType: z.string().min(2, 'Please select an event type'),
  numberOfEvents: z.coerce.number().int().min(1, 'Minimum 1 event').max(20),
  requiredServices: z.array(z.string()).min(1, 'Select at least one required service'),
  estimatedBudget: z.string().optional(),
  additionalMessage: z.string().max(2500).optional(),
});

export default function EnquiryForm({
  defaultServices = [],
  defaultMessage = '',
  source = 'contact_form',
}) {
  const { settings } = useSiteData();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      email: '',
      weddingDate: '',
      weddingLocation: '',
      eventType: 'Gujarati Traditional Wedding',
      numberOfEvents: 3,
      requiredServices: defaultServices.length
        ? defaultServices
        : ['Traditional Wedding Photography', 'Candid Wedding Photography'],
      estimatedBudget: 'Share Custom Quotation After Discussion',
      additionalMessage: defaultMessage,
    },
  });

  const selectedServices = watch('requiredServices') || [];

  const toggleService = (serviceName) => {
    const next = selectedServices.includes(serviceName)
      ? selectedServices.filter((s) => s !== serviceName)
      : [...selectedServices, serviceName];
    setValue('requiredServices', next, { shouldValidate: true });
  };

  const onSubmit = async (values) => {
    setSubmitting(true);
    setServerError('');
    try {
      const { data } = await api.post('/public/enquiries', { ...values, source });
      setConfirmation(data);
      trackConversion('EnquirySubmitted', {
        eventType: values.eventType,
        location: values.weddingLocation,
      });
      reset();
    } catch (err) {
      setServerError(err.response?.data?.message || 'Unable to submit enquiry right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    const whatsappClean = (settings?.contact?.whatsappNumber || '').replace(/[^0-9]/g, '');
    const waUrl =
      confirmation.whatsappUrl ||
      (whatsappClean ? `https://wa.me/${whatsappClean}?text=${encodeURIComponent(confirmation.whatsappMessage)}` : '');

    return (
      <div className="bg-[#171717] rajvadi-border p-8 sm:p-10 text-center space-y-5">
        <CheckCircle2 className="w-12 h-12 text-[#D4B46A] mx-auto" strokeWidth={1.5} />
        <h3 className="font-serif text-3xl text-[#F7F3E8]">Booking Enquiry Confirmed</h3>
        <p className="text-sm text-[#B6B0A5] max-w-lg mx-auto">
          Thank you, <span className="text-white font-medium">{confirmation.enquiry?.fullName}</span>. Your reference
          code is <span className="text-[#D4B46A] font-semibold">{confirmation.enquiry?.referenceCode}</span>. Our
          team will connect with you shortly to craft your custom Gujarati wedding coverage proposal.
        </p>

        <div className="bg-[#0B0B0B] border border-white/10 p-4 text-left text-xs text-[#B6B0A5] whitespace-pre-line font-mono max-w-lg mx-auto">
          {confirmation.whatsappMessage}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          {waUrl ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackConversion('WhatsAppEnquiryClick', { source: 'post_submit' })}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#F7F3E8] transition"
            >
              <MessageCircle className="w-4 h-4" /> Send Details on WhatsApp
            </a>
          ) : (
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(confirmation.whatsappMessage)}
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#D4B46A] text-[#D4B46A] text-xs uppercase tracking-[0.2em] hover:bg-[#D4B46A] hover:text-[#0B0B0B] transition"
            >
              Copy WhatsApp Summary
            </button>
          )}
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="px-6 py-3 border border-white/20 text-xs uppercase tracking-[0.2em] text-white hover:border-[#D4B46A] transition"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-[#171717] rajvadi-border p-6 sm:p-10 space-y-6">
      {serverError ? (
        <div className="p-3 bg-red-950/60 border border-red-500/40 text-red-200 text-sm">{serverError}</div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
            Full Name *
          </label>
          <input
            {...register('fullName')}
            placeholder="e.g., Jaymin & Himanshi"
            className="w-full bg-[#0B0B0B] border border-white/15 px-4 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
          />
          {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName.message}</p>}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
            Phone / WhatsApp Number *
          </label>
          <input
            {...register('phoneNumber')}
            placeholder="+91 98XXX XXXXX"
            className="w-full bg-[#0B0B0B] border border-white/15 px-4 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
          />
          {errors.phoneNumber && <p className="text-xs text-red-400 mt-1">{errors.phoneNumber.message}</p>}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
            Email Address *
          </label>
          <input
            type="email"
            {...register('email')}
            placeholder="you@example.com"
            className="w-full bg-[#0B0B0B] border border-white/15 px-4 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
          />
          {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
            Wedding / Shoot Date *
          </label>
          <input
            type="date"
            {...register('weddingDate')}
            className="w-full bg-[#0B0B0B] border border-white/15 px-4 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
          />
          {errors.weddingDate && <p className="text-xs text-red-400 mt-1">{errors.weddingDate.message}</p>}
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
            Wedding Location (City / Venue) *
          </label>
          <input
            {...register('weddingLocation')}
            placeholder="Ahmedabad, Kutch, Vadodara, Udaipur..."
            className="w-full bg-[#0B0B0B] border border-white/15 px-4 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
          />
          {errors.weddingLocation && <p className="text-xs text-red-400 mt-1">{errors.weddingLocation.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
              Event Type *
            </label>
            <select
              {...register('eventType')}
              className="w-full bg-[#0B0B0B] border border-white/15 px-3 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
            >
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
              No. of Events *
            </label>
            <input
              type="number"
              min="1"
              max="20"
              {...register('numberOfEvents')}
              className="w-full bg-[#0B0B0B] border border-white/15 px-4 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-3">
          Required Services *
        </label>
        <div className="flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((service) => {
            const active = selectedServices.includes(service);
            return (
              <button
                key={service}
                type="button"
                onClick={() => toggleService(service)}
                className={`px-3.5 py-2 text-xs transition border ${
                  active
                    ? 'bg-[#D4B46A] text-[#0B0B0B] border-[#D4B46A] font-semibold'
                    : 'bg-[#0B0B0B] text-[#B6B0A5] border-white/15 hover:border-[#D4B46A]/60'
                }`}
              >
                {service}
              </button>
            );
          })}
        </div>
        {errors.requiredServices && (
          <p className="text-xs text-red-400 mt-1.5">{errors.requiredServices.message}</p>
        )}
      </div>

      <div>
        <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
          Estimated Budget Preference
        </label>
        <select
          {...register('estimatedBudget')}
          className="w-full bg-[#0B0B0B] border border-white/15 px-4 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
        >
          {BUDGET_RANGES.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-[0.18em] text-[#B6B0A5] mb-2">
          Additional Message (Rituals, Side Coverage, Timings)
        </label>
        <textarea
          rows={4}
          {...register('additionalMessage')}
          placeholder="Tell us about your Gujarati wedding rituals (Pithi, Mandap, Garba, Hast Milap, Reception), both-side or single-side coverage, and destination preferences..."
          className="w-full bg-[#0B0B0B] border border-white/15 px-4 py-3 text-sm text-white focus:border-[#D4B46A] focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#D4B46A] text-[#0B0B0B] text-xs uppercase tracking-[0.22em] font-semibold hover:bg-[#F7F3E8] transition disabled:opacity-60"
      >
        <Send className="w-4 h-4" />
        {submitting ? 'Submitting Enquiry...' : 'Request Wedding Consultation'}
      </button>
    </form>
  );
}
