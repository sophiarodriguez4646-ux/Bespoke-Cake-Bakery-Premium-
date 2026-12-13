import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  CAKE_STYLE_OPTIONS,
  CakeCatalogItem,
  FLAVOUR_PAIRINGS,
  TIER_OPTIONS,
} from './data/bakeryData';
import {
  CollectionPackageCard,
  ExpandedFlavourItem,
} from './data/expansionData';
import {
  PageRoute,
  getPageMeta,
  resolveRouteFromPath,
} from './utils/bakeryLogic';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingEnquiryButton } from './components/FloatingEnquiryButton';
import { CustomCakePrefill } from './components/forms/CustomCakeEnquiryForm';
import { HomePage } from './pages/HomePage';
import { OurStoryPage } from './pages/OurStoryPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { WeddingCakesPage } from './pages/WeddingCakesPage';
import { CelebrationCakesPage } from './pages/CelebrationCakesPage';
import { BespokeCreationsPage } from './pages/BespokeCreationsPage';
import { GalleryPage } from './pages/GalleryPage';
import { JournalPage } from './pages/JournalPage';
import { ContactFormTab, ContactPage } from './pages/ContactPage';
import { FlavoursFillingsPage } from './pages/FlavoursFillingsPage';
import { CakeDesignStudioPage } from './pages/CakeDesignStudioPage';
import { OurProcessPage } from './pages/OurProcessPage';
import { CakeCareGuidePage } from './pages/CakeCareGuidePage';
import { CollectionsPackagesPage } from './pages/CollectionsPackagesPage';
import { FaqsPage } from './pages/FaqsPage';

function resolveInitialContactTab(hash: string): ContactFormTab {
  if (hash === '#wedding-consultation') return 'wedding-consultation';
  if (hash === '#general-contact') return 'general-contact';
  return 'custom-cake';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    resolveRouteFromPath(window.location.pathname),
  );
  const [contactTab, setContactTab] = useState<ContactFormTab>(() =>
    resolveInitialContactTab(window.location.hash),
  );
  const [activeJournalArticleId, setActiveJournalArticleId] = useState<string | null>(
    null,
  );
  const [customCakePrefill, setCustomCakePrefill] = useState<CustomCakePrefill>({
    version: 0,
  });

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const nextRoute = resolveRouteFromPath(window.location.pathname);
      setCurrentRoute(nextRoute);
      if (nextRoute === '/contact') {
        setContactTab(resolveInitialContactTab(window.location.hash));
      }
      if (nextRoute !== '/journal') {
        setActiveJournalArticleId(null);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update page title & meta description per active route
  useEffect(() => {
    const meta = getPageMeta(currentRoute);
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentRoute]);

  const navigate = (route: PageRoute, hashTarget?: string) => {
    const url = hashTarget ? `${route}#${hashTarget}` : route;
    if (window.location.pathname + window.location.hash !== url) {
      window.history.pushState({}, '', url);
    }
    setCurrentRoute(route);
    if (route === '/contact') {
      setContactTab(
        hashTarget === 'wedding-consultation'
          ? 'wedding-consultation'
          : hashTarget === 'general-contact'
            ? 'general-contact'
            : 'custom-cake',
      );
    }
    if (route !== '/journal') {
      setActiveJournalArticleId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartCustomEnquiry = (prefill: {
    occasion?: string;
    cakeFlavour?: string;
    fillingPreference?: string;
    frostingPreference?: string;
    colourPalette?: string;
    cakeStyle?: string;
    tierCount?: string;
    servings?: number;
    designRequirements?: string;
  }) => {
    setCustomCakePrefill((prev) => ({
      ...prefill,
      version: prev.version + 1,
    }));
    navigate('/contact', 'custom-cake');
  };

  const handleEnquireCatalogCake = (cake: CakeCatalogItem) => {
    const mappedStyle =
      cake.category === 'Signature Tiered'
        ? CAKE_STYLE_OPTIONS[0]
        : cake.category === 'Botanical & Floral'
          ? CAKE_STYLE_OPTIONS[1]
          : cake.category === 'Sweetheart'
            ? CAKE_STYLE_OPTIONS[2]
            : cake.category === 'Sculptural'
              ? CAKE_STYLE_OPTIONS[3]
              : CAKE_STYLE_OPTIONS[5];

    const matchedFlavour = FLAVOUR_PAIRINGS.some(
      (f) => f.name === cake.flavourProfile,
    )
      ? cake.flavourProfile
      : 'Custom Flavour Blend (Specify below)';

    handleStartCustomEnquiry({
      occasion:
        cake.idealOccasions[0] === 'Milestone Birthday'
          ? 'Birthday'
          : cake.idealOccasions[0],
      cakeFlavour: matchedFlavour,
      cakeStyle: mappedStyle,
      designRequirements: `Inspired by "${cake.name}" (${cake.subtitle}). Flavour focus: ${cake.flavourProfile}. ${cake.frostingFinish}.`,
    });
  };

  const handleEnquireExpandedFlavour = (flavour: ExpandedFlavourItem) => {
    const matchedMenuFlavour = FLAVOUR_PAIRINGS.some(
      (f) => f.name === flavour.name,
    )
      ? flavour.name
      : 'Custom Flavour Blend (Specify below)';

    handleStartCustomEnquiry({
      cakeFlavour: matchedMenuFlavour,
      designRequirements: `Selected from Flavours & Fillings: ${flavour.name}\n• Sponge: ${flavour.cakeComponent}\n• Filling: ${flavour.fillingComponent}\n• Buttercream / Finish: ${flavour.buttercreamPairing}\n• Occasion Note: ${flavour.pairingSuggestion}`,
    });
  };

  const handleEnquireCollectionPackage = (pkg: CollectionPackageCard) => {
    const mappedOccasion =
      pkg.collectionFamily === 'Wedding'
        ? 'Wedding'
        : pkg.collectionFamily === 'Celebration'
          ? 'Birthday'
          : 'Anniversary';

    const mappedStyle =
      pkg.collectionFamily === 'Signature'
        ? CAKE_STYLE_OPTIONS[0]
        : pkg.collectionFamily === 'Floral'
          ? CAKE_STYLE_OPTIONS[1]
          : pkg.collectionFamily === 'Minimalist'
            ? CAKE_STYLE_OPTIONS[3]
            : pkg.collectionFamily === 'Contemporary'
              ? CAKE_STYLE_OPTIONS[5]
              : CAKE_STYLE_OPTIONS[0];

    const mappedTier = pkg.tierScale.includes('Four')
      ? TIER_OPTIONS[4]
      : pkg.tierScale.includes('Three')
        ? TIER_OPTIONS[3]
        : pkg.tierScale.includes('Two')
          ? TIER_OPTIONS[2]
          : TIER_OPTIONS[0];

    handleStartCustomEnquiry({
      occasion: mappedOccasion,
      cakeStyle: mappedStyle,
      tierCount: mappedTier,
      designRequirements: `Suite Enquiry from Collections & Packages: "${pkg.name}" (The ${pkg.collectionFamily} Collection · ${pkg.tierScale}). ${pkg.introduction} ${pkg.customisationNotes}`,
    });
  };

  const handleOpenJournalArticle = (articleId: string) => {
    setActiveJournalArticleId(articleId);
    navigate('/journal');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFF9F6] text-[#573A38]">
        <Navbar currentRoute={currentRoute} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentRoute === '/' && (
                <HomePage
                  onNavigate={navigate}
                  onStartCustomEnquiry={handleStartCustomEnquiry}
                  onOpenJournalArticle={handleOpenJournalArticle}
                />
              )}

              {currentRoute === '/our-story' && (
                <OurStoryPage onNavigate={navigate} />
              )}

              {currentRoute === '/collections' && (
                <CollectionsPage onEnquireCake={handleEnquireCatalogCake} />
              )}

              {currentRoute === '/wedding-cakes' && <WeddingCakesPage />}

              {currentRoute === '/celebration-cakes' && (
                <CelebrationCakesPage
                  onEnquireOccasion={(occasion, designRequirements) =>
                    handleStartCustomEnquiry({ occasion, designRequirements })
                  }
                />
              )}

              {currentRoute === '/bespoke-creations' && (
                <BespokeCreationsPage
                  onStartCustomEnquiry={handleStartCustomEnquiry}
                />
              )}

              {currentRoute === '/gallery' && <GalleryPage />}

              {currentRoute === '/journal' && (
                <JournalPage
                  activeArticleId={activeJournalArticleId}
                  onSelectArticle={setActiveJournalArticleId}
                  onEnquireFromArticle={() => navigate('/contact', 'custom-cake')}
                />
              )}

              {currentRoute === '/contact' && (
                <ContactPage
                  initialTab={contactTab}
                  customCakePrefill={customCakePrefill}
                />
              )}

              {currentRoute === '/flavours-fillings' && (
                <FlavoursFillingsPage
                  onEnquireFlavour={handleEnquireExpandedFlavour}
                />
              )}

              {currentRoute === '/cake-design-studio' && (
                <CakeDesignStudioPage
                  onTransferDesignToEnquiry={handleStartCustomEnquiry}
                />
              )}

              {currentRoute === '/our-process' && (
                <OurProcessPage onNavigate={navigate} />
              )}

              {currentRoute === '/cake-care-guide' && (
                <CakeCareGuidePage onNavigate={navigate} />
              )}

              {currentRoute === '/collections-packages' && (
                <CollectionsPackagesPage
                  onEnquirePackage={handleEnquireCollectionPackage}
                />
              )}

              {currentRoute === '/faqs' && <FaqsPage onNavigate={navigate} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />

        <FloatingEnquiryButton
          currentRoute={currentRoute}
          onEnquire={() => navigate('/contact', 'custom-cake')}
        />
      </div>
    </MotionConfig>
  );
}
