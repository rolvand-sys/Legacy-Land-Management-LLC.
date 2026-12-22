import { Clock, Facebook, Instagram, Mail, MapPin, Navigation, Phone, Trees } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onNavigateAdmin: () => void;
}

const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/jwpc962zmnXZjYcTA';
const FACEBOOK_URL = 'https://www.facebook.com/LegacyLM';
const INSTAGRAM_URL = 'https://www.instagram.com/legacylm20/';
const WEBSITE_URL = 'https://landclearingjacksonvillefl.net/';
const SECONDARY_PHONE = '(904) 654-5463';
const SECONDARY_PHONE_HREF = 'tel:+19046545463';
const SERVICE_BASE_LABEL = 'Glen Saint Mary, FL 32040';
const SERVICE_BASE_TAG = 'Baker County · NE Florida & SE Georgia';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onNavigateAdmin,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const heroCopy = cms.sections.hero;
  const footerCopy = cms.sections.footer;

  return (
    <footer className="wood-grain-band text-[#F6F2EC]/85 border-t-2 border-[#E2B484]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[#E2B484]/20">
          {/* Business Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              {biz.logoUrl ? (
                <img
                  src={resolveAssetUrl(biz.logoUrl)}
                  alt={biz.businessName}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  className="h-16 w-auto max-w-[120px] object-contain shrink-0 drop-shadow-md"
                />
              ) : (
                <BrandMark size="lg" variant="dark" />
              )}
              <span className="font-display text-2xl sm:text-3xl tracking-wider uppercase text-white leading-tight">
                {biz.businessName}
              </span>
            </div>
            <p className="text-sm text-[#F6F2EC]/80 leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
            <p className="text-xs font-semibold text-[var(--cv-accent)]">
              {heroCopy.licensedLabel[language]} · {heroCopy.spanishBadge[language]}
            </p>
          </div>

          {/* Contact & Profiles */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[var(--cv-light-green)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-white font-medium">{SERVICE_BASE_LABEL}</p>
                  <p className="text-xs font-mono text-[var(--cv-accent)]/90 mt-0.5">
                    {SERVICE_BASE_TAG}
                  </p>
                </div>
              </li>
              {hasPhone && (
                <li>
                  <a
                    href={biz.phoneHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openCallModal();
                    }}
                    className="inline-flex items-center gap-2.5 text-white hover:text-[var(--cv-accent)] font-mono tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[var(--cv-light-green)] shrink-0" aria-hidden="true" />
                    <span>{biz.phone}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={SECONDARY_PHONE_HREF}
                  className="inline-flex items-center gap-2.5 text-[#F6F2EC]/90 hover:text-[var(--cv-accent)] font-mono tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                  <span>{SECONDARY_PHONE}</span>
                </a>
              </li>
              {biz.email && (
                <li>
                  <a
                    href={`mailto:${biz.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-[var(--cv-accent)] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[var(--cv-light-green)] shrink-0" aria-hidden="true" />
                    <span>{biz.email}</span>
                  </a>
                </li>
              )}
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white hover:text-[var(--cv-accent)] transition-colors"
                >
                  <Facebook className="w-4 h-4 text-[var(--cv-light-green)] shrink-0" aria-hidden="true" />
                  <span>Facebook · @LegacyLM</span>
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white hover:text-[var(--cv-accent)] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[var(--cv-light-green)] shrink-0" aria-hidden="true" />
                  <span>Instagram · @legacylm20</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <Trees
                  className="w-4 h-4 text-[var(--cv-light-green)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="text-xs text-[#F6F2EC]/75">
                  Kubota SVL95-2s · Forestry Mulcher · Commercial Grading
                </span>
              </li>
            </ul>
          </div>

          {/* Hours & Service Areas */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
                {t.footer.hoursTitle}
              </h3>
              <div className="flex items-center gap-2 text-xs font-mono text-white">
                <Clock className="w-3.5 h-3.5 text-[var(--cv-light-green)] shrink-0" aria-hidden="true" />
                <span>{biz.operatingHours[language]}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
                {t.footer.serviceAreaTitle}
              </h3>
              <p className="text-sm text-[#F6F2EC]/80 leading-relaxed">
                {biz.serviceArea}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#estimator" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.faq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Location Map & Directions Bar */}
        <div className="py-8 border-b border-[#E2B484]/20">
          <div className="rounded-xl overflow-hidden border border-[#E2B484]/30 bg-[var(--cv-dark-card)]">
            <div className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {language === 'es'
                      ? `Área Base: ${SERVICE_BASE_LABEL}`
                      : `Service Base: ${SERVICE_BASE_LABEL}`}
                  </p>
                  <p className="text-xs text-[#F6F2EC]/75">
                    {SERVICE_BASE_TAG} ·{' '}
                    <a
                      href={WEBSITE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[var(--cv-accent)]"
                    >
                      landclearingjacksonvillefl.net
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 hover:border-[var(--cv-accent)] text-[#F6F2EC] hover:text-[var(--cv-accent)] px-3 py-2 text-xs font-semibold transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 hover:border-[var(--cv-accent)] text-[#F6F2EC] hover:text-[var(--cv-accent)] px-3 py-2 text-xs font-semibold transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Facebook</span>
                </a>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white px-3.5 py-2 text-xs font-bold transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === 'es' ? 'Ver en Google Maps' : 'Open in Google Maps'}</span>
                </a>
              </div>
            </div>

            <div className="px-4 sm:px-5 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#1A1211] via-[#211716] to-[#32231F]">
              <div className="space-y-1 max-w-2xl">
                <p className="text-sm font-medium text-[#F6F2EC]">
                  {language === 'es'
                    ? 'Triturado forestal, limpieza de maleza, preparación de sitio, nivelación, senderos y limpieza de tormenta en Jacksonville, NE Florida y SE Georgia.'
                    : 'Forestry mulching, brush clearing, site preparation, grading, trails & storm cleanup across Jacksonville, NE Florida & SE Georgia.'}
                </p>
                <p className="text-xs text-[#F6F2EC]/75">
                  {language === 'es'
                    ? 'Llama a Chris al (904) 254-3741 o (904) 654-5463, o escribe a legacylm20@gmail.com para tu cotización.'
                    : 'Call Chris at (904) 254-3741 or (904) 654-5463, or email legacylm20@gmail.com to request a quote.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {biz.serviceCities.slice(0, 6).map((city) => (
                  <span
                    key={city}
                    className="rounded bg-[var(--cv-dark-surface)]/85 border border-[#E2B484]/35 px-2.5 py-1 text-xs font-medium text-[var(--cv-accent)]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F6F2EC]/70">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </span>
            <a
              href="https://rafaellora.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md bg-[var(--cv-primary)] hover:bg-[var(--cv-primary-dark)] text-white font-semibold px-3 py-1.5 text-xs tracking-wide transition-colors shadow-sm whitespace-nowrap"
            >
              Designed &amp; Developed by RafaelLora.net
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="text-[var(--cv-accent)] hover:text-white underline underline-offset-4 transition-colors cursor-pointer font-semibold"
            >
              {t.footer.ownerAgendaButton}
            </button>
            <button
              type="button"
              onClick={onOpenContractorTool}
              className="text-[#F6F2EC]/85 hover:text-[var(--cv-accent)] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {t.footer.contractorToolButton}
            </button>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAdmin();
              }}
              className="text-[#F6F2EC]/70 hover:text-[var(--cv-accent)] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Admin CMS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
