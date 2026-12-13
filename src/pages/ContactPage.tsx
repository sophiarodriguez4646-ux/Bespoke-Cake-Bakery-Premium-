import { useEffect, useState } from 'react';
import { STUDIO_FAQS } from '../data/bakeryData';
import { GeneralContactForm } from '../components/forms/GeneralContactForm';
import {
  CustomCakeEnquiryForm,
  CustomCakePrefill,
} from '../components/forms/CustomCakeEnquiryForm';
import { WeddingConsultationForm } from '../components/forms/WeddingConsultationForm';
import { FaqAccordion } from '../components/FaqAccordion';

export type ContactFormTab = 'custom-cake' | 'wedding-consultation' | 'general-contact';

interface ContactPageProps {
  initialTab?: ContactFormTab;
  customCakePrefill?: CustomCakePrefill;
}

const TAB_CONFIG: {
  id: ContactFormTab;
  label: string;
  description: string;
}[] = [
  {
    id: 'custom-cake',
    label: 'Custom Cake Enquiry',
    description:
      'Commission a celebration, birthday, anniversary, baby shower, or custom tiered cake.',
  },
  {
    id: 'wedding-consultation',
    label: 'Wedding Consultation',
    description:
      'Request a bridal tasting flight, private consultation, and multi-tier wedding design.',
  },
  {
    id: 'general-contact',
    label: 'General Contact',
    description:
      'Ask about allergens, studio pickup, event planner collaborations, or availability.',
  },
];

export function ContactPage({
  initialTab = 'custom-cake',
  customCakePrefill,
}: ContactPageProps) {
  const [activeTab, setActiveTab] = useState<ContactFormTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const currentTabInfo =
    TAB_CONFIG.find((t) => t.id === activeTab) ?? TAB_CONFIG[0];

  return (
    <div className="bg-[#FFF9F6] min-h-screen">
      {/* Studio Intro & Configurable Contact Details */}
      <section className="bg-white py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#B90826] mb-3">
              Contact &amp; Enquiries
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] text-[#76152D]">
              Begin your cake brief{' '}
              <span className="font-script text-[clamp(2.8rem,4.8vw,4.2rem)] text-[#B90826] font-normal pl-1">
                with our studio.
              </span>
            </h1>
            <p className="mt-4 text-base leading-[1.75] text-[#573A38] max-w-[52ch]">
              Choose the form below that best fits your celebration—a general studio note,
              a full custom cake specification, or a bridal tasting and wedding
              consultation request. All three forms are prepared for Netlify Forms.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#E8C9CC] bg-[#FFF9F6] p-6 sm:p-7">
            <h2 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#B90826] mb-4">
              Studio Details
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
                  Correspondence
                </dt>
                <dd className="font-medium text-[#76152D]">
                  Direct studio forms below (Replies within 1–2 studio days)
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
                  Studio Location
                </dt>
                <dd className="text-[#573A38]">
                  By private appointment (Configure studio city &amp; pickup address)
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.12em] text-[#573A38]/75">
                  Social Channels
                </dt>
                <dd className="flex items-center gap-3 text-[#B90826]">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:text-[#76152D]"
                  >
                    Instagram
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 hover:text-[#76152D]"
                  >
                    Pinterest
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Three Functional Forms Selector & Workspace */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 lg:px-12 border-b border-[#E8C9CC]">
        <div className="max-w-[1320px] mx-auto">
          <div className="mb-8">
            <div
              role="tablist"
              aria-label="Enquiry form type"
              className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white border border-[#E8C9CC]"
            >
              {TAB_CONFIG.map((tab) => {
                const isSelected = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-semibold tracking-[0.08em] uppercase transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B90826] ${
                      isSelected
                        ? 'bg-[#B90826] text-white'
                        : 'text-[#76152D] hover:bg-[#FFF9F6]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-sm text-[#573A38]">{currentTabInfo.description}</p>
          </div>

          <div role="tabpanel" aria-label={currentTabInfo.label}>
            {activeTab === 'custom-cake' && (
              <CustomCakeEnquiryForm prefill={customCakePrefill} />
            )}
            {activeTab === 'wedding-consultation' && <WeddingConsultationForm />}
            {activeTab === 'general-contact' && <GeneralContactForm />}
          </div>
        </div>
      </section>

      {/* Studio FAQs */}
      <section className="py-14 sm:py-20 px-5 sm:px-8 lg:px-12 bg-white">
        <div className="max-w-[960px] mx-auto">
          <FaqAccordion items={STUDIO_FAQS} />
        </div>
      </section>
    </div>
  );
}
