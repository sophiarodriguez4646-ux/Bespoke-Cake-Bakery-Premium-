export type PageRoute =
  | '/'
  | '/our-story'
  | '/collections'
  | '/wedding-cakes'
  | '/celebration-cakes'
  | '/bespoke-creations'
  | '/gallery'
  | '/journal'
  | '/contact'
  | '/flavours-fillings'
  | '/cake-design-studio'
  | '/our-process'
  | '/cake-care-guide'
  | '/collections-packages'
  | '/faqs';

export interface RouteMeta {
  route: PageRoute;
  label: string;
  title: string;
  description: string;
}

export const ROUTE_META: Record<PageRoute, RouteMeta> = {
  '/': {
    route: '/',
    label: 'Home',
    title: 'Bespoke Bakery — Luxury Custom Cake Studio',
    description:
      'Luxury custom cake studio crafting handcrafted celebration, wedding, floral, and bespoke tiered cakes.',
  },
  '/our-story': {
    route: '/our-story',
    label: 'Our Story',
    title: 'Our Story — Bespoke Bakery',
    description:
      'Discover the philosophy, patisserie craftsmanship, and small-batch ingredients behind Bespoke Bakery.',
  },
  '/collections': {
    route: '/collections',
    label: 'Cake Collections',
    title: 'Cake Collections — Bespoke Bakery',
    description:
      'Browse signature tiered cakes, botanical florals, sweetheart editions, and deep couverture indulgences.',
  },
  '/wedding-cakes': {
    route: '/wedding-cakes',
    label: 'Wedding Cakes',
    title: 'Wedding Cakes — Bespoke Bakery',
    description:
      'Architectural multi-tier wedding cakes, Lambeth piping, sugar botanicals, and private tasting consultations.',
  },
  '/celebration-cakes': {
    route: '/celebration-cakes',
    label: 'Celebration Cakes',
    title: 'Celebration Cakes — Bespoke Bakery',
    description:
      'Handcrafted cakes for milestone birthdays, anniversaries, graduations, baby showers, and intimate gatherings.',
  },
  '/bespoke-creations': {
    route: '/bespoke-creations',
    label: 'Bespoke Creations',
    title: 'Bespoke Creations — Bespoke Bakery',
    description:
      'Design your custom cake across sponge flavours, compote fillings, Swiss meringue finishes, and tier silhouettes.',
  },
  '/gallery': {
    route: '/gallery',
    label: 'Gallery',
    title: 'Gallery — Bespoke Bakery',
    description:
      'Explore editorial patisserie photography of tiered wedding cakes, piped reliefs, and sculptural silhouettes.',
  },
  '/journal': {
    route: '/journal',
    label: 'Journal',
    title: 'Journal — Bespoke Bakery',
    description:
      'Studio essays on cake design inspiration, seasonal flavour pairings, Lambeth piping craft, and wedding planning.',
  },
  '/contact': {
    route: '/contact',
    label: 'Contact & Enquiries',
    title: 'Contact & Enquiries — Bespoke Bakery',
    description:
      'Submit a general studio message, custom cake commission enquiry, or wedding tasting consultation request.',
  },
  '/flavours-fillings': {
    route: '/flavours-fillings',
    label: 'Flavours & Fillings',
    title: 'Flavours & Fillings — Bespoke Bakery',
    description:
      'Explore signature sponges, chocolate indulgences, orchard compotes, delicate floral curds, and Swiss meringue buttercreams.',
  },
  '/cake-design-studio': {
    route: '/cake-design-studio',
    label: 'Cake Design Studio',
    title: 'The Cake Design Studio — Bespoke Bakery',
    description:
      'Configure your bespoke cake across occasion, shape, tiers, palette, frosting, decoration style, flavour, and guest servings.',
  },
  '/our-process': {
    route: '/our-process',
    label: 'Our Process',
    title: 'Our Process — Bespoke Bakery',
    description:
      'Follow our seven-stage bespoke cake commissioning journey from initial enquiry and tasting to creation and venue setup.',
  },
  '/cake-care-guide': {
    route: '/cake-care-guide',
    label: 'Cake Care Guide',
    title: 'Cake Care Guide — Bespoke Bakery',
    description:
      'Essential guidance on refrigeration, buttercream and fondant care, transportation, serving temperatures, and multi-tier slicing.',
  },
  '/collections-packages': {
    route: '/collections-packages',
    label: 'Collections & Packages',
    title: 'Collections & Packages — Bespoke Bakery',
    description:
      'Explore curated Signature, Wedding, Celebration, Minimalist, Floral, and Contemporary bespoke cake collections.',
  },
  '/faqs': {
    route: '/faqs',
    label: 'FAQs',
    title: 'Frequently Asked Questions — Bespoke Bakery',
    description:
      'Find answers on ordering lead times, customisation, flavours, wedding tastings, delivery, booking, and cake care.',
  },
};

export function resolveRouteFromPath(pathname: string): PageRoute {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (normalized in ROUTE_META) {
    return normalized as PageRoute;
  }
  return '/';
}

export function getPageMeta(route: PageRoute): RouteMeta {
  return ROUTE_META[route] ?? ROUTE_META['/'];
}

export interface FilterableCake {
  id: string;
  name: string;
  category: string;
  flavourProfile: string;
  dietaryTags?: string[];
  description: string;
}

export function filterCakeCollections<T extends FilterableCake>(
  items: T[],
  selectedCategory: string,
  searchQuery = '',
): T[] {
  const q = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.flavourProfile.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    );
  });
}

export interface FilterableGalleryItem {
  id: string;
  category: string;
}

export function filterGalleryItems<T extends FilterableGalleryItem>(
  items: T[],
  category: string,
): T[] {
  if (category === 'All') return items;
  return items.filter((item) => item.category === category);
}

export interface FilterableFlavour {
  id: string;
  name: string;
  category: string;
  description: string;
  cakeComponent: string;
  fillingComponent: string;
  pairingSuggestion: string;
}

export function filterFlavours<T extends FilterableFlavour>(
  items: T[],
  selectedCategory: string,
  searchQuery = '',
): T[] {
  const q = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.cakeComponent.toLowerCase().includes(q) ||
      item.fillingComponent.toLowerCase().includes(q) ||
      item.pairingSuggestion.toLowerCase().includes(q)
    );
  });
}

export interface FilterableCollectionPackage {
  id: string;
  collectionFamily: string;
}

export function filterCollectionPackages<T extends FilterableCollectionPackage>(
  items: T[],
  selectedCollection: string,
): T[] {
  if (selectedCollection === 'All') return items;
  return items.filter((item) => item.collectionFamily === selectedCollection);
}

export interface FilterableFaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export function filterFaqs<T extends FilterableFaqItem>(
  items: T[],
  selectedCategory: string,
  searchQuery = '',
): T[] {
  const q = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });
}

export interface DesignStudioConfig {
  occasion: string;
  shape: string;
  tierCount: string;
  colourPalette: string;
  frostingStyle: string;
  decorationStyle: string;
  cakeFlavour: string;
  fillingPreference: string;
  servings: number;
}

export function buildDesignStudioBriefSummary(config: DesignStudioConfig): string {
  return [
    `Configured via The Cake Design Studio:`,
    `• Occasion: ${config.occasion} (~${config.servings} servings)`,
    `• Silhouette: ${config.shape} · ${config.tierCount}`,
    `• Palette & Frosting: ${config.colourPalette} · ${config.frostingStyle}`,
    `• Decoration Style: ${config.decorationStyle}`,
    `• Flavour & Filling: ${config.cakeFlavour} with ${config.fillingPreference}`,
  ].join('\n');
}

export interface PortionEstimate {
  guests: number;
  tierCount: 1 | 2 | 3 | 4;
  tierLabel: string;
  categoryId: 'small' | 'medium' | 'large';
  minWeightKg: string;
  maxWeightKg: string;
}

export function calculatePortionEstimate(rawGuests: number): PortionEstimate {
  const guests = Math.max(6, Math.min(300, Math.round(rawGuests || 20)));
  const minWeightKg = ((guests * 150) / 1000).toFixed(1);
  const maxWeightKg = ((guests * 200) / 1000).toFixed(1);

  if (guests <= 18) {
    return {
      guests,
      tierCount: 1,
      tierLabel: 'Single Tier (6" – 7")',
      categoryId: 'small',
      minWeightKg,
      maxWeightKg,
    };
  }
  if (guests <= 42) {
    return {
      guests,
      tierCount: 2,
      tierLabel: 'Two Tiers (6" + 8")',
      categoryId: 'medium',
      minWeightKg,
      maxWeightKg,
    };
  }
  if (guests <= 85) {
    return {
      guests,
      tierCount: 3,
      tierLabel: 'Three Tiers (6" + 8" + 10")',
      categoryId: 'large',
      minWeightKg,
      maxWeightKg,
    };
  }
  return {
    guests,
    tierCount: 4,
    tierLabel: 'Four Tiers (5" + 7" + 9" + 11")',
    categoryId: 'large',
    minWeightKg,
    maxWeightKg,
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  return phone.replace(/\D/g, '').length >= 7;
}

export interface GeneralContactInput {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export function validateGeneralContact(
  input: GeneralContactInput,
): Partial<Record<keyof GeneralContactInput, string>> {
  const errors: Partial<Record<keyof GeneralContactInput, string>> = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.phone.trim() && !isValidPhone(input.phone)) {
    errors.phone = 'If provided, phone number must include at least 7 digits.';
  }
  if (!input.subject.trim() || input.subject.trim().length < 3) {
    errors.subject = 'Please enter a subject for your message.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export interface CustomCakeEnquiryInput {
  fullName: string;
  email: string;
  phone: string;
  occasion: string;
  eventDate: string;
  servings: string;
  cakeFlavour: string;
  fillingPreference: string;
  frostingPreference: string;
  colourPalette: string;
  cakeStyle: string;
  tierCount: string;
  budgetRange: string;
  designRequirements: string;
}

export function validateCustomCakeEnquiry(
  input: CustomCakeEnquiryInput,
): Partial<Record<keyof CustomCakeEnquiryInput, string>> {
  const errors: Partial<Record<keyof CustomCakeEnquiryInput, string>> = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.phone.trim()) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (!isValidPhone(input.phone)) {
    errors.phone = 'Please enter a valid phone number (at least 7 digits).';
  }
  if (!input.occasion.trim()) {
    errors.occasion = 'Please choose an occasion.';
  }
  if (!input.eventDate.trim()) {
    errors.eventDate = 'Please select your preferred event date.';
  }
  const servingsNum = Number(input.servings);
  if (!input.servings.trim() || Number.isNaN(servingsNum) || servingsNum < 6) {
    errors.servings = 'Please enter an estimated serving count (minimum 6).';
  }
  if (!input.cakeFlavour.trim()) {
    errors.cakeFlavour = 'Please choose a preferred cake flavour.';
  }
  if (!input.fillingPreference.trim()) {
    errors.fillingPreference = 'Please select a filling preference.';
  }
  if (!input.frostingPreference.trim()) {
    errors.frostingPreference = 'Please select a frosting preference.';
  }
  if (!input.colourPalette.trim()) {
    errors.colourPalette = 'Please describe your preferred colour palette.';
  }
  if (!input.cakeStyle.trim()) {
    errors.cakeStyle = 'Please select a cake style.';
  }
  if (!input.tierCount.trim()) {
    errors.tierCount = 'Please choose a tier configuration.';
  }
  if (!input.budgetRange.trim()) {
    errors.budgetRange = 'Please select a budget range.';
  }
  if (!input.designRequirements.trim() || input.designRequirements.trim().length < 10) {
    errors.designRequirements =
      'Please share a few design notes or requirements (at least 10 characters).';
  }
  return errors;
}

export interface WeddingConsultationInput {
  fullName: string;
  email: string;
  phone: string;
  weddingDate: string;
  weddingVenue: string;
  guestCount: string;
  cakeStyle: string;
  tierCount: string;
  preferredFlavours: string;
  designInspiration: string;
  consultationMethod: string;
}

export function validateWeddingConsultation(
  input: WeddingConsultationInput,
): Partial<Record<keyof WeddingConsultationInput, string>> {
  const errors: Partial<Record<keyof WeddingConsultationInput, string>> = {};
  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name(s).';
  }
  if (!input.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.phone.trim()) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (!isValidPhone(input.phone)) {
    errors.phone = 'Please enter a valid phone number (at least 7 digits).';
  }
  if (!input.weddingDate.trim()) {
    errors.weddingDate = 'Please select your wedding date.';
  }
  if (!input.weddingVenue.trim() || input.weddingVenue.trim().length < 2) {
    errors.weddingVenue = 'Please share your wedding venue or celebration location.';
  }
  const guestNum = Number(input.guestCount);
  if (!input.guestCount.trim() || Number.isNaN(guestNum) || guestNum < 10) {
    errors.guestCount = 'Please enter an estimated guest count (minimum 10).';
  }
  if (!input.cakeStyle.trim()) {
    errors.cakeStyle = 'Please select a preferred wedding cake style.';
  }
  if (!input.tierCount.trim()) {
    errors.tierCount = 'Please choose a number of tiers.';
  }
  if (!input.preferredFlavours.trim()) {
    errors.preferredFlavours = 'Please indicate your preferred flavours.';
  }
  if (!input.consultationMethod.trim()) {
    errors.consultationMethod = 'Please choose a consultation method.';
  }
  return errors;
}
