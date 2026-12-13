import { BrandMark } from './BrandMark';
import { PageRoute } from '../utils/bakeryLogic';

interface FooterProps {
  onNavigate: (route: PageRoute, hashTarget?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent, route: PageRoute, hashTarget?: string) => {
    e.preventDefault();
    onNavigate(route, hashTarget);
  };

  return (
    <footer
      id="footer"
      className="bg-[#76152D] text-[#FFF9F6] pt-16 pb-10 px-5 sm:px-8 lg:px-12 no-print"
    >
      <div className="max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#D98D9B]/30">
          {/* Brand Summary */}
          <div className="lg:col-span-3">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              aria-label="Bespoke Bakery Home"
              className="inline-block"
            >
              <BrandMark variant="light" />
            </a>
            <p className="mt-4 max-w-[36ch] text-sm leading-[1.7] text-[#F3D4D5]/90">
              Luxury custom cake studio crafting handcrafted celebration cakes, botanical
              buttercream silhouettes, and romantic patisserie centrepieces.
            </p>
            <div className="mt-6">
              <a
                href="/cake-design-studio"
                onClick={(e) => go(e, '/cake-design-studio')}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#B90826] hover:bg-[#FFF9F6] hover:text-[#76152D] text-white text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                Open Cake Design Studio
              </a>
            </div>
          </div>

          {/* Explore Offerings */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D98D9B] mb-4">
              Explore Offerings
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFF9F6]/90">
              <li>
                <a href="/" onClick={(e) => go(e, '/')} className="hover:text-[#F3D4D5] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/collections" onClick={(e) => go(e, '/collections')} className="hover:text-[#F3D4D5] transition-colors">
                  Cake Collections
                </a>
              </li>
              <li>
                <a href="/collections-packages" onClick={(e) => go(e, '/collections-packages')} className="hover:text-[#F3D4D5] transition-colors">
                  Collections &amp; Packages
                </a>
              </li>
              <li>
                <a href="/wedding-cakes" onClick={(e) => go(e, '/wedding-cakes')} className="hover:text-[#F3D4D5] transition-colors">
                  Wedding Cakes &amp; Tastings
                </a>
              </li>
              <li>
                <a href="/celebration-cakes" onClick={(e) => go(e, '/celebration-cakes')} className="hover:text-[#F3D4D5] transition-colors">
                  Celebration Cakes
                </a>
              </li>
              <li>
                <a href="/gallery" onClick={(e) => go(e, '/gallery')} className="hover:text-[#F3D4D5] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-[#F3D4D5] transition-colors">
                  Contact &amp; Enquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Studio & Client Guides */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D98D9B] mb-4">
              Studio &amp; Guides
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FFF9F6]/90">
              <li>
                <a href="/our-story" onClick={(e) => go(e, '/our-story')} className="hover:text-[#F3D4D5] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="/our-process" onClick={(e) => go(e, '/our-process')} className="hover:text-[#F3D4D5] transition-colors">
                  Our 7-Stage Process
                </a>
              </li>
              <li>
                <a href="/bespoke-creations" onClick={(e) => go(e, '/bespoke-creations')} className="hover:text-[#F3D4D5] transition-colors">
                  Bespoke Creations
                </a>
              </li>
              <li>
                <a href="/cake-design-studio" onClick={(e) => go(e, '/cake-design-studio')} className="hover:text-[#F3D4D5] transition-colors">
                  The Cake Design Studio
                </a>
              </li>
              <li>
                <a href="/flavours-fillings" onClick={(e) => go(e, '/flavours-fillings')} className="hover:text-[#F3D4D5] transition-colors">
                  Flavours &amp; Fillings
                </a>
              </li>
              <li>
                <a href="/cake-care-guide" onClick={(e) => go(e, '/cake-care-guide')} className="hover:text-[#F3D4D5] transition-colors">
                  Cake Care Guide
                </a>
              </li>
              <li>
                <a href="/journal" onClick={(e) => go(e, '/journal')} className="hover:text-[#F3D4D5] transition-colors">
                  Journal
                </a>
              </li>
              <li>
                <a href="/faqs" onClick={(e) => go(e, '/faqs')} className="hover:text-[#F3D4D5] transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          {/* Studio Details */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D98D9B] mb-4">
              Studio Contact &amp; Hours
            </h3>
            <dl className="space-y-3 text-sm text-[#FFF9F6]/90">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#D98D9B]/85">
                  Email &amp; Enquiries
                </dt>
                <dd className="mt-0.5 text-[#F3D4D5]">
                  <a
                    href="/contact"
                    onClick={(e) => go(e, '/contact')}
                    className="underline underline-offset-4 hover:text-white transition-colors"
                  >
                    Submit via Studio Enquiry Forms
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#D98D9B]/85">
                  Studio Location
                </dt>
                <dd className="mt-0.5 text-[#F3D4D5]">
                  By private appointment (Configure studio city &amp; address)
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#D98D9B]/85">
                  Consultation &amp; Pickup Hours
                </dt>
                <dd className="mt-0.5 text-[#F3D4D5]">
                  Configure studio consultation &amp; collection hours
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#D98D9B]/85">
                  Social Channels
                </dt>
                <dd className="mt-0.5 flex items-center gap-3 text-[#F3D4D5]">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white underline underline-offset-4 transition-colors"
                  >
                    Instagram
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white underline underline-offset-4 transition-colors"
                  >
                    Pinterest
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F3D4D5]/80">
          <p>© {new Date().getFullYear()} Bespoke Bakery. All rights reserved.</p>
          <p className="font-serif italic text-sm text-[#F3D4D5]">
            Handcrafted for life&apos;s sweetest celebrations.
          </p>
        </div>
      </div>
    </footer>
  );
}
