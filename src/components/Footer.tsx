import { SOCIAL_PLATFORMS } from '../data/eventData';
import { CcsLogoPlate, NexoraLogoPlate } from './BrandMarkPlates';
import { SocialBrandIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className="border-t border-[#0B2A5C]/12 bg-[#EAF0FA] py-14 text-[#334B72]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          {/* Official Brand & Organizer Details */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3.5">
              <CcsLogoPlate size="sm" />
              <NexoraLogoPlate size="sm" />
            </div>

            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-[#0B2A5C]">
                CCS NEXORA 2026
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334B72]">
                Organized by: Core Computing Society (CCS) · Department of Computer
                Science · University of Peshawar
              </p>
              <p className="mt-2 text-sm font-semibold text-[#0077C2]">
                Empowering Students Through Technology &amp; Innovation.
              </p>
            </div>
          </div>

          {/* Official Social Media Links */}
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#475F84] uppercase">
              Official Social Platforms
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {SOCIAL_PLATFORMS.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${platform.name} (${platform.handle})`}
                  title={platform.name}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0B2A5C]/12 bg-white text-[#0B2A5C] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#009EE8] hover:text-[#0077C2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008CE0]"
                >
                  <SocialBrandIcon platform={platform.id} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#0B2A5C]/12 pt-6 text-xs text-[#475F84] sm:flex-row sm:items-center">
          <p>&copy; 2026 Core Computing Society. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="#registrations"
              className="transition-colors hover:text-[#0B2A5C]"
            >
              Registrations
            </a>
            <a href="#about" className="transition-colors hover:text-[#0B2A5C]">
              Tracks
            </a>
            <a href="#community" className="transition-colors hover:text-[#0B2A5C]">
              Community
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
