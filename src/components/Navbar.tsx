import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandMark } from './BrandMark';
import { PageRoute } from '../utils/bakeryLogic';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hashTarget?: string) => void;
}

type DesktopMenuKey = 'explore' | 'studio' | 'discover' | null;

interface NavSubItem {
  label: string;
  route: PageRoute;
  subtitle: string;
}

const EXPLORE_SUB_ROUTES: NavSubItem[] = [
  {
    label: 'Cake Collections',
    route: '/collections',
    subtitle: 'Signature tiered, botanical floral, sweetheart & deep couverture silhouettes',
  },
  {
    label: 'Collections & Packages',
    route: '/collections-packages',
    subtitle: 'Curated suites across Signature, Wedding, Celebration, Minimalist & Contemporary',
  },
  {
    label: 'Wedding Cakes',
    route: '/wedding-cakes',
    subtitle: 'Multi-tier bridal centrepieces & private studio tasting consultations',
  },
  {
    label: 'Celebration Cakes',
    route: '/celebration-cakes',
    subtitle: 'Milestone birthdays, anniversaries, graduations & baby showers',
  },
  {
    label: 'Gallery',
    route: '/gallery',
    subtitle: 'Architectural tiers, piping textures & celebration table commissions',
  },
];

const STUDIO_SUB_ROUTES: NavSubItem[] = [
  {
    label: 'Our Story',
    route: '/our-story',
    subtitle: 'Bakery philosophy, ingredients provenance & the creative studio team',
  },
  {
    label: 'Our Process',
    route: '/our-process',
    subtitle: 'Seven transparent commissioning milestones from enquiry to venue setup',
  },
  {
    label: 'Bespoke Creations',
    route: '/bespoke-creations',
    subtitle: 'Interactive sponge, filling, buttercream & portion pairing explorer',
  },
  {
    label: 'The Cake Design Studio',
    route: '/cake-design-studio',
    subtitle: 'Configure all 8 steps and transfer directly into a custom cake enquiry',
  },
];

const DISCOVER_SUB_ROUTES: NavSubItem[] = [
  {
    label: 'Flavours & Fillings',
    route: '/flavours-fillings',
    subtitle: 'Fourteen artisan flavour combinations, compotes & cultured buttercreams',
  },
  {
    label: 'Cake Care Guide',
    route: '/cake-care-guide',
    subtitle: 'Storage, car transport, tempering & printable multi-tier cutting steps',
  },
  {
    label: 'Journal',
    route: '/journal',
    subtitle: 'Studio essays on colour palettes, Lambeth piping & cake planning',
  },
  {
    label: 'Frequently Asked Questions',
    route: '/faqs',
    subtitle: '28 searchable questions across ordering, allergies, tastings & care',
  },
];

const MOBILE_SECTIONS: {
  heading: string;
  links: { label: string; route: PageRoute }[];
}[] = [
  {
    heading: 'Explore Cakes',
    links: [
      { label: 'Home', route: '/' },
      { label: 'Cake Collections', route: '/collections' },
      { label: 'Collections & Packages', route: '/collections-packages' },
      { label: 'Wedding Cakes', route: '/wedding-cakes' },
      { label: 'Celebration Cakes', route: '/celebration-cakes' },
      { label: 'Gallery', route: '/gallery' },
    ],
  },
  {
    heading: 'The Studio',
    links: [
      { label: 'Our Story', route: '/our-story' },
      { label: 'Our Process', route: '/our-process' },
      { label: 'Bespoke Creations', route: '/bespoke-creations' },
      { label: 'The Cake Design Studio', route: '/cake-design-studio' },
    ],
  },
  {
    heading: 'Discover & Support',
    links: [
      { label: 'Flavours & Fillings', route: '/flavours-fillings' },
      { label: 'Cake Care Guide', route: '/cake-care-guide' },
      { label: 'Journal', route: '/journal' },
      { label: 'FAQs', route: '/faqs' },
      { label: 'Contact & Enquiries', route: '/contact' },
    ],
  },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<DesktopMenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const navContainerRef = useRef<HTMLElement>(null);

  const isExploreActive = EXPLORE_SUB_ROUTES.some((i) => i.route === currentRoute);
  const isStudioActive = STUDIO_SUB_ROUTES.some((i) => i.route === currentRoute);
  const isDiscoverActive = DISCOVER_SUB_ROUTES.some((i) => i.route === currentRoute);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onEscape);
    };
  }, []);

  const handleNavClick = (route: PageRoute, hashTarget?: string) => {
    setMobileOpen(false);
    setOpenMenu(null);
    onNavigate(route, hashTarget);
  };

  const toggleDesktopMenu = (menu: Exclude<DesktopMenuKey, null>) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const renderDropdown = (
    menuKey: Exclude<DesktopMenuKey, null>,
    label: string,
    items: NavSubItem[],
    isActive: boolean,
  ) => {
    const isOpen = openMenu === menuKey;
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => toggleDesktopMenu(menuKey)}
          aria-expanded={isOpen}
          aria-haspopup="menu"
          className={`group relative inline-flex items-center gap-1.5 py-1 text-[13px] font-medium tracking-[0.06em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] rounded-sm ${
            isActive || isOpen
              ? 'text-[#B90826]'
              : 'text-[#573A38] hover:text-[#B90826]'
          }`}
        >
          <span>{label}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
          <span
            aria-hidden="true"
            className={`absolute left-0 bottom-0 w-full h-[1.5px] bg-[#B90826] transition-transform duration-200 origin-left ${
              isActive
                ? 'scale-x-100'
                : 'scale-x-0 group-hover:scale-x-100'
            }`}
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              role="menu"
              aria-label={`${label} submenu`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-full mt-3 w-80 rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] shadow-[0_20px_44px_-16px_rgba(118,21,45,0.22)] p-2 z-50"
            >
              {items.map((item) => {
                const active = currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    role="menuitem"
                    href={item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.route);
                    }}
                    className={`block rounded-lg px-4 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] ${
                      active
                        ? 'bg-[#F3D4D5]/55 text-[#B90826]'
                        : 'text-[#76152D] hover:bg-white'
                    }`}
                  >
                    <span className="block font-serif text-base font-medium">
                      {item.label}
                    </span>
                    <span className="block mt-0.5 text-xs text-[#573A38]/85 leading-snug">
                      {item.subtitle}
                    </span>
                  </a>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#FFF9F6]/95 backdrop-blur-md border-b border-[#E8C9CC] transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_4px_20px_-8px_rgba(118,21,45,0.12)]' : ''
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/');
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9F6] rounded-sm shrink-0"
          aria-label="Bespoke Bakery Home"
        >
          <BrandMark variant="dark" />
        </a>

        {/* Zone 2: Clean Grouped Desktop Navigation covering all 15 Routes */}
        <nav
          ref={navContainerRef}
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            aria-current={currentRoute === '/' ? 'page' : undefined}
            className={`group relative py-1 text-[13px] font-medium tracking-[0.06em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] rounded-sm ${
              currentRoute === '/'
                ? 'text-[#B90826]'
                : 'text-[#573A38] hover:text-[#B90826]'
            }`}
          >
            Home
            <span
              aria-hidden="true"
              className={`absolute left-0 bottom-0 w-full h-[1.5px] bg-[#B90826] transition-transform duration-200 origin-left ${
                currentRoute === '/'
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </a>

          {renderDropdown('explore', 'Explore', EXPLORE_SUB_ROUTES, isExploreActive)}
          {renderDropdown('studio', 'The Studio', STUDIO_SUB_ROUTES, isStudioActive)}
          {renderDropdown('discover', 'Discover', DISCOVER_SUB_ROUTES, isDiscoverActive)}

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/contact');
            }}
            aria-current={currentRoute === '/contact' ? 'page' : undefined}
            className={`group relative py-1 text-[13px] font-medium tracking-[0.06em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] rounded-sm ${
              currentRoute === '/contact'
                ? 'text-[#B90826]'
                : 'text-[#573A38] hover:text-[#B90826]'
            }`}
          >
            Contact
            <span
              aria-hidden="true"
              className={`absolute left-0 bottom-0 w-full h-[1.5px] bg-[#B90826] transition-transform duration-200 origin-left ${
                currentRoute === '/contact'
                  ? 'scale-x-100'
                  : 'scale-x-0 group-hover:scale-x-100'
              }`}
            />
          </a>
        </nav>

        {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact#custom-cake"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/contact', 'custom-cake');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[12px] font-semibold tracking-[0.1em] uppercase text-white bg-[#B90826] hover:bg-[#76152D] active:scale-[0.98] rounded-full transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9F6]"
          >
            Enquire Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E8C9CC] text-[#76152D] hover:bg-[#F3D4D5]/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation (All 15 Pages organised cleanly) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#E8C9CC] bg-[#FFF9F6] px-5 py-5 shadow-xl max-h-[82vh] overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="space-y-5">
              {MOBILE_SECTIONS.map((group) => (
                <div key={group.heading}>
                  <p className="px-3 pb-1.5 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#B90826]">
                    {group.heading}
                  </p>
                  <div className="grid grid-cols-1 gap-0.5">
                    {group.links.map((link) => {
                      const active = currentRoute === link.route;
                      return (
                        <a
                          key={link.route}
                          href={link.route}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavClick(link.route);
                          }}
                          aria-current={active ? 'page' : undefined}
                          className={`py-2 px-3 text-[15px] font-medium rounded-lg transition-colors flex items-center justify-between ${
                            active
                              ? 'bg-[#F3D4D5]/60 text-[#B90826]'
                              : 'text-[#76152D] hover:bg-[#F3D4D5]/30'
                          }`}
                        >
                          <span>{link.label}</span>
                          <span className="text-[#D98D9B] text-xs" aria-hidden="true">
                            →
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
            <div className="mt-5 pt-4 border-t border-[#E8C9CC]">
              <a
                href="/contact#custom-cake"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('/contact', 'custom-cake');
                }}
                className="w-full inline-flex items-center justify-center py-3.5 px-6 text-xs font-semibold tracking-[0.12em] uppercase text-white bg-[#B90826] hover:bg-[#76152D] rounded-full transition-colors"
              >
                Enquire Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
