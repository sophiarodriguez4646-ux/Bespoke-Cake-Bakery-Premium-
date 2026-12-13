import {
  CustomCakeEnquiryInput,
  GeneralContactInput,
  WeddingConsultationInput,
} from '../utils/bakeryLogic';

export type DeliveryMode = 'netlify-submitted' | 'preview-validated';

export interface GeneralContactSubmissionResult {
  referenceId: string;
  recordedAt: string;
  mode: DeliveryMode;
  payload: GeneralContactInput;
}

export interface CustomCakeEnquiryPayload extends CustomCakeEnquiryInput {
  referenceImageName?: string;
  referenceImagePreviewUrl?: string;
}

export interface CustomCakeSubmissionResult {
  referenceId: string;
  recordedAt: string;
  mode: DeliveryMode;
  payload: CustomCakeEnquiryPayload;
}

export interface WeddingConsultationSubmissionResult {
  referenceId: string;
  recordedAt: string;
  mode: DeliveryMode;
  payload: WeddingConsultationInput;
}

const DRAFT_STORAGE_KEY = 'bespoke_bakery_premium_last_enquiry_v2';

function detectNetlifyEnvironment(response: Response): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname.toLowerCase();
  const hasNetlifyHeader =
    Boolean(response.headers.get('x-nf-request-id')) ||
    Boolean(response.headers.get('server')?.toLowerCase().includes('netlify'));

  return host.endsWith('.netlify.app') || hasNetlifyHeader;
}

async function postNetlifyUrlEncoded(
  formName: string,
  fields: Record<string, string>,
): Promise<DeliveryMode> {
  const body = new URLSearchParams({
    'form-name': formName,
    'bot-field': '',
    ...fields,
  });

  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  const isNetlify = detectNetlifyEnvironment(response);
  if (!response.ok) {
    if (isNetlify || response.status >= 500) {
      throw new Error(
        `Unable to submit form "${formName}" right now (status ${response.status}). Please try again.`,
      );
    }
    return 'preview-validated';
  }

  return isNetlify ? 'netlify-submitted' : 'preview-validated';
}

export async function submitGeneralContact(
  payload: GeneralContactInput,
): Promise<GeneralContactSubmissionResult> {
  const referenceId = `MSG-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const recordedAt = new Date().toISOString();

  const mode = await postNetlifyUrlEncoded('studio-contact', {
    fullName: payload.fullName.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    subject: payload.subject.trim(),
    message: payload.message.trim(),
  });

  return {
    referenceId,
    recordedAt,
    mode,
    payload,
  };
}

export async function submitCustomCakeEnquiry(
  payload: CustomCakeEnquiryPayload,
  referenceFile?: File | null,
): Promise<CustomCakeSubmissionResult> {
  const referenceId = `BB-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const recordedAt = new Date().toISOString();

  const formData = new FormData();
  formData.append('form-name', 'cake-enquiry');
  formData.append('bot-field', '');
  formData.append('fullName', payload.fullName.trim());
  formData.append('email', payload.email.trim());
  formData.append('phone', payload.phone.trim());
  formData.append('occasion', payload.occasion);
  formData.append('eventDate', payload.eventDate);
  formData.append('servings', payload.servings);
  formData.append('cakeFlavour', payload.cakeFlavour);
  formData.append('fillingPreference', payload.fillingPreference);
  formData.append('frostingPreference', payload.frostingPreference);
  formData.append('colourPalette', payload.colourPalette.trim());
  formData.append('cakeStyle', payload.cakeStyle);
  formData.append('tierCount', payload.tierCount);
  formData.append('budgetRange', payload.budgetRange);
  formData.append('designRequirements', payload.designRequirements.trim());

  if (referenceFile) {
    formData.append('referenceImage', referenceFile);
  }

  const response = await fetch('/', {
    method: 'POST',
    body: formData,
  });

  const isNetlify = detectNetlifyEnvironment(response);
  if (!response.ok && isNetlify) {
    throw new Error(
      `Unable to submit your custom cake enquiry right now (status ${response.status}). Please try again.`,
    );
  }

  const mode: DeliveryMode =
    response.ok && isNetlify ? 'netlify-submitted' : 'preview-validated';

  const storableResult: CustomCakeSubmissionResult = {
    referenceId,
    recordedAt,
    mode,
    payload: {
      ...payload,
      referenceImagePreviewUrl: undefined,
    },
  };

  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(storableResult));
  } catch {
    // Ignore storage errors
  }

  return {
    ...storableResult,
    payload,
  };
}

export async function submitWeddingConsultation(
  payload: WeddingConsultationInput,
): Promise<WeddingConsultationSubmissionResult> {
  const referenceId = `WED-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const recordedAt = new Date().toISOString();

  const mode = await postNetlifyUrlEncoded('wedding-consultation', {
    fullName: payload.fullName.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    weddingDate: payload.weddingDate,
    weddingVenue: payload.weddingVenue.trim(),
    guestCount: payload.guestCount,
    cakeStyle: payload.cakeStyle,
    tierCount: payload.tierCount,
    preferredFlavours: payload.preferredFlavours.trim(),
    designInspiration: payload.designInspiration.trim(),
    consultationMethod: payload.consultationMethod,
  });

  return {
    referenceId,
    recordedAt,
    mode,
    payload,
  };
}

export function loadSavedEnquiryPreview(): CustomCakeSubmissionResult | null {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CustomCakeSubmissionResult;
  } catch {
    return null;
  }
}

export function clearSavedEnquiryPreview(): void {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
