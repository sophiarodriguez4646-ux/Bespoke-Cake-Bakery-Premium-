import React, { useEffect, useState } from 'react';
import { CheckCircle2, Copy, ImagePlus, RotateCcw, Trash2 } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  CAKE_STYLE_OPTIONS,
  FILLING_OPTIONS,
  FLAVOUR_PAIRINGS,
  FROSTING_OPTIONS,
  OCCASION_OPTIONS,
  TIER_OPTIONS,
} from '../../data/bakeryData';
import {
  CustomCakeEnquiryPayload,
  CustomCakeSubmissionResult,
  clearSavedEnquiryPreview,
  loadSavedEnquiryPreview,
  submitCustomCakeEnquiry,
} from '../../services/enquiryService';
import {
  calculatePortionEstimate,
  validateCustomCakeEnquiry,
} from '../../utils/bakeryLogic';

export interface CustomCakePrefill {
  occasion?: string;
  cakeFlavour?: string;
  fillingPreference?: string;
  frostingPreference?: string;
  colourPalette?: string;
  cakeStyle?: string;
  tierCount?: string;
  servings?: number;
  designRequirements?: string;
  version: number;
}

interface CustomCakeEnquiryFormProps {
  prefill?: CustomCakePrefill;
}

const INITIAL_FORM: CustomCakeEnquiryPayload = {
  fullName: '',
  email: '',
  phone: '',
  occasion: OCCASION_OPTIONS[0],
  eventDate: '',
  servings: '28',
  cakeFlavour: FLAVOUR_PAIRINGS[0].name,
  fillingPreference: FILLING_OPTIONS[0],
  frostingPreference: FROSTING_OPTIONS[0],
  colourPalette: '',
  cakeStyle: CAKE_STYLE_OPTIONS[0],
  tierCount: TIER_OPTIONS[2],
  budgetRange: BUDGET_OPTIONS[1],
  designRequirements: '',
  referenceImageName: undefined,
  referenceImagePreviewUrl: undefined,
};

export function CustomCakeEnquiryForm({ prefill }: CustomCakeEnquiryFormProps) {
  const [form, setForm] = useState<CustomCakeEnquiryPayload>(INITIAL_FORM);
  const [referenceFile, setReferenceFile] = useState<File | null>(null);
  const [botField, setBotField] = useState('');
  const [errors, setErrors] = useState<
    Partial<Record<keyof CustomCakeEnquiryPayload, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<CustomCakeSubmissionResult | null>(() =>
    loadSavedEnquiryPreview(),
  );
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    if (!prefill || prefill.version === 0) return;
    setSubmitted(null);
    setSubmitError(null);
    setForm((prev) => ({
      ...prev,
      occasion: prefill.occasion ?? prev.occasion,
      cakeFlavour: prefill.cakeFlavour ?? prev.cakeFlavour,
      fillingPreference: prefill.fillingPreference ?? prev.fillingPreference,
      frostingPreference: prefill.frostingPreference ?? prev.frostingPreference,
      colourPalette: prefill.colourPalette ?? prev.colourPalette,
      cakeStyle: prefill.cakeStyle ?? prev.cakeStyle,
      tierCount: prefill.tierCount ?? prev.tierCount,
      servings:
        prefill.servings !== undefined ? String(prefill.servings) : prev.servings,
      designRequirements: prefill.designRequirements ?? prev.designRequirements,
    }));
  }, [prefill]);

  const estimate = calculatePortionEstimate(Number(form.servings) || 28);
  const todayIso = new Date().toISOString().split('T')[0];

  const handleChange = <K extends keyof CustomCakeEnquiryPayload>(
    key: K,
    value: CustomCakeEnquiryPayload[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    setReferenceFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        referenceImageName: file.name,
        referenceImagePreviewUrl:
          typeof reader.result === 'string' ? reader.result : undefined,
      }));
    };
    reader.readAsDataURL(file);
  };

  const clearReferenceImage = () => {
    setReferenceFile(null);
    setForm((prev) => ({
      ...prev,
      referenceImageName: undefined,
      referenceImagePreviewUrl: undefined,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botField.trim()) return;

    const validationErrors = validateCustomCakeEnquiry(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const result = await submitCustomCakeEnquiry(form, referenceFile);
      setSubmitted(result);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your custom cake enquiry right now. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    const p = submitted.payload;
    const lines = [
      `Bespoke Bakery Custom Cake Enquiry (${submitted.referenceId})`,
      `Name: ${p.fullName} | Email: ${p.email} | Phone: ${p.phone}`,
      `Occasion: ${p.occasion} | Date: ${p.eventDate} | Servings: ${p.servings}`,
      `Flavour: ${p.cakeFlavour} | Filling: ${p.fillingPreference}`,
      `Frosting: ${p.frostingPreference} | Palette: ${p.colourPalette}`,
      `Style: ${p.cakeStyle} | Tiers: ${p.tierCount} | Budget: ${p.budgetRange}`,
      `Notes: ${p.designRequirements}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left: Live Cake Specification & Architectural Sketch */}
      <div className="lg:col-span-4 lg:sticky lg:top-24">
        <div className="rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E8C9CC]">
            <div>
              <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#B90826]">
                Live Brief Preview
              </p>
              <p className="font-serif text-lg text-[#76152D] mt-0.5">
                {form.occasion} Commission
              </p>
            </div>
            <span className="text-xs font-medium text-[#76152D] tabular-nums">
              ~{estimate.guests} guests
            </span>
          </div>

          <div className="my-6 flex items-center justify-center py-2">
            <svg
              viewBox="0 0 240 165"
              fill="none"
              className="w-full max-w-[220px] h-auto"
              aria-label={`Architectural silhouette preview for ${estimate.tierCount} tier cake`}
            >
              <path
                d="M62 150H178M120 136V150"
                stroke="#76152D"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <ellipse cx="120" cy="136" rx="74" ry="8" stroke="#76152D" strokeWidth="1.5" />
              <rect
                x="60"
                y="98"
                width="120"
                height="38"
                rx="4"
                fill="#F3D4D5"
                stroke="#76152D"
                strokeWidth="1.5"
              />
              <path
                d="M60 110C70 118 80 118 90 110C100 118 110 118 120 110C130 118 140 118 150 110C160 118 170 118 180 110"
                stroke="#B90826"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {estimate.tierCount >= 2 && (
                <>
                  <rect
                    x="78"
                    y="64"
                    width="84"
                    height="34"
                    rx="4"
                    fill="#FFF9F6"
                    stroke="#76152D"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M78 75C86 82 95 82 106 75C116 82 125 82 134 75C144 82 153 82 162 75"
                    stroke="#D98D9B"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </>
              )}
              {estimate.tierCount >= 3 && (
                <rect
                  x="94"
                  y="34"
                  width="52"
                  height="30"
                  rx="3"
                  fill="#F3D4D5"
                  stroke="#76152D"
                  strokeWidth="1.5"
                />
              )}
              <circle cx="120" cy={estimate.tierCount === 1 ? 91 : estimate.tierCount === 2 ? 57 : 27} r="5" fill="#B90826" />
              <path
                d={`M120 ${estimate.tierCount === 1 ? 86 : estimate.tierCount === 2 ? 52 : 22}C121 ${estimate.tierCount === 1 ? 79 : estimate.tierCount === 2 ? 45 : 15} 126 ${estimate.tierCount === 1 ? 75 : estimate.tierCount === 2 ? 41 : 11} 131 ${estimate.tierCount === 1 ? 74 : estimate.tierCount === 2 ? 40 : 10}`}
                stroke="#76152D"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <dl className="pt-4 border-t border-[#E8C9CC] space-y-2.5 text-xs">
            <div className="flex justify-between gap-3">
              <dt className="text-[#573A38]/80">Suggested Scale</dt>
              <dd className="font-medium text-[#76152D] text-right tabular-nums">
                {estimate.tierLabel}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#573A38]/80">Style</dt>
              <dd className="font-medium text-[#76152D] text-right">{form.cakeStyle}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#573A38]/80">Sponge</dt>
              <dd className="font-medium text-[#76152D] text-right">{form.cakeFlavour}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#573A38]/80">Est. Weight</dt>
              <dd className="font-medium text-[#76152D] text-right tabular-nums">
                {estimate.minWeightKg} – {estimate.maxWeightKg} kg
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Right: Complete 14-Field Custom Cake Enquiry Form */}
      <div className="lg:col-span-8">
        {submitted ? (
          <div className="rounded-xl border border-[#E8C9CC] bg-white p-6 sm:p-10">
            <div className="flex items-start gap-4 pb-6 border-b border-[#E8C9CC]">
              <CheckCircle2 className="w-7 h-7 text-[#B90826] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B90826]">
                  {submitted.mode === 'netlify-submitted'
                    ? `Enquiry Submitted · ${submitted.referenceId}`
                    : `Enquiry Validated for Netlify Forms · ${submitted.referenceId}`}
                </p>
                <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#76152D]">
                  Thank you, {submitted.payload.fullName}.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
                  {submitted.mode === 'netlify-submitted'
                    ? 'Your bespoke cake commission brief has been delivered to our studio via Netlify Forms. We will prepare a tailored sketch and quote shortly.'
                    : 'All 14 custom cake brief fields passed validation and posted to Netlify Forms (`cake-enquiry`). Deploy to Netlify to receive live submissions in your Netlify Forms dashboard.'}
                </p>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="bg-[#FFF9F6] p-4 rounded-lg border border-[#E8C9CC]">
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
                  Occasion, Date &amp; Servings
                </dt>
                <dd className="mt-1 font-medium text-[#76152D] tabular-nums">
                  {submitted.payload.occasion} · {submitted.payload.eventDate} · ~
                  {submitted.payload.servings} servings
                </dd>
              </div>
              <div className="bg-[#FFF9F6] p-4 rounded-lg border border-[#E8C9CC]">
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
                  Style &amp; Tiers
                </dt>
                <dd className="mt-1 font-medium text-[#76152D]">
                  {submitted.payload.cakeStyle} · {submitted.payload.tierCount}
                </dd>
              </div>
              <div className="bg-[#FFF9F6] p-4 rounded-lg border border-[#E8C9CC] sm:col-span-2">
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
                  Flavour, Filling &amp; Frosting
                </dt>
                <dd className="mt-1 font-medium text-[#76152D]">
                  {submitted.payload.cakeFlavour} · {submitted.payload.fillingPreference} ·{' '}
                  {submitted.payload.frostingPreference}
                </dd>
              </div>
              <div className="bg-[#FFF9F6] p-4 rounded-lg border border-[#E8C9CC]">
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
                  Colour Palette
                </dt>
                <dd className="mt-1 font-medium text-[#76152D]">
                  {submitted.payload.colourPalette}
                </dd>
              </div>
              <div className="bg-[#FFF9F6] p-4 rounded-lg border border-[#E8C9CC]">
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
                  Budget Range
                </dt>
                <dd className="mt-1 font-medium text-[#76152D]">
                  {submitted.payload.budgetRange}
                </dd>
              </div>
              <div className="bg-[#FFF9F6] p-4 rounded-lg border border-[#E8C9CC] sm:col-span-2">
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
                  Additional Design Requirements
                </dt>
                <dd className="mt-1 text-[#573A38] leading-relaxed">
                  {submitted.payload.designRequirements}
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#B90826] hover:bg-[#76152D] text-white text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>{copiedSummary ? 'Copied Summary' : 'Copy Enquiry Summary'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  clearSavedEnquiryPreview();
                  setSubmitted(null);
                  setCopiedSummary(false);
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white border border-[#E8C9CC] hover:border-[#B90826] text-[#76152D] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Start Another Custom Enquiry</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            name="cake-enquiry"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            encType="multipart/form-data"
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-[#E8C9CC] bg-white p-6 sm:p-9 space-y-6"
          >
            <input type="hidden" name="form-name" value="cake-enquiry" />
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

            {/* Contact Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="custom-full-name"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Full Name *
                </label>
                <input
                  id="custom-full-name"
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Eleanor Vance"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'err-custom-name' : undefined}
                  className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
                />
                {errors.fullName && (
                  <p id="err-custom-name" className="mt-1.5 text-xs text-[#B90826]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="custom-email"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Email Address *
                </label>
                <input
                  id="custom-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-custom-email' : undefined}
                  className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
                />
                {errors.email && (
                  <p id="err-custom-email" className="mt-1.5 text-xs text-[#B90826]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="custom-phone"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Phone Number *
                </label>
                <input
                  id="custom-phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+1 (555) 014-8920"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'err-custom-phone' : undefined}
                  className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
                />
                {errors.phone && (
                  <p id="err-custom-phone" className="mt-1.5 text-xs text-[#B90826]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Celebration Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="custom-occasion"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Occasion *
                </label>
                <select
                  id="custom-occasion"
                  name="occasion"
                  value={form.occasion}
                  onChange={(e) => handleChange('occasion', e.target.value)}
                  className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
                >
                  {OCCASION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="custom-date"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Preferred Event Date *
                </label>
                <input
                  id="custom-date"
                  name="eventDate"
                  type="date"
                  min={todayIso}
                  required
                  value={form.eventDate}
                  onChange={(e) => handleChange('eventDate', e.target.value)}
                  aria-invalid={Boolean(errors.eventDate)}
                  aria-describedby={errors.eventDate ? 'err-custom-date' : undefined}
                  className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] tabular-nums focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
                />
                {errors.eventDate && (
                  <p id="err-custom-date" className="mt-1.5 text-xs text-[#B90826]">
                    {errors.eventDate}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="custom-servings"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Number of Servings *
                </label>
                <input
                  id="custom-servings"
                  name="servings"
                  type="number"
                  min={6}
                  max={400}
                  required
                  value={form.servings}
                  onChange={(e) => handleChange('servings', e.target.value)}
                  aria-invalid={Boolean(errors.servings)}
                  aria-describedby={errors.servings ? 'err-custom-servings' : undefined}
                  className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] tabular-nums focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
                />
                {errors.servings && (
                  <p id="err-custom-servings" className="mt-1.5 text-xs text-[#B90826]">
                    {errors.servings}
                  </p>
                )}
              </div>
            </div>

            {/* Flavour, Filling & Frosting */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label
                  htmlFor="custom-flavour"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Preferred Cake Flavour *
                </label>
                <select
                  id="custom-flavour"
                  name="cakeFlavour"
                  value={form.cakeFlavour}
                  onChange={(e) => handleChange('cakeFlavour', e.target.value)}
                  className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
                >
                  {FLAVOUR_PAIRINGS.map((f) => (
                    <option key={f.id} value={f.name}>
                      {f.name}
                    </option>
                  ))}
                  <option value="Custom Flavour Blend (Specify below)">
                    Custom Flavour Blend (Specify below)
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="custom-filling"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Filling Preference *
                </label>
                <select
                  id="custom-filling"
                  name="fillingPreference"
                  value={form.fillingPreference}
                  onChange={(e) => handleChange('fillingPreference', e.target.value)}
                  className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
                >
                  {FILLING_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="custom-frosting"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Frosting Preference *
                </label>
                <select
                  id="custom-frosting"
                  name="frostingPreference"
                  value={form.frostingPreference}
                  onChange={(e) => handleChange('frostingPreference', e.target.value)}
                  className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
                >
                  {FROSTING_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Palette, Style, Tiers, Budget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="custom-palette"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Preferred Colour Palette *
                </label>
                <input
                  id="custom-palette"
                  name="colourPalette"
                  type="text"
                  required
                  value={form.colourPalette}
                  onChange={(e) => handleChange('colourPalette', e.target.value)}
                  placeholder="e.g. Blush pink, warm ivory, cherry accents"
                  aria-invalid={Boolean(errors.colourPalette)}
                  aria-describedby={errors.colourPalette ? 'err-custom-palette' : undefined}
                  className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
                />
                {errors.colourPalette && (
                  <p id="err-custom-palette" className="mt-1.5 text-xs text-[#B90826]">
                    {errors.colourPalette}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="custom-style"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Cake Style *
                </label>
                <select
                  id="custom-style"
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
                  htmlFor="custom-tiers"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Number of Tiers *
                </label>
                <select
                  id="custom-tiers"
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

              <div>
                <label
                  htmlFor="custom-budget"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
                >
                  Budget Range *
                </label>
                <select
                  id="custom-budget"
                  name="budgetRange"
                  value={form.budgetRange}
                  onChange={(e) => handleChange('budgetRange', e.target.value)}
                  className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Design Requirements */}
            <div>
              <label
                htmlFor="custom-requirements"
                className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
              >
                Additional Design Requirements *
              </label>
              <textarea
                id="custom-requirements"
                name="designRequirements"
                rows={4}
                required
                value={form.designRequirements}
                onChange={(e) => handleChange('designRequirements', e.target.value)}
                placeholder="Share inscription wording, ribbon textures, dietary notes, delivery venue, or inspiration cues..."
                aria-invalid={Boolean(errors.designRequirements)}
                aria-describedby={errors.designRequirements ? 'err-custom-req' : undefined}
                className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm leading-relaxed text-[#573A38] focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
              />
              {errors.designRequirements && (
                <p id="err-custom-req" className="mt-1.5 text-xs text-[#B90826]">
                  {errors.designRequirements}
                </p>
              )}
            </div>

            {/* Reference Image Upload */}
            <div>
              <label
                htmlFor="custom-reference-upload"
                className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
              >
                Inspiration Moodboard / Reference Photo (Optional)
              </label>
              {form.referenceImagePreviewUrl ? (
                <div className="flex items-center justify-between gap-4 p-3 rounded-lg border border-[#E8C9CC] bg-[#FFF9F6]">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={form.referenceImagePreviewUrl}
                      alt="Uploaded inspiration preview"
                      className="w-12 h-12 rounded-md object-cover border border-[#E8C9CC] shrink-0"
                    />
                    <span className="text-xs font-medium text-[#76152D] truncate">
                      {form.referenceImageName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={clearReferenceImage}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-[#B90826] hover:bg-[#F3D4D5]/40 transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              ) : (
                <label
                  htmlFor="custom-reference-upload"
                  className="flex items-center justify-center gap-3 px-4 py-3.5 rounded-lg border border-dashed border-[#D98D9B] bg-[#FFF9F6] hover:border-[#B90826] cursor-pointer transition-colors text-center"
                >
                  <ImagePlus className="w-4 h-4 text-[#B90826] shrink-0" aria-hidden="true" />
                  <span className="text-xs text-[#573A38]">
                    Attach a cake sketch, stationery palette, or floral reference
                  </span>
                  <input
                    id="custom-reference-upload"
                    name="referenceImage"
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="sr-only"
                  />
                </label>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 px-8 rounded-full bg-[#B90826] hover:bg-[#76152D] active:scale-[0.99] disabled:opacity-60 text-white text-xs font-semibold tracking-[0.14em] uppercase shadow-[0_12px_28px_-10px_rgba(185,8,38,0.48)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] focus-visible:ring-offset-2"
            >
              {isSubmitting ? 'SUBMITTING CUSTOM ENQUIRY...' : 'SUBMIT CUSTOM CAKE ENQUIRY'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
