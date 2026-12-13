export interface StudioImageAsset {
  slotId: string;
  pageGroup:
    | 'Home'
    | 'Our Story'
    | 'Cake Collections'
    | 'Wedding Cakes'
    | 'Celebration Cakes'
    | 'Bespoke Creations'
    | 'Gallery'
    | 'Journal'
    | 'Flavours & Fillings'
    | 'Cake Design Studio'
    | 'Our Process'
    | 'Cake Care Guide'
    | 'Collections & Packages'
    | 'FAQs';
  title: string;
  alt: string;
  src?: string;
  aspectHint: '3:4' | '4:3' | '1:1' | '16:9';
  lightingNote: string;
  stylingNote: string;
  needsShootReplacement: boolean;
}

export interface CakeCatalogItem {
  id: string;
  name: string;
  category:
    | 'Signature Tiered'
    | 'Botanical & Floral'
    | 'Sweetheart'
    | 'Indulgence'
    | 'Sculptural';
  subtitle: string;
  description: string;
  flavourProfile: string;
  fillingOptions: string[];
  frostingFinish: string;
  tierRange: string;
  customisationNotes: string;
  idealOccasions: string[];
  asset: StudioImageAsset;
}

export interface FlavourPairing {
  id: string;
  name: string;
  sponge: string;
  filling: string;
  finish: string;
  note: string;
  seasonality: string;
}

export interface WeddingStyleShowcase {
  id: string;
  title: string;
  silhouette: string;
  description: string;
  finishes: string[];
  recommendedFlavours: string;
  tierGuide: string;
  asset: StudioImageAsset;
}

export interface CelebrationCategory {
  id: string;
  occasion: string;
  headline: string;
  description: string;
  popularFlavours: string;
  sizingTip: string;
  asset: StudioImageAsset;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Wedding' | 'Celebration' | 'Sculptural' | 'Craft & Detail';
  caption: string;
  details: string;
  asset: StudioImageAsset;
}

export interface JournalArticle {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedLabel: string;
  author: string;
  coverAsset?: StudioImageAsset;
  sections: {
    heading: string;
    body: string;
  }[];
  takeaway: string;
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  occasion: string;
  cakeSelected: string;
  quote: string;
  isSamplePreview: true;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  isFictionalPortfolio: true;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

// -----------------------------------------------------------------------------
// 30 UNIQUE STUDIO VISUAL ASSETS (12 Generated Photographs + 18 Shoot Specimen Plates)
// Never reused across sections.
// -----------------------------------------------------------------------------

export const STUDIO_ASSETS = {
  // HOME (5)
  homeHero: {
    slotId: 'BB-PHOTO-01',
    pageGroup: 'Home',
    title: 'Cherry Crown Lambeth Three-Tier',
    alt: 'Three-tier blush pink Lambeth celebration cake crowned with fresh glossy cherries and hand-piped buttercream swags on a ceramic pedestal',
    src: '/src/assets/images/hero_cherry_tier_cake_1796830988380.jpg',
    aspectHint: '3:4',
    lightingNote: 'Soft natural daylight',
    stylingNote: 'Ceramic pedestal, blush buttercream, Morello cherries',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  homeSignature: {
    slotId: 'BB-PHOTO-02',
    pageGroup: 'Home',
    title: 'Signature Celebration Tier',
    alt: 'Tall three-tier dusty-rose and cream vintage celebration cake with scalloped cherry-red piped borders and satin bows',
    src: '/src/assets/images/collection_signature_tier_1796830988912.jpg',
    aspectHint: '3:4',
    lightingNote: 'Warm directional studio light',
    stylingNote: 'Scalloped cherry borders, satin ribbons',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  homeFloral: {
    slotId: 'BB-PHOTO-03',
    pageGroup: 'Home',
    title: 'Botanical Rose Two-Tier',
    alt: 'Two-tier pale ivory and blush buttercream cake arranged with fresh pink garden roses and botanical reliefs on linen',
    src: '/src/assets/images/collection_floral_roses_1796830989225.jpg',
    aspectHint: '3:4',
    lightingNote: 'Diffused garden morning light',
    stylingNote: 'Fresh pink garden roses on ivory linen',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  homeSweetheart: {
    slotId: 'BB-PHOTO-04',
    pageGroup: 'Home',
    title: 'The Sweetheart Cherry Heart',
    alt: 'Pink heart-shaped vintage celebration cake topped with whipped cream swirls, glossy cherries, and crimson piped bows on a cherry platter',
    src: '/src/assets/images/collection_sweetheart_heart_1796830989955.jpg',
    aspectHint: '4:3',
    lightingNote: 'Crisp studio tabletop light',
    stylingNote: 'Heart sponge, Chantilly rosettes, stemmed cherries',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  homeDessertTable: {
    slotId: 'BB-PHOTO-05',
    pageGroup: 'Home',
    title: 'Garden Reception Dessert Table',
    alt: 'Blush pink strawberry celebration cake styled on an outdoor linen dessert table with garden roses, crystal champagne coupes, and cherry-red satin ribbons',
    src: '/src/assets/images/editorial_dessert_table_1796830990028.jpg',
    aspectHint: '4:3',
    lightingNote: 'Golden hour outdoor linen light',
    stylingNote: 'Crystal coupes, pressed linen, garden blooms',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  // OUR STORY (3)
  storyAtelierPiping: {
    slotId: 'BB-PHOTO-06',
    pageGroup: 'Our Story',
    title: 'Atelier Lambeth Piping Bench',
    alt: 'Pastry chef hands holding a brass piping bag applying delicate blush buttercream shell borders onto a two-tier cake on a ceramic turntable',
    src: '/src/assets/images/our_story_atelier_piping_1797088356214.jpg',
    aspectHint: '4:3',
    lightingNote: 'Sunlit workshop window shadows',
    stylingNote: 'Linen apron, brass tip, stoneware turntable',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  storyIngredientsPlate: {
    slotId: 'BB-PHOTO-07',
    pageGroup: 'Our Story',
    title: 'Cultured Butter & Orchard Provenance',
    alt: 'Overhead limestone flatlay showing split whole Madagascan vanilla pods, curled European cultured butter in a hammered copper bowl, speckled pasture eggs, sifted stone-milled flour, and fresh Morello cherries and raspberries',
    src: '/src/assets/images/story_ingredients_flatlay_1797091188647.jpg',
    aspectHint: '4:3',
    lightingNote: 'Soft overhead morning light on limestone',
    stylingNote: 'Whole vanilla pods, copper bowl, orchard berries',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  storyBenchPlate: {
    slotId: 'BB-PHOTO-08',
    pageGroup: 'Our Story',
    title: 'Piping Tips & Botanical Sketchbook',
    alt: 'Pastry chef hands piping ivory Swiss meringue shell swags onto a two-tier cake on a stoneware turntable beside brass piping nozzles and a hand-drawn sketchpad',
    src: '/src/assets/images/process_piping_craft_1797089498568.jpg',
    aspectHint: '4:3',
    lightingNote: 'Side-lit linen studio worktable',
    stylingNote: 'Hand-inked elevation drawings, brass nozzles',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  // CAKE COLLECTIONS (6)
  colChocolateGanache: {
    slotId: 'BB-PHOTO-09',
    pageGroup: 'Cake Collections',
    title: 'Classic Indulgence Dark Ganache',
    alt: 'Rich dark chocolate layered cake with silky ganache drip and blush raspberry buttercream filling served with a clean slice',
    src: '/src/assets/images/collection_chocolate_ganache_1796830992068.jpg',
    aspectHint: '1:1',
    lightingNote: 'Moody patisserie studio contrast',
    stylingNote: '70% couverture glaze with cut interior slice',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  colPearlLambeth: {
    slotId: 'BB-PHOTO-10',
    pageGroup: 'Cake Collections',
    title: 'Sovereign Pearl & Ribbon Tier',
    alt: 'Tall three-tier ivory Swiss meringue buttercream Lambeth cake with draped scalloped swags, white sugar pearl garlands, and burgundy velvet bows on an alabaster pedestal',
    src: '/src/assets/images/col_sovereign_pearl_1797091187893.jpg',
    aspectHint: '4:3',
    lightingNote: 'Soft studio wrap on alabaster plinth',
    stylingNote: 'Triple-draped swags, burgundy velvet ribbon',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  colBotanicalPeony: {
    slotId: 'BB-PHOTO-11',
    pageGroup: 'Cake Collections',
    title: 'Blush Peony & Pressed Meadow',
    alt: 'Two-tier pale ivory buttercream cake with hand-trowelled palette-knife texture, dusty blush sugar peonies, and trailing jasmine vines on natural linen',
    src: '/src/assets/images/col_botanical_peony_1797090749130.jpg',
    aspectHint: '4:3',
    lightingNote: 'Conservatory morning window light',
    stylingNote: 'Sugar peonies, organic palette-knife finish',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  colCrimsonHeart: {
    slotId: 'BB-PHOTO-12',
    pageGroup: 'Cake Collections',
    title: 'Crimson Velvet Heart Edition',
    alt: 'Blush-cream sculpted heart cake with deep cherry-crimson double-ruffle Lambeth piping, stemmed Morello cherries, and crimson satin bows on antique platter',
    src: '/src/assets/images/col_crimson_heart_1797090751212.jpg',
    aspectHint: '4:3',
    lightingNote: 'Warm editorial studio light',
    stylingNote: 'Double-ruffle border, crimson satin ribbons',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  colPistachioTier: {
    slotId: 'BB-PHOTO-13',
    pageGroup: 'Cake Collections',
    title: 'Pistachio & Orange Blossom Two-Tier',
    alt: 'Two-tier pale sage-ivory almond buttercream cake garnished with crushed roasted pistachios, candied blood orange slices, and edible white blossoms on travertine',
    src: '/src/assets/images/col_pistachio_tier_1797090749695.jpg',
    aspectHint: '4:3',
    lightingNote: 'Sunlit travertine tabletop',
    stylingNote: 'Crushed Bronte pistachios, candied blood orange',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  colMonolithPleat: {
    slotId: 'BB-PHOTO-14',
    pageGroup: 'Cake Collections',
    title: 'Atelier Architectural Pleat',
    alt: 'Tall single-tier double-barrel ivory buttercream cylinder cake sculpted with vertical fluted pleats and delicate 24k edible gold leaf on raw limestone',
    src: '/src/assets/images/col_atelier_monolith_1797091187343.jpg',
    aspectHint: '4:3',
    lightingNote: 'Raking side light emphasizing relief',
    stylingNote: 'Vertical comb flutes, delicate gold leaf',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  // WEDDING CAKES (4)
  wedIvoryLambeth: {
    slotId: 'BB-PHOTO-15',
    pageGroup: 'Wedding Cakes',
    title: 'Four-Tier Ivory Lambeth & Sugar Peonies',
    alt: 'Tall four-tier ivory Swiss meringue buttercream wedding cake on a fluted ceramic pedestal with intricate Lambeth swags and blush sugar peonies',
    src: '/src/assets/images/wedding_ivory_lambeth_tiers_1797088354798.jpg',
    aspectHint: '3:4',
    lightingNote: 'Natural manor window light',
    stylingNote: 'Fluted porcelain pedestal, trailing jasmine',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  wedPressedBotanical: {
    slotId: 'BB-PHOTO-16',
    pageGroup: 'Wedding Cakes',
    title: 'Garden Conservatory Pressed Floral',
    alt: 'Three-tier semi-smooth ivory buttercream wedding cake adorned with pressed pansies, dried blush rose petals, and green ferns on linen in sunlit conservatory',
    src: '/src/assets/images/wed_pressed_botanical_1797090748951.jpg',
    aspectHint: '4:3',
    lightingNote: 'Soft conservatory daylight',
    stylingNote: 'Pressed botanicals arranged vertically',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  wedSilkAtelier: {
    slotId: 'BB-PHOTO-17',
    pageGroup: 'Wedding Cakes',
    title: 'Minimalist Silk & Spacer Tier',
    alt: 'Tall three-tier matte ivory wedding cake separated by a clear floral riser filled with white garden roses and pleated translucent wafer-paper sails',
    src: '/src/assets/images/wed_silk_spacer_1797090750597.jpg',
    aspectHint: '4:3',
    lightingNote: 'Architectural plaster backdrop',
    stylingNote: 'Clear riser tier filled with white roses',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  wedReceptionTable: {
    slotId: 'BB-PHOTO-18',
    pageGroup: 'Wedding Cakes',
    title: 'Candlelit Estate Reception Display',
    alt: 'Blush pink tiered celebration cake styled on a linen reception dessert table surrounded by garden roses, crystal champagne coupes, and satin ribbons',
    src: '/src/assets/images/editorial_dessert_table_1796830990028.jpg',
    aspectHint: '4:3',
    lightingNote: 'Golden hour reception linen light',
    stylingNote: 'Pressed linen, crystal coupes, garden florals',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  // CELEBRATION CAKES (4)
  celFigBerry: {
    slotId: 'BB-PHOTO-19',
    pageGroup: 'Celebration Cakes',
    title: 'Fig, Raspberry & Burgundy Silk Tier',
    alt: 'Two-tier dusty blush and champagne buttercream celebration cake topped with halved fresh figs, glossy raspberries, edible gold leaf, and burgundy silk ribbon',
    src: '/src/assets/images/celebration_fig_berry_tier_1797088355689.jpg',
    aspectHint: '4:3',
    lightingNote: 'Diffused morning travertine light',
    stylingNote: 'Fresh figs, raspberries, burgundy silk bow',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  celBirthdayCrown: {
    slotId: 'BB-PHOTO-20',
    pageGroup: 'Celebration Cakes',
    title: 'Milestone Birthday Taper & Cherry Cake',
    alt: 'Tall blush-pink buttercream birthday cake with scalloped ivory Lambeth swags, dark stemmed cherries, and glowing dusty-rose beeswax tapers in warm dining light',
    src: '/src/assets/images/cel_birthday_tapers_1797090750646.jpg',
    aspectHint: '4:3',
    lightingNote: 'Warm intimate dining room glow',
    stylingNote: 'Slender pink tapers, cherry border',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  celBabyShower: {
    slotId: 'BB-PHOTO-21',
    pageGroup: 'Celebration Cakes',
    title: 'Chamomile Cloud Baby Shower Tier',
    alt: 'Delicate two-tier petal-pink and alabaster-ivory scalloped buttercream celebration cake garnished with fresh white chamomile daisies in sunlit conservatory daylight',
    src: '/src/assets/images/cel_chamomile_baby_1797091187976.jpg',
    aspectHint: '4:3',
    lightingNote: 'Airy morning daylight',
    stylingNote: 'Scalloped petal piping, fresh chamomile sprigs',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  celGraduationClassic: {
    slotId: 'BB-PHOTO-22',
    pageGroup: 'Celebration Cakes',
    title: 'Burgundy Crest Graduation Celebration',
    alt: 'Three-tier smooth ivory and blush celebration cake tied with a tailored burgundy satin ribbon bow on a stone plinth beside natural window light',
    src: '/src/assets/images/studio_architectural_tiers_1797089496579.jpg',
    aspectHint: '4:3',
    lightingNote: 'Clean editorial side light',
    stylingNote: 'Tailored burgundy silk bow, smooth architectural edges',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  // BESPOKE CREATIONS (3)
  bespPistachioSlice: {
    slotId: 'BB-PHOTO-23',
    pageGroup: 'Bespoke Creations',
    title: 'Pistachio & Raspberry Rose Cross-Section',
    alt: 'Freshly cut tall cake slice revealing four moist pistachio sponge layers alternating with tart raspberry compote, mascarpone cream, and pale-blush buttercream',
    src: '/src/assets/images/bespoke_pistachio_slice_1797088356082.jpg',
    aspectHint: '4:3',
    lightingNote: 'Macro directional window light',
    stylingNote: 'Speckled stoneware plate, brass fork',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  bespFrostingSwatches: {
    slotId: 'BB-PHOTO-24',
    pageGroup: 'Bespoke Creations',
    title: 'Buttercream Tinting & Texture Study',
    alt: 'Sunlit cake consultation linen desk displaying matte ceramic tier dummies, botanical colour swatch cards, hand-inked cake sketches, and dusty-rose silk ribbons',
    src: '/src/assets/images/faq_atelier_desk_1797091189399.jpg',
    aspectHint: '4:3',
    lightingNote: 'Soft neutral daylight',
    stylingNote: 'Botanical tint swatches, ceramic tier dummies',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  bespTierArchitecture: {
    slotId: 'BB-PHOTO-25',
    pageGroup: 'Bespoke Creations',
    title: 'Multi-Tier Proportion & Dowel Blueprint',
    alt: 'Minimalist two-tier matte ivory Swiss meringue cake finished with edible pearl accents and soft blush orchids showing clean tier height proportions',
    src: '/src/assets/images/packages_minimalist_pearl_1797089499940.jpg',
    aspectHint: '4:3',
    lightingNote: 'Clean studio wrap lighting',
    stylingNote: 'Double-barrel tier height proportions',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  // GALLERY (3)
  galSculpturalWafer: {
    slotId: 'BB-PHOTO-26',
    pageGroup: 'Gallery',
    title: 'Pleated Wafer Sail & Dried Rose Monolith',
    alt: 'Avant-garde sculptural white celebration cake featuring translucent pleated wafer-paper sails, textured buttercream, and pressed dried rose petals',
    src: '/src/assets/images/gallery_sculptural_wafer_1797088358139.jpg',
    aspectHint: '3:4',
    lightingNote: 'Dramatic plaster-wall side light',
    stylingNote: 'Hand-pleated rice paper sails, stone plinth',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  galLambethMacro: {
    slotId: 'BB-PHOTO-27',
    pageGroup: 'Gallery',
    title: 'Macro Lambeth Shell & Sugar Pearl Detail',
    alt: 'Extreme macro close-up of layered ivory and dusty-rose hand-piped Lambeth shell borders, drop-strings, pleated ruffles, and iridescent micro sugar pearls',
    src: '/src/assets/images/gal_lambeth_macro_1797091189473.jpg',
    aspectHint: '3:4',
    lightingNote: 'Raking macro shadow study',
    stylingNote: '18-point star tip relief work',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  galEstateCutting: {
    slotId: 'BB-PHOTO-28',
    pageGroup: 'Gallery',
    title: 'Terrace Champagne & Cake Cutting',
    alt: 'Clean slices cut from a two-tier pale blush buttercream and vanilla berry celebration cake using a silver cake server onto porcelain plates',
    src: '/src/assets/images/care_cake_slicing_1797089497178.jpg',
    aspectHint: '4:3',
    lightingNote: 'Late afternoon linen table light',
    stylingNote: 'Silver cake server, porcelain tasting plates',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  // JOURNAL (2)
  jourTastingFlight: {
    slotId: 'BB-PHOTO-29',
    pageGroup: 'Journal',
    title: 'The Seasonal Tasting Flight Flatlay',
    alt: 'Overhead flatlay of a luxury wedding cake tasting flight on cream ceramic plates with six square cake samples, compote jars, cherries, and garden roses',
    src: '/src/assets/images/journal_tasting_flight_1797088358876.jpg',
    aspectHint: '4:3',
    lightingNote: 'Crisp overhead natural daylight',
    stylingNote: 'Six tasting squares, tasting card, heirloom forks',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,

  jourOrchardCompote: {
    slotId: 'BB-PHOTO-30',
    pageGroup: 'Journal',
    title: 'Copper-Pan Orchard Compote Preserving',
    alt: 'Overhead flatlay of fresh Morello cherries, wild raspberries, cultured butter curls in copper bowl, split vanilla beans, and stone-milled flour on limestone',
    src: '/src/assets/images/story_ingredients_flatlay_1797091188647.jpg',
    aspectHint: '4:3',
    lightingNote: 'Crisp morning orchard prep light',
    stylingNote: 'Copper bowl, whole vanilla pods, fresh cherries',
    needsShootReplacement: false,
  } satisfies StudioImageAsset,
};

export const CAKE_COLLECTION_CATEGORIES = [
  'All',
  'Signature Tiered',
  'Botanical & Floral',
  'Sweetheart',
  'Indulgence',
  'Sculptural',
] as const;

export const FULL_CAKE_CATALOG: CakeCatalogItem[] = [
  {
    id: 'sovereign-pearl-lambeth',
    name: 'The Sovereign Lambeth',
    category: 'Signature Tiered',
    subtitle: 'Triple-draped swags & satin ribbons',
    description:
      'A towering silhouette dressed in cascading scalloped Swiss meringue swags, delicate pearl sugar garlands, and hand-tied silk ribbons.',
    flavourProfile: 'Madagascan Vanilla Bean & Wild Strawberry',
    fillingOptions: [
      'Wild Strawberry Compote & Whipped Mascarpone',
      'Morello Cherry Preserve & Chantilly',
      'Salted Caramel & Hazelnut Praline',
    ],
    frostingFinish: 'Silky Swiss meringue buttercream with Lambeth relief piping',
    tierRange: 'Two to four tiers (30 – 110+ servings)',
    customisationNotes:
      'Ribbon hues, piping density, and custom sugar script plaques can be matched to stationery or table linen.',
    idealOccasions: ['Wedding', 'Milestone Birthday', 'Anniversary'],
    asset: STUDIO_ASSETS.colPearlLambeth,
  },
  {
    id: 'blush-peony-meadow',
    name: 'Blush Peony & Pressed Meadow',
    category: 'Botanical & Floral',
    subtitle: 'Sugar peonies & organic buttercream',
    description:
      'Hand-trowelled ivory buttercream layered with translucent sugar peonies, pressed meadow blossoms, and delicate green jasmine sprigs.',
    flavourProfile: 'Sicilian Lemon, Elderflower & Mascarpone',
    fillingOptions: [
      'Pressed Elderflower Curd & Mascarpone Mousse',
      'Yuzu Cream & White Peach Compote',
      'Vanilla Bean & Raspberry Curd',
    ],
    frostingFinish: 'Soft palette-knife Swiss meringue buttercream',
    tierRange: 'One to three tiers (18 – 85 servings)',
    customisationNotes:
      'Seasonal floral palette tailored in blush, champagne, ivory, or dusty terracotta tones.',
    idealOccasions: ['Wedding', 'Baby Shower', 'Engagement'],
    asset: STUDIO_ASSETS.colBotanicalPeony,
  },
  {
    id: 'crimson-velvet-sweetheart',
    name: 'Crimson Bow Sweetheart',
    category: 'Sweetheart',
    subtitle: 'Sculpted heart with vintage ruffles',
    description:
      'Our romantic sculpted heart sponge framed in double-tiered vintage shell ruffles, piped crimson ribbons, and fresh stemmed orchard cherries.',
    flavourProfile: 'Cherry Almond Sponge & Chantilly Cream',
    fillingOptions: [
      'Morello Cherry Compote & Kirsch Chantilly',
      'Dark Chocolate Ganache & Raspberry',
      'Strawberry Shortcake Diplomat Cream',
    ],
    frostingFinish: 'Whipped Chantilly & Swiss meringue hybrid border piping',
    tierRange: 'Single or double-height heart tier (10 – 26 servings)',
    customisationNotes:
      'Includes optional hand-piped script inscription on top in burgundy or ivory icing.',
    idealOccasions: ['Anniversary', 'Engagement', 'Birthday'],
    asset: STUDIO_ASSETS.colCrimsonHeart,
  },
  {
    id: 'velvet-couverture-indulgence',
    name: '70% Couverture & Raspberry Rose',
    category: 'Indulgence',
    subtitle: 'Deep dark cocoa & tart berry silk',
    description:
      'Four rich layers of single-origin dark cocoa sponge alternated with whipped chocolate ganache and fragrant raspberry-rose buttercream.',
    flavourProfile: 'Dark 70% Couverture & Raspberry Rose',
    fillingOptions: [
      'Whipped 70% Ganache & Raspberry Rose Buttercream',
      'Espresso Caramel & Dark Chocolate Fudge',
      'Morello Cherry & Bitter Cocoa Cream',
    ],
    frostingFinish: 'Mirror ganache glaze over blush berry buttercream',
    tierRange: 'One or two tiers (12 – 42 servings)',
    customisationNotes:
      'Available with shaved chocolate curls, fresh berries, or gilded gold-leaf garnish.',
    idealOccasions: ['Birthday', 'Anniversary', 'Graduation'],
    asset: STUDIO_ASSETS.colChocolateGanache,
  },
  {
    id: 'pistachio-orange-blossom',
    name: 'Bronte Pistachio & Blossom',
    category: 'Botanical & Floral',
    subtitle: 'Nutty crumb & citrus cream',
    description:
      'Tender ground pistachio sponge infused with orange blossom water, layered with ivory diplomat cream and tart cranberry-raspberry jam.',
    flavourProfile: 'Roasted Pistachio & White Chocolate Cream',
    fillingOptions: [
      'Ivory Chocolate Diplomat & Cranberry Compote',
      'Rosewater Mascarpone & Crushed Pistachio',
      'Sicilian Blood Orange Curd',
    ],
    frostingFinish: 'Textured almond-cream buttercream with crushed nut rim',
    tierRange: 'One to three tiers (14 – 75 servings)',
    customisationNotes:
      'Can be finished with candied citrus rings, edible petals, or clean minimalist ridges.',
    idealOccasions: ['Wedding', 'Birthday', 'Baby Shower'],
    asset: STUDIO_ASSETS.colPistachioTier,
  },
  {
    id: 'atelier-pleated-monolith',
    name: 'Atelier Architectural Pleat',
    category: 'Sculptural',
    subtitle: 'Fluted relief & edible gold leaf',
    description:
      'Tall double-barrel proportions sculpted with crisp vertical buttercream flutes, translucent wafer accents, and hand-applied 24k edible gold leaf.',
    flavourProfile: 'Brown Butter Vanilla & Fig Honey',
    fillingOptions: [
      'Roasted Fig Compote & Honey Mascarpone',
      'Madagascan Vanilla & Salted Caramel',
      'Earl Grey Tea & Blackberry Curd',
    ],
    frostingFinish: 'Architectural fluted Swiss meringue with brushed gold leaf',
    tierRange: 'Extended single or two tiers (20 – 55 servings)',
    customisationNotes:
      'Ideal for gallery-style receptions, modern weddings, and architectural milestone tables.',
    idealOccasions: ['Wedding', 'Graduation', 'Milestone Birthday'],
    asset: STUDIO_ASSETS.colMonolithPleat,
  },
];

export const FLAVOUR_PAIRINGS: FlavourPairing[] = [
  {
    id: 'vanilla-strawberry',
    name: 'Madagascan Vanilla Bean & Wild Strawberry',
    sponge: 'Light vanilla buttermilk sponge',
    filling: 'Slow-simmered strawberry compote & whipped mascarpone',
    finish: 'Silky Swiss meringue buttercream',
    note: 'Bright, nostalgic, and balanced for weddings and daytime garden parties.',
    seasonality: 'Year-round signature',
  },
  {
    id: 'cherry-almond',
    name: 'Cherry Almond Sponge & Chantilly Cream',
    sponge: 'Tender toasted almond crumb',
    filling: 'Morello cherry preserve & kirsch-kissed Chantilly',
    finish: 'Blush vanilla buttercream piping',
    note: 'Inspired by vintage patisserie classics with a vibrant orchard finish.',
    seasonality: 'Spring & Summer favourite',
  },
  {
    id: 'chocolate-raspberry',
    name: 'Dark 70% Couverture & Raspberry Rose',
    sponge: 'Moist single-origin cocoa sponge',
    filling: 'Whipped dark chocolate ganache & raspberry buttercream',
    finish: 'Velvet ganache glaze with berry garnish',
    note: 'Deep cocoa richness lifted by a delicate berry tang.',
    seasonality: 'Year-round signature',
  },
  {
    id: 'lemon-elderflower',
    name: 'Sicilian Lemon, Elderflower & Mascarpone',
    sponge: 'Zesty lemon & olive oil sponge',
    filling: 'Pressed elderflower curd & light cream cheese mousse',
    finish: 'Botanical pale-ivory buttercream',
    note: 'Fragrant, citrus-forward, and effortlessly refreshing.',
    seasonality: 'Spring & Autumn garden weddings',
  },
  {
    id: 'pistachio-rose',
    name: 'Roasted Pistachio & White Chocolate Cream',
    sponge: 'Ground Mediterranean pistachio sponge',
    filling: 'Ivory chocolate diplomat cream & tart cranberry jam',
    finish: 'Blush-tinted almond buttercream',
    note: 'Nutty depth paired with a cloud-soft creamy centre.',
    seasonality: 'Autumn & Winter edition',
  },
  {
    id: 'brown-butter-fig',
    name: 'Brown Butter Hazelnut & Roasted Fig',
    sponge: 'Caramelised brown-butter sponge',
    filling: 'Spiced black mission fig compote & praline mascarpone',
    finish: 'Champagne Swiss meringue buttercream',
    note: 'Warm, nuanced complexity crafted for candlelit evening celebrations.',
    seasonality: 'Autumn & Winter edition',
  },
];

export const WEDDING_SHOWCASES: WeddingStyleShowcase[] = [
  {
    id: 'heritage-lambeth',
    title: 'Heritage Lambeth Elegance',
    silhouette: 'Three to Five Tiers · Draped Swags',
    description:
      'Inspired by heirloom bridal patisserie, featuring hand-piped double scallops, fine drop-string piping, and silk ribbon bows tailored to your bridal palette.',
    finishes: ['Piped shell garlands', 'Pearl sugar accents', 'Silk satin bows'],
    recommendedFlavours: 'Madagascan Vanilla Bean & Wild Strawberry',
    tierGuide: '80 – 160 guests',
    asset: STUDIO_ASSETS.wedIvoryLambeth,
  },
  {
    id: 'pressed-botanical',
    title: 'Garden Botanical & Pressed Florals',
    silhouette: 'Two to Four Tiers · Organic Texture',
    description:
      'Delicate palette-knife Swiss meringue finished with seasonal pressed blooms, trailing jasmine vines, and handcrafted sugar garden roses.',
    finishes: ['Pressed edible florals', 'Handcrafted sugar peonies', 'Satin buttercream'],
    recommendedFlavours: 'Sicilian Lemon, Elderflower & Mascarpone',
    tierGuide: '45 – 110 guests',
    asset: STUDIO_ASSETS.wedPressedBotanical,
  },
  {
    id: 'architectural-modern',
    title: 'Sculptural Architectural Tiers',
    silhouette: 'Extended Heights · Wafer & Spacer Risers',
    description:
      'Elongated proportions elevated on crystal-clear floral risers, draped with translucent pleated rice-paper sails and wisps of 24k gold leaf.',
    finishes: ['Pleated wafer sails', 'Acrylic floral separators', '24k edible gold leaf'],
    recommendedFlavours: 'Roasted Pistachio & White Chocolate Cream',
    tierGuide: '60 – 140 guests',
    asset: STUDIO_ASSETS.wedSilkAtelier,
  },
  {
    id: 'estate-table-styling',
    title: 'Complete Reception Table Styling',
    silhouette: 'Centrepiece + Cutting & Tasting Suite',
    description:
      'Coordinated cake presentation designed in tandem with your florist and planner—matching ceramic pedestals, taper candles, and cutting slices.',
    finishes: ['Curated ceramic pedestals', 'Matching dessert table plates', 'Dietary mini tiers'],
    recommendedFlavours: 'Bespoke multi-tier flavour split',
    tierGuide: 'Custom to venue scale',
    asset: STUDIO_ASSETS.wedReceptionTable,
  },
];

export const CELEBRATION_CATEGORIES: CelebrationCategory[] = [
  {
    id: 'birthdays',
    occasion: 'Birthdays',
    headline: 'Milestone Birthdays & Private Dinners',
    description:
      'From intimate 21st and 30th dinner tables to grand 50th soirée centrepieces—designed with vintage Lambeth piping, tall tapers, and custom piped inscriptions.',
    popularFlavours: 'Cherry Almond Chantilly · Dark 70% Couverture & Raspberry',
    sizingTip: 'Single extended tier (12–20 guests) or two-tier silhouette (25–45 guests).',
    asset: STUDIO_ASSETS.celBirthdayCrown,
  },
  {
    id: 'anniversaries',
    occasion: 'Anniversaries',
    headline: 'Anniversaries & Romantic Milestones',
    description:
      'Sculpted sweetheart hearts and champagne-blush tiered cakes dressed with halved fresh figs, wild berries, and trailing burgundy satin ribbons.',
    popularFlavours: 'Brown Butter & Roasted Fig · Madagascan Vanilla Strawberry',
    sizingTip: 'Petite 6-inch heart (8–14 guests) or signature two-tier anniversary centerpiece.',
    asset: STUDIO_ASSETS.celFigBerry,
  },
  {
    id: 'graduations',
    occasion: 'Graduations',
    headline: 'Graduations & Academic Honours',
    description:
      'Refined celebratory cakes featuring embossed wafer medallions, monogrammed ribbon bands, and clean architectural edges worthy of years of dedication.',
    popularFlavours: 'Dark 70% Couverture · Roasted Pistachio & White Chocolate',
    sizingTip: 'Single or two-tier design feeding 15 to 50 family and friends.',
    asset: STUDIO_ASSETS.celGraduationClassic,
  },
  {
    id: 'baby-showers',
    occasion: 'Baby Showers',
    headline: 'Baby Showers & Naming Celebrations',
    description:
      'Airy petal-soft buttercream clouds adorned with tiny chamomile daisies, delicate scalloped trims, and pastel-tinted Chantilly rosettes.',
    popularFlavours: 'Sicilian Lemon & Elderflower · Wild Strawberry Mascarpone',
    sizingTip: 'Two-tier pastel garden cake ideal for 20–40 afternoon tea guests.',
    asset: STUDIO_ASSETS.celBabyShower,
  },
  {
    id: 'special-celebrations',
    occasion: 'Other',
    headline: 'Engagements, Bridal Showers & Soirées',
    description:
      'Every joyful chapter deserves its own custom edible sculpture—from engagement toasts and bridal luncheons to intimate gallery openings.',
    popularFlavours: 'Custom seasonal tasting blend tailored to your menu',
    sizingTip: 'Fully bespoke sizing from petite 8-guest cakes to multi-tier displays.',
    asset: STUDIO_ASSETS.homeSweetheart,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Pleated Wafer Sail Monolith',
    category: 'Sculptural',
    caption: 'Architectural ivory buttercream with hand-pleated wafer-paper sails and dried rose petals.',
    details: 'Two extended tiers · Textured Swiss meringue · Dried crimson rose',
    asset: STUDIO_ASSETS.galSculpturalWafer,
  },
  {
    id: 'gal-2',
    title: 'Macro Lambeth Relief Detail',
    category: 'Craft & Detail',
    caption: 'Close-up study of triple-layered star-tip shells, drop-strings, and micro sugar pearls.',
    details: 'Hand-piped Lambeth artistry · Natural berry tinting',
    asset: STUDIO_ASSETS.galLambethMacro,
  },
  {
    id: 'gal-3',
    title: 'Terrace Reception Cake Cutting',
    category: 'Wedding',
    caption: 'Stone-terrace reception styling pairing tiered patisserie with crystal coupes and garden florals.',
    details: 'Estate wedding installation · Custom pedestal styling',
    asset: STUDIO_ASSETS.galEstateCutting,
  },
  {
    id: 'gal-4',
    title: 'Four-Tier Manor Wedding Cake',
    category: 'Wedding',
    caption: 'Ivory Swiss meringue tiers with trailing jasmine vines and sculpted sugar peonies.',
    details: 'Four tiers · 110 servings · Lemon & Elderflower + Vanilla Strawberry',
    asset: STUDIO_ASSETS.wedIvoryLambeth,
  },
  {
    id: 'gal-5',
    title: 'Fig, Raspberry & Burgundy Silk',
    category: 'Celebration',
    caption: 'Blush-champagne celebration cake topped with halved black figs, gold leaf, and silk ribbon.',
    details: 'Two tiers · 35 servings · Brown Butter & Roasted Fig',
    asset: STUDIO_ASSETS.celFigBerry,
  },
  {
    id: 'gal-6',
    title: 'Pistachio & Raspberry Interior Crumb',
    category: 'Craft & Detail',
    caption: 'Four moist layers of roasted pistachio crumb alternating with tart raspberry compote and mascarpone.',
    details: 'Cut study · Balanced sponge-to-filling ratio',
    asset: STUDIO_ASSETS.bespPistachioSlice,
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-1',
    slug: 'tasting-flight-pairing-guide',
    category: 'Flavour Combinations',
    title: 'Composing a Seasonal Wedding Cake Tasting Flight',
    excerpt:
      'How to balance bright citrus curds, deep couverture ganaches, and delicate nut sponges so every tier feels distinct yet cohesive.',
    readTime: '5 min read',
    publishedLabel: 'Atelier Journal · Issue 06',
    author: 'Camille Laurent, Head Pastry Chef',
    coverAsset: STUDIO_ASSETS.jourTastingFlight,
    sections: [
      {
        heading: '1. Contrast Richness Across Tiers',
        body: 'When commissioning a two- or three-tier celebration cake, guests rarely experience only one slice—they taste across the table. We pair one bright, floral tier such as Sicilian Lemon & Elderflower beside a deeper, comforting anchor like Roasted Pistachio or 70% Dark Couverture.',
      },
      {
        heading: '2. Why Compote Acidity Matters',
        body: 'Swiss meringue buttercream relies on cultured European butter and slow-whipped egg whites for its silkiness. Adding a tart orchard compote—Morello cherry, wild strawberry, or cranberry—cuts through the richness and leaves a clean, refreshing finish on the palate.',
      },
      {
        heading: '3. Pairing With Your Reception Menu',
        body: 'Consider what precedes the cake cutting. After a rich plated main course, citrus-forward and stone-fruit sponges lift the evening; for late-night espresso service, dark chocolate and brown-butter hazelnut notes shine brightest.',
      },
    ],
    takeaway:
      'Request a curated tasting flight 3–6 months ahead of your wedding date to sample six seasonal sponge and compote pairings side by side.',
  },
  {
    id: 'art-2',
    slug: 'orchard-compotes-from-scratch',
    category: 'Behind-the-Scenes Craftsmanship',
    title: 'Inside the Copper Pan: Slow-Simmered Orchard Compotes',
    excerpt:
      'Why we never use artificial extracts or commercial jams, and how whole fruit reduction transforms the heart of every sponge.',
    readTime: '4 min read',
    publishedLabel: 'Atelier Journal · Issue 05',
    author: 'Bespoke Bakery Studio Notes',
    coverAsset: STUDIO_ASSETS.jourOrchardCompote,
    sections: [
      {
        heading: 'Small-Batch Fruit Reduction',
        body: 'Every compote begins at dawn in wide copper pans. Whole pitted Morello cherries, figs, or wild strawberries macerate overnight with raw cane sugar and split Madagascan vanilla pods before gently simmering until glossy.',
      },
      {
        heading: 'Balancing Moisture Without Soggy Crumb',
        body: 'A great celebration cake holds tall, architectural proportions while remaining cloud-soft when sliced. By reducing our fruit fillings to an exact natural pectin set, the compote stays neatly suspended between layers of diplomat cream.',
      },
    ],
    takeaway:
      'Every filling inside our studio is prepared in-house within 48 hours of assembly so natural fruit aroma reaches your celebration table at peak freshness.',
  },
  {
    id: 'art-3',
    slug: 'lambeth-piping-revival',
    category: 'Cake Decoration',
    title: 'The Return of Hand-Piped Lambeth Artistry',
    excerpt:
      'From 1930s patisserie manuals to modern candlelit tables—why draped swags, shell borders, and satin bows feel timeless.',
    readTime: '6 min read',
    publishedLabel: 'Atelier Journal · Issue 04',
    author: 'Camille Laurent, Head Pastry Chef',
    sections: [
      {
        heading: 'Architecture in Buttercream',
        body: 'Named after Joseph Lambeth’s 1934 patisserie treatise, Lambeth decorating builds three-dimensional relief directly onto chilled buttercream using layered star, petal, and fine writing nozzles.',
      },
      {
        heading: 'Editorial Restraint Meets Heritage Craft',
        body: 'Rather than overwhelming a cake with clashing tones, our modern studio approach keeps the palette disciplined: dusty rose, alabaster ivory, and deep cherry-crimson accents softened with silk satin bows.',
      },
    ],
    takeaway:
      'Lambeth piping pairs effortlessly with both vintage sweetheart hearts and towering four-tier wedding centrepieces.',
  },
  {
    id: 'art-4',
    slug: 'designing-wedding-cake-proportions',
    category: 'Wedding Cake Inspiration',
    title: 'Proportion, Pedestals & Lighting for Wedding Cakes',
    excerpt:
      'How tier height, linen draping, and natural window placement turn your cake into an architectural focal point in photographs.',
    readTime: '5 min read',
    publishedLabel: 'Atelier Journal · Issue 03',
    author: 'Julian Mercer, Creative Director',
    sections: [
      {
        heading: 'Double-Barrel Heights & Visual Breathing Room',
        body: 'Standard four-inch tiers often look squat inside high-ceilinged reception halls. Extending each tier to five or six inches creates graceful vertical rhythm that frames floral installations without crowding the table.',
      },
      {
        heading: 'Selecting the Right Plinth',
        body: 'A fluted ceramic pedestal adds romantic elevation to a two- or three-tier design, whereas a low raw travertine slab grounds heavy four-tier structures safely while echoing natural stone interiors.',
      },
    ],
    takeaway:
      'Share photos of your reception room, table linen, and floral moodboard during your wedding consultation so proportions are tailored to the exact space.',
  },
  {
    id: 'art-5',
    slug: 'autumn-winter-celebration-palettes',
    category: 'Seasonal Celebrations',
    title: 'Autumn & Winter Table Palettes: Figs, Velvet & Gold',
    excerpt:
      'Embracing darker orchard fruits, toasted hazelnut sponges, and burgundy silk ribbons for cooler-month dinner parties.',
    readTime: '4 min read',
    publishedLabel: 'Atelier Journal · Issue 02',
    author: 'Elena Vance, Pastry Stylist',
    sections: [
      {
        heading: 'Tactile Garnishes Over Summer Blooms',
        body: 'When garden roses step back in late autumn, halved black mission figs, ruby pomegranate seeds, and clusters of deep raspberries bring rich jewelled colour naturally to pale champagne buttercream.',
      },
      {
        heading: 'Warm Metallic Accents',
        body: 'Pairing matte burgundy silk ribbons with subtle flakes of 24k edible gold leaf catches warm candlelit reflections across evening anniversary and milestone birthday tables.',
      },
    ],
    takeaway:
      'Seasonal fruit garnishes let your cake mirror the warmth of your dinner menu without relying on synthetic food dyes.',
  },
  {
    id: 'art-6',
    slug: 'planning-your-bespoke-cake-brief',
    category: 'Cake Design Inspiration',
    title: 'How to Prepare an Inspiring Bespoke Cake Brief',
    excerpt:
      'Five simple details—from guest count to fabric swatches—that help our pastry designers sketch a cake made unmistakably for you.',
    readTime: '4 min read',
    publishedLabel: 'Atelier Journal · Issue 01',
    author: 'Bespoke Bakery Studio Notes',
    sections: [
      {
        heading: 'Start With Mood, Not Just a Reference Photo',
        body: 'Stationery, ribbon samples, table linens, and floral stems tell us far more about your celebration’s atmosphere than copying an existing cake verbatim.',
      },
      {
        heading: 'Confirm Guest Count & Serving Style Early',
        body: 'Whether your cake is served as the plated dessert (approx. 180–200g per guest) or offered as cocktail-hour finger slices determines ideal tier diameters from the outset.',
      },
    ],
    takeaway:
      'Use our Custom Cake Enquiry brief to share colour cues, flavours, and guest count—our studio responds with a tailored sketch and quote.',
  },
];

export const STUDIO_PROMISES = [
  {
    number: '01',
    title: 'Handcrafted with Care',
    description: 'Every cake is thoughtfully created with attention to detail.',
  },
  {
    number: '02',
    title: 'Designs Made Personal',
    description: 'Custom designs inspired by your celebration and preferences.',
  },
  {
    number: '03',
    title: 'Beautiful Ingredients',
    description: 'A focus on quality ingredients and delightful flavours.',
  },
  {
    number: '04',
    title: 'Made for Your Moments',
    description: 'Cakes designed to become part of your favourite memories.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Camille Laurent',
    role: 'Founder & Head Pastry Chef (Portfolio Profile)',
    specialty: 'Heritage Lambeth piping & seasonal fruit compotes',
    bio: 'Trained in classic French patisserie and sugar artistry, Camille leads flavour development and custom tier architecture for weddings and milestone gatherings.',
    isFictionalPortfolio: true,
  },
  {
    id: 'team-2',
    name: 'Julian Mercer',
    role: 'Creative Director & Sculptural Designer (Portfolio Profile)',
    specialty: 'Architectural silhouettes & wafer-paper forms',
    bio: 'With a background in spatial design and botanical styling, Julian translates floral palettes, venue lighting, and stationery into cohesive cake sketches.',
    isFictionalPortfolio: true,
  },
  {
    id: 'team-3',
    name: 'Elena Vance',
    role: 'Lead Sugar Florist & Finishing Artist (Portfolio Profile)',
    specialty: 'Handcrafted sugar peonies & silk table presentation',
    bio: 'Specialising in lifelike botanical sugar work and Swiss meringue palette-knife textures, Elena oversees final finishing and white-glove venue setup.',
    isFictionalPortfolio: true,
  },
];

export const SIZE_GUIDE_CATEGORIES = [
  {
    id: 'small' as const,
    title: 'Small Celebrations',
    suitability: 'Suitable for intimate gatherings.',
    tiersLabel: 'Single Tier (6" – 7" approx.)',
    approximateGuests: 'Approx. 8 – 18 guests',
    approximateWeight: 'Approx. 1.5 – 3.0 kg',
    notes: 'Ideal for dinner parties, intimate birthdays, and sweetheart tables.',
  },
  {
    id: 'medium' as const,
    title: 'Medium Celebrations',
    suitability: 'Suitable for family celebrations and small parties.',
    tiersLabel: 'Two Tiers (6" + 8" approx.)',
    approximateGuests: 'Approx. 20 – 40 guests',
    approximateWeight: 'Approx. 3.5 – 6.5 kg',
    notes: 'Balanced height for milestone birthdays, engagements, and baby showers.',
  },
  {
    id: 'large' as const,
    title: 'Large Celebrations',
    suitability: 'Suitable for weddings and larger events.',
    tiersLabel: 'Three+ Tiers (6" + 8" + 10" approx.)',
    approximateGuests: 'Approx. 45 – 90+ guests',
    approximateWeight: 'Approx. 7.0 – 15.0+ kg',
    notes: 'Grand statement silhouettes tailored with custom tier spacing and extra tasting slices.',
  },
];

export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    customerName: 'Claire & Thomas — Sample Client Note',
    occasion: 'Estate Wedding Reception',
    cakeSelected: 'Three-Tier Heritage Lambeth',
    quote:
      'Sample layout for verified bridal feedback. Replace this quote with an authentic client review covering tasting consultations, Lambeth piping details, and seamless reception delivery.',
    isSamplePreview: true,
  },
  {
    id: 'sample-2',
    customerName: 'Hannah M. — Sample Client Note',
    occasion: '30th Birthday Candlelit Dinner',
    cakeSelected: 'Crimson Bow Sweetheart',
    quote:
      'Sample layout for verified celebration feedback. Populate with genuine customer praise describing the almond cherry sponge, silky Chantilly balance, and personalised piping.',
    isSamplePreview: true,
  },
  {
    id: 'sample-3',
    customerName: 'Sophia & Daniel — Sample Client Note',
    occasion: 'Fifth Anniversary Soirée',
    cakeSelected: 'Fig, Raspberry & Burgundy Silk Tier',
    quote:
      'Sample layout for verified event feedback. Update with real post-celebration client reflections prior to public studio launch.',
    isSamplePreview: true,
  },
  {
    id: 'sample-4',
    customerName: 'Amelia R. — Sample Client Note',
    occasion: 'Garden Baby Shower',
    cakeSelected: 'Blush Peony & Pressed Meadow',
    quote:
      'Sample layout for verified baby shower feedback. Add an authentic note highlighting delicate lemon elderflower flavour and floral styling.',
    isSamplePreview: true,
  },
];

export const STUDIO_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How far in advance should I book a custom or wedding cake?',
    answer:
      'For bespoke celebration cakes, we recommend reaching out 3 to 6 weeks prior to your event date. For multi-tier wedding cakes and private tasting consultations, 3 to 9 months ahead helps reserve your preferred date—though we always accommodate short-notice studio openings when available.',
  },
  {
    id: 'faq-2',
    question: 'Do you offer tasting boxes or private wedding consultations?',
    answer:
      'Yes. Couples commissioning a wedding cake may request either a private studio tasting and sketch consultation or a curated six-flavour tasting flight box to enjoy at home. Use our Wedding Consultation form to select your preferred format.',
  },
  {
    id: 'faq-3',
    question: 'Can you accommodate dietary preferences or allergen requirements?',
    answer:
      'Our studio can craft select sponge recipes without gluten-containing ingredients or dairy upon prior notice. Because we work with tree nuts, dairy, wheat, and eggs in our shared patisserie kitchen, please note any severe allergies in your enquiry so we can advise safely.',
  },
  {
    id: 'faq-4',
    question: 'How do studio collection and venue delivery work?',
    answer:
      'Single-tier celebration cakes are packaged in chilled presentation boxes for careful studio collection. Multi-tier wedding and statement cakes include dedicated temperature-controlled delivery and on-site placement by our pastry team.',
  },
  {
    id: 'faq-5',
    question: 'Can I share moodboards, invitations, or fabric swatches for design inspiration?',
    answer:
      'Absolutely. Our Custom Cake Enquiry form allows you to attach an inspiration image directly, and you are welcome to share stationery, floral palettes, or ribbon tones so we can match every hue by hand.',
  },
];

export const OCCASION_OPTIONS = [
  'Birthday',
  'Wedding',
  'Anniversary',
  'Graduation',
  'Baby Shower',
  'Engagement',
  'Other',
] as const;

export const FILLING_OPTIONS = [
  'Wild Strawberry Compote & Whipped Mascarpone',
  'Morello Cherry Preserve & Chantilly Cream',
  'Whipped 70% Dark Ganache & Raspberry Rose',
  'Pressed Elderflower Curd & Light Mascarpone',
  'Ivory Chocolate Diplomat & Cranberry Jam',
  'Roasted Fig Compote & Hazelnut Praline',
] as const;

export const FROSTING_OPTIONS = [
  'Silky Swiss Meringue Buttercream',
  'Hand-Piped Lambeth Relief Buttercream',
  'Whipped Chantilly & Vanilla Cream',
  'Palette-Knife Textured Buttercream',
  'Dark 70% Couverture Ganache Glaze',
] as const;

export const CAKE_STYLE_OPTIONS = [
  'Hand-Piped Lambeth Vintage',
  'Botanical & Fresh / Sugar Florals',
  'Sculpted Sweetheart Heart',
  'Architectural Pleat & Wafer Sail',
  'Minimalist Smooth Silk Finish',
  'Classic Chocolate Ganache Indulgence',
] as const;

export const TIER_OPTIONS = [
  'Single Tier (8 – 18 guests)',
  'Extended Double-Barrel Single Tier (18 – 26 guests)',
  'Two Tiers (20 – 45 guests)',
  'Three Tiers (45 – 90 guests)',
  'Four+ Tiers (90 – 160+ guests)',
] as const;

export const BUDGET_OPTIONS = [
  'Under $200 (Petite / Single Tier)',
  '$200 – $400 (Bespoke Celebration)',
  '$400 – $750 (Multi-Tier Design)',
  '$750 – $1,400 (Wedding Centrepiece)',
  '$1,400+ (Grand Estate Multi-Tier)',
  'Flexible — Guide me based on design',
] as const;

export const CONSULTATION_METHODS = [
  'Private Studio Tasting & Design Consultation',
  'Tasting Flight Box + Video Design Call',
  'Virtual Sketch & Flavour Consultation',
] as const;
