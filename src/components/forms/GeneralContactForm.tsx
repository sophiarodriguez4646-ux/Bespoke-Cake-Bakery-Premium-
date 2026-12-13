import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Send } from 'lucide-react';
import {
  GeneralContactSubmissionResult,
  submitGeneralContact,
} from '../../services/enquiryService';
import { GeneralContactInput, validateGeneralContact } from '../../utils/bakeryLogic';

const INITIAL_CONTACT: GeneralContactInput = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export function GeneralContactForm() {
  const [form, setForm] = useState<GeneralContactInput>(INITIAL_CONTACT);
  const [botField, setBotField] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof GeneralContactInput, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<GeneralContactSubmissionResult | null>(null);

  const handleChange = <K extends keyof GeneralContactInput>(
    key: K,
    value: GeneralContactInput[K],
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

    const validationErrors = validateGeneralContact(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const result = await submitGeneralContact(form);
      setSubmitted(result);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#E8C9CC] bg-white p-6 sm:p-9">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-[#B90826] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B90826]">
              {submitted.mode === 'netlify-submitted'
                ? `Message Received · ${submitted.referenceId}`
                : `Validated for Netlify Forms · ${submitted.referenceId}`}
            </p>
            <h3 className="mt-1 font-serif text-2xl text-[#76152D]">
              Thank you, {submitted.payload.fullName}.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#573A38]">
              {submitted.mode === 'netlify-submitted'
                ? 'Your general enquiry has been submitted to our studio via Netlify Forms. We will respond within one to two studio days.'
                : 'Your message passed validation and posted to the Netlify Forms handler (`studio-contact`). Because this preview is not running on a live Netlify deployment, remote form collection activates once deployed to Netlify.'}
            </p>
          </div>
        </div>

        <dl className="mt-6 pt-5 border-t border-[#E8C9CC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <dt className="uppercase tracking-[0.12em] text-[#573A38]/75">Subject</dt>
            <dd className="mt-1 font-medium text-[#76152D]">{submitted.payload.subject}</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.12em] text-[#573A38]/75">Email</dt>
            <dd className="mt-1 font-medium text-[#76152D]">{submitted.payload.email}</dd>
          </div>
        </dl>

        <div className="mt-6 pt-5 border-t border-[#E8C9CC]">
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_CONTACT);
              setSubmitted(null);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF9F6] border border-[#E8C9CC] hover:border-[#B90826] text-[#76152D] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Send Another Message</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      name="studio-contact"
      method="POST"
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#E8C9CC] bg-white p-6 sm:p-9 space-y-5"
    >
      <input type="hidden" name="form-name" value="studio-contact" />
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="general-full-name"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Full Name *
          </label>
          <input
            id="general-full-name"
            name="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Clara Bennett"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'err-general-name' : undefined}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] placeholder:text-[#573A38]/45 focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          />
          {errors.fullName && (
            <p id="err-general-name" className="mt-1.5 text-xs text-[#B90826]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="general-email"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Email Address *
          </label>
          <input
            id="general-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-general-email' : undefined}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] placeholder:text-[#573A38]/45 focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          />
          {errors.email && (
            <p id="err-general-email" className="mt-1.5 text-xs text-[#B90826]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="general-phone"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Phone Number (Optional)
          </label>
          <input
            id="general-phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+1 (555) 014-8920"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-general-phone' : undefined}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] placeholder:text-[#573A38]/45 focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          />
          {errors.phone && (
            <p id="err-general-phone" className="mt-1.5 text-xs text-[#B90826]">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="general-subject"
            className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
          >
            Subject *
          </label>
          <input
            id="general-subject"
            name="subject"
            type="text"
            required
            value={form.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            placeholder="Allergen guidance, studio hours, or planner note"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'err-general-subject' : undefined}
            className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm text-[#573A38] placeholder:text-[#573A38]/45 focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
          />
          {errors.subject && (
            <p id="err-general-subject" className="mt-1.5 text-xs text-[#B90826]">
              {errors.subject}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="general-message"
          className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#76152D] mb-2"
        >
          Message *
        </label>
        <textarea
          id="general-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="How may our pastry studio assist you?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'err-general-message' : undefined}
          className="w-full rounded-lg border border-[#E8C9CC] bg-[#FFF9F6] px-4 py-3 text-sm leading-relaxed text-[#573A38] placeholder:text-[#573A38]/45 focus:outline-none focus:border-[#B90826] focus:ring-1 focus:ring-[#B90826]"
        />
        {errors.message && (
          <p id="err-general-message" className="mt-1.5 text-xs text-[#B90826]">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#B90826] hover:bg-[#76152D] active:scale-[0.99] disabled:opacity-60 text-white text-xs font-semibold tracking-[0.12em] uppercase transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] focus-visible:ring-offset-2"
      >
        <Send className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{isSubmitting ? 'SENDING MESSAGE...' : 'SEND GENERAL MESSAGE'}</span>
      </button>
    </form>
  );
}
