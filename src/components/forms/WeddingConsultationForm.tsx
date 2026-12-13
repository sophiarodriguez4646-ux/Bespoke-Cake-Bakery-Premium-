import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import {
  CAKE_STYLE_OPTIONS,
  CONSULTATION_METHODS,
  TIER_OPTIONS,
} from '../../data/bakeryData';
import {
  WeddingConsultationSubmissionResult,
  submitWeddingConsultation,
} from '../../services/enquiryService';
import {
  WeddingConsultationInput,
  validateWeddingConsultation,
} from '../../utils/bakeryLogic';

const INITIAL_WEDDING: WeddingConsultationInput = {
  fullName: '',
  email: '',
  phone: '',
  weddingDate: '',
  weddingVenue: '',
  guestCount: '90',
  cakeStyle: CAKE_STYLE_OPTIONS[0],
  tierCount: TIER_OPTIONS[3],
  preferredFlavours: '',
  designInspiration: '',
  consultationMethod: CONSULTATION_METHODS[0],
};

export function WeddingConsultationForm({
  preselectedStyle,
}: {
  preselectedStyle?: string;
}) {
  const [form, setForm] = useState<WeddingConsultationInput>(() => ({
    ...INITIAL_WEDDING,
    cakeStyle: preselectedStyle || INITIAL_WEDDING.cakeStyle,
  }));
  const [botField, setBotField] = useState('');
  const [errors, setErrors] = useState<
    Partial<Record<keyof WeddingConsultationInput, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] =
    useState<WeddingConsultationSubmissionResult | null>(null);

  const todayIso = new Date().toISOString().split('T')[0];

  const handleChange = <K extends keyof WeddingConsultationInput>(
    key: K,
    value: WeddingConsultationInput[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botField.trim()) return;

    const validationErrors = validateWeddingConsultation(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const result = await submitWeddingConsultation(form);
      setSubmitted(result);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your consultation request right now. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#E8C9CC] bg-white p-6 sm:p-10">
        <div className="flex items-start gap-4 pb-6 border-b border-[#E8C9CC]">
          <CheckCircle2 className="w-7 h-7 text-[#B90826] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B90826]">
              {submitted.mode === 'netlify-submitted'
                ? `Consultation Requested · ${submitted.referenceId}`
                : `Validated for Netlify Forms · ${submitted.referenceId}`}
            </p>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#76152D]">
              We look forward to celebrating with you, {submitted.payload.fullName}.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
              {submitted.mode === 'netlify-submitted'
                ? 'Your wedding consultation request has been submitted to our bridal patisserie team via Netlify Forms.'
                : 'Your wedding consultation brief passed validation and posted to Netlify Forms (`wedding-consultation`). Deploy to Netlify to receive live bridal submissions.'}
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="bg-[#FFF9F6] p-4 rounded-lg border border-[#E8C9CC]">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
              Wedding Date &amp; Venue
            </dt>
            <dd className="mt-1 font-medium text-[#76152D] tabular-nums">
              {submitted.payload.weddingDate} · {submitted.payload.weddingVenue}
            </dd>
          </div>
          <div className="bg-[#FFF9F6] p-4 rounded-lg border border-[#E8C9CC]">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
              Consultation Format
            </dt>
            <dd className="mt-1 font-medium text-[#76152D]">
              {submitted.payload.consultationMethod}
            </dd>
          </div>
          <div className="bg-[#FFF9F6] p-4 rounded-lg border border-[#E8C9CC] sm:col-span-2">
            <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
              Silhouette &amp; Flavours
            </dt>
            <dd className="mt-1 font-medium text-[#76152D]">
              {submitted.payload.tierCount} · {submitted.payload.cakeStyle} ·{' '}
              {submitted.payload.preferredFlavours}
            </dd>
          </div>
        </dl>

        <div className="mt-7">
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_WEDDING);
              setSubmitted(null);
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFF9F6] border border-[#E8C9CC] hover:border-[#B90826] text-[#76152D] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Submit Another Wedding Enquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      name="wedding-consultation"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#E8C9CC] bg-white p-6 sm:p-9 space-y-5"
    >
      <input type="hidden" name="form-name" value="wedding-consultation" />
      <p className="hidden" aria-hidden="true">
        <label>
          Leave blank:
          <input
            name="bot-field"
            value={botField}
            onChange={(e) => setBotField(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </p>

      {submitError && (
        <div
          role="alert"
          className="rounded-lg border border-[#B90826]/40 bg-[#F3D4D5]/35 px-4 py-3 text-xs text-[#76152D]"
        >
          {submitError}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label
            htmlFor="wed-full-name"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Full Name(s) *
          </label>
          <input
            id="wed-full-name"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Claire & Thomas"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'err-wed-name' : undefined}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          />
          {errors.fullName && (
            <p id="err-wed-name" className="mt-1.5 text-xs text-[#B90826]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="wed-email"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Email Address *
          </label>
          <input
            id="wed-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="couple@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-wed-email' : undefined}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          />
          {errors.email && (
            <p id="err-wed-email" className="mt-1.5 text-xs text-[#B90826]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="wed-phone"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Phone Number *
          </label>
          <input
            id="wed-phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+1 (555) 019-4420"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-wed-phone' : undefined}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          />
          {errors.phone && (
            <p id="err-wed-phone" className="mt-1.5 text-xs text-[#B90826]">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label
            htmlFor="wed-date"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Wedding Date *
          </label>
          <input
            id="wed-date"
            name="weddingDate"
            type="date"
            min={todayIso}
            required
            value={form.weddingDate}
            onChange={(e) => handleChange('weddingDate', e.target.value)}
            aria-invalid={Boolean(errors.weddingDate)}
            aria-describedby={errors.weddingDate ? 'err-wed-date' : undefined}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] tabular-nums focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          />
          {errors.weddingDate && (
            <p id="err-wed-date" className="mt-1.5 text-xs text-[#B90826]">
              {errors.weddingDate}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="wed-venue"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Wedding Venue *
          </label>
          <input
            id="wed-venue"
            name="weddingVenue"
            type="text"
            required
            value={form.weddingVenue}
            onChange={(e) => handleChange('weddingVenue', e.target.value)}
            placeholder="e.g. Botanical Conservatory"
            aria-invalid={Boolean(errors.weddingVenue)}
            aria-describedby={errors.weddingVenue ? 'err-wed-venue' : undefined}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          />
          {errors.weddingVenue && (
            <p id="err-wed-venue" className="mt-1.5 text-xs text-[#B90826]">
              {errors.weddingVenue}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="wed-guests"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Estimated Guest Count *
          </label>
          <input
            id="wed-guests"
            name="guestCount"
            type="number"
            min={10}
            max={500}
            required
            value={form.guestCount}
            onChange={(e) => handleChange('guestCount', e.target.value)}
            aria-invalid={Boolean(errors.guestCount)}
            aria-describedby={errors.guestCount ? 'err-wed-guests' : undefined}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] tabular-nums focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          />
          {errors.guestCount && (
            <p id="err-wed-guests" className="mt-1.5 text-xs text-[#B90826]">
              {errors.guestCount}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="wed-style"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Preferred Cake Style *
          </label>
          <select
            id="wed-style"
            name="cakeStyle"
            value={form.cakeStyle}
            onChange={(e) => handleChange('cakeStyle', e.target.value)}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          >
            {CAKE_STYLE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="wed-tiers"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Number of Tiers *
          </label>
          <select
            id="wed-tiers"
            name="tierCount"
            value={form.tierCount}
            onChange={(e) => handleChange('tierCount', e.target.value)}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          >
            {TIER_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="wed-flavours"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Preferred Flavours *
          </label>
          <input
            id="wed-flavours"
            name="preferredFlavours"
            type="text"
            required
            value={form.preferredFlavours}
            onChange={(e) => handleChange('preferredFlavours', e.target.value)}
            placeholder="e.g. Lemon Elderflower & Vanilla Strawberry"
            aria-invalid={Boolean(errors.preferredFlavours)}
            aria-describedby={errors.preferredFlavours ? 'err-wed-flavours' : undefined}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          />
          {errors.preferredFlavours && (
            <p id="err-wed-flavours" className="mt-1.5 text-xs text-[#B90826]">
              {errors.preferredFlavours}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="wed-method"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Preferred Consultation Method *
          </label>
          <select
            id="wed-method"
            name="consultationMethod"
            value={form.consultationMethod}
            onChange={(e) => handleChange('consultationMethod', e.target.value)}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          >
            {CONSULTATION_METHODS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="wed-notes"
          className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
        >
          Design Inspiration or Additional Notes
        </label>
        <textarea
          id="wed-notes"
          name="designInspiration"
          rows={3}
          value={form.designInspiration}
          onChange={(e) => handleChange('designInspiration', e.target.value)}
          placeholder="Tell us about your floral direction, table linen palette, dietary considerations, or planner details..."
          className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm leading-relaxed text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 px-8 rounded-full bg-[#B90826] hover:bg-[#76152D] active:scale-[0.99] disabled:opacity-60 text-white text-xs font-semibold tracking-[0.14em] uppercase shadow-[0_12px_28px_-10px_rgba(185,8,38,0.48)] transition-all duration-200 inline-flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] focus-visible:ring-offset-2"
      >
        <Sparkles className="w-4 h-4" aria-hidden="true" />
        <span>
          {isSubmitting ? 'BOOKING CONSULTATION...' : 'REQUEST WEDDING CONSULTATION'}
        </span>
      </button>
    </form>
  );
}
