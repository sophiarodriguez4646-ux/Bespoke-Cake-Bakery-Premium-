import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDesignStudioBriefSummary,
  calculatePortionEstimate,
  filterCakeCollections,
  filterCollectionPackages,
  filterFaqs,
  filterFlavours,
  filterGalleryItems,
  resolveRouteFromPath,
  validateCustomCakeEnquiry,
  validateGeneralContact,
  validateWeddingConsultation,
} from './bakeryLogic';

test('resolveRouteFromPath resolves known routes and falls back to home', () => {
  assert.equal(resolveRouteFromPath('/'), '/');
  assert.equal(resolveRouteFromPath('/wedding-cakes'), '/wedding-cakes');
  assert.equal(resolveRouteFromPath('/wedding-cakes/'), '/wedding-cakes');
  assert.equal(resolveRouteFromPath('/flavours-fillings'), '/flavours-fillings');
  assert.equal(resolveRouteFromPath('/cake-design-studio'), '/cake-design-studio');
  assert.equal(resolveRouteFromPath('/our-process'), '/our-process');
  assert.equal(resolveRouteFromPath('/cake-care-guide'), '/cake-care-guide');
  assert.equal(resolveRouteFromPath('/collections-packages'), '/collections-packages');
  assert.equal(resolveRouteFromPath('/faqs'), '/faqs');
  assert.equal(resolveRouteFromPath('/unknown-route'), '/');
});

test('filterCakeCollections filters by category and search query', () => {
  const sample = [
    {
      id: '1',
      name: 'Cherry Lambeth Tier',
      category: 'Signature Tiered',
      flavourProfile: 'Madagascan Vanilla & Cherry',
      description: 'Hand-piped scalloped borders.',
    },
    {
      id: '2',
      name: 'Garden Rose Botanical',
      category: 'Botanical & Floral',
      flavourProfile: 'Sicilian Lemon & Elderflower',
      description: 'Pressed floral petals on ivory buttercream.',
    },
  ];

  assert.equal(filterCakeCollections(sample, 'All').length, 2);
  assert.equal(filterCakeCollections(sample, 'Botanical & Floral').length, 1);
  assert.equal(filterCakeCollections(sample, 'All', 'cherry').length, 1);
  assert.equal(filterCakeCollections(sample, 'Sweetheart', '').length, 0);
});

test('filterGalleryItems filters accurately with All option', () => {
  const gallery = [
    { id: 'g1', category: 'Wedding' },
    { id: 'g2', category: 'Sculptural' },
    { id: 'g3', category: 'Wedding' },
  ];
  assert.equal(filterGalleryItems(gallery, 'All').length, 3);
  assert.equal(filterGalleryItems(gallery, 'Wedding').length, 2);
  assert.equal(filterGalleryItems(gallery, 'Sculptural').length, 1);
});

test('filterFlavours filters by category and search keywords across sponge and filling', () => {
  const flavours = [
    {
      id: 'f1',
      name: 'Dark 70% Couverture & Morello Cherry',
      category: 'Chocolate',
      description: 'Rich single-origin cocoa layered with tart cherry compote.',
      cakeComponent: 'Single-origin dark chocolate sponge',
      fillingComponent: 'Morello cherry reduction & Chantilly',
      pairingSuggestion: 'Evening milestone birthdays',
    },
    {
      id: 'f2',
      name: 'Sicilian Lemon & Elderflower',
      category: 'Fruit-Inspired',
      description: 'Zesty citrus olive oil crumb.',
      cakeComponent: 'Lemon zest buttermilk sponge',
      fillingComponent: 'Pressed elderflower curd',
      pairingSuggestion: 'Garden weddings',
    },
  ];

  assert.equal(filterFlavours(flavours, 'All').length, 2);
  assert.equal(filterFlavours(flavours, 'Chocolate').length, 1);
  assert.equal(filterFlavours(flavours, 'All', 'elderflower').length, 1);
  assert.equal(filterFlavours(flavours, 'Seasonal', '').length, 0);
});

test('filterCollectionPackages and filterFaqs match category and query terms', () => {
  const packages = [
    { id: 'p1', collectionFamily: 'Signature' },
    { id: 'p2', collectionFamily: 'Minimalist' },
  ];
  assert.equal(filterCollectionPackages(packages, 'All').length, 2);
  assert.equal(filterCollectionPackages(packages, 'Minimalist').length, 1);

  const faqs = [
    {
      id: 'q1',
      category: 'Ordering',
      question: 'How early should I order?',
      answer: 'Four weeks prior for celebration cakes.',
    },
    {
      id: 'q2',
      category: 'Storage and Cake Care',
      question: 'Should buttercream cakes be refrigerated?',
      answer: 'Store chilled and temper before serving.',
    },
  ];
  assert.equal(filterFaqs(faqs, 'All').length, 2);
  assert.equal(filterFaqs(faqs, 'Ordering').length, 1);
  assert.equal(filterFaqs(faqs, 'All', 'temper').length, 1);
  assert.equal(filterFaqs(faqs, 'Wedding Cakes', 'temper').length, 0);
});

test('buildDesignStudioBriefSummary includes all configured design choices', () => {
  const summary = buildDesignStudioBriefSummary({
    occasion: 'Wedding',
    shape: 'Round Classic',
    tierCount: 'Three Tiers (45 – 90 guests)',
    colourPalette: 'Ivory & Blush Rose',
    frostingStyle: 'Silky Swiss Meringue Buttercream',
    decorationStyle: 'Hand-Piped Lambeth Vintage',
    cakeFlavour: 'Sicilian Lemon, Elderflower & Mascarpone',
    fillingPreference: 'Pressed Elderflower Curd & Light Mascarpone',
    servings: 75,
  });
  assert.ok(summary.includes('Round Classic'));
  assert.ok(summary.includes('75 servings'));
  assert.ok(summary.includes('Ivory & Blush Rose'));
  assert.ok(summary.includes('Hand-Piped Lambeth Vintage'));
});

test('calculatePortionEstimate returns accurate tier counts and weights', () => {
  const small = calculatePortionEstimate(14);
  assert.equal(small.tierCount, 1);
  assert.equal(small.categoryId, 'small');
  assert.equal(small.minWeightKg, '2.1');

  const medium = calculatePortionEstimate(30);
  assert.equal(medium.tierCount, 2);
  assert.equal(medium.categoryId, 'medium');

  const large3 = calculatePortionEstimate(65);
  assert.equal(large3.tierCount, 3);
  assert.equal(large3.categoryId, 'large');

  const large4 = calculatePortionEstimate(120);
  assert.equal(large4.tierCount, 4);
});

test('validateGeneralContact enforces required fields and optional phone validation', () => {
  const invalid = validateGeneralContact({
    fullName: '',
    email: 'not-an-email',
    phone: '12',
    subject: 'Hi',
    message: 'Short',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.subject);
  assert.ok(invalid.message);

  const validNoPhone = validateGeneralContact({
    fullName: 'Clara Bennett',
    email: 'clara@example.com',
    phone: '',
    subject: 'Studio Tasting Enquiry',
    message: 'Could we book a private tasting box for next month?',
  });
  assert.deepEqual(validNoPhone, {});
});

test('validateCustomCakeEnquiry validates all 14 structured fields', () => {
  const missing = validateCustomCakeEnquiry({
    fullName: '',
    email: 'bad',
    phone: '123',
    occasion: '',
    eventDate: '',
    servings: '2',
    cakeFlavour: '',
    fillingPreference: '',
    frostingPreference: '',
    colourPalette: '',
    cakeStyle: '',
    tierCount: '',
    budgetRange: '',
    designRequirements: 'Too short',
  });
  assert.equal(Object.keys(missing).length, 14);

  const valid = validateCustomCakeEnquiry({
    fullName: 'Eleanor Vance',
    email: 'eleanor@example.com',
    phone: '+1 555 234 5678',
    occasion: 'Birthday',
    eventDate: '2026-12-20',
    servings: '35',
    cakeFlavour: 'Madagascan Vanilla Bean',
    fillingPreference: 'Wild Strawberry Compote & Mascarpone',
    frostingPreference: 'Swiss Meringue Buttercream',
    colourPalette: 'Blush pink, ivory, and cherry crimson',
    cakeStyle: 'Hand-Piped Lambeth Vintage',
    tierCount: 'Two Tiers',
    budgetRange: '$250 – $450 (Bespoke Celebration)',
    designRequirements: 'Two-tier blush Lambeth piping with cherries and satin bows.',
  });
  assert.deepEqual(valid, {});
});

test('validateWeddingConsultation validates required bridal consultation fields', () => {
  const invalid = validateWeddingConsultation({
    fullName: 'A',
    email: 'invalid',
    phone: '',
    weddingDate: '',
    weddingVenue: '',
    guestCount: '4',
    cakeStyle: '',
    tierCount: '',
    preferredFlavours: '',
    designInspiration: '',
    consultationMethod: '',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.weddingDate);
  assert.ok(invalid.weddingVenue);
  assert.ok(invalid.guestCount);
  assert.ok(invalid.cakeStyle);
  assert.ok(invalid.tierCount);
  assert.ok(invalid.preferredFlavours);
  assert.ok(invalid.consultationMethod);

  const valid = validateWeddingConsultation({
    fullName: 'Claire & Thomas',
    email: 'claire@example.com',
    phone: '0412 345 678',
    weddingDate: '2027-05-15',
    weddingVenue: 'Conservatory Pavilion',
    guestCount: '110',
    cakeStyle: 'Four-Tier Silk Lambeth & Sugar Peonies',
    tierCount: 'Four Tiers',
    preferredFlavours: 'Sicilian Lemon & Elderflower + Pistachio Rose',
    designInspiration: 'Ivory linen palette with trailing jasmine.',
    consultationMethod: 'Private Studio Tasting & Design Consultation',
  });
  assert.deepEqual(valid, {});
});
