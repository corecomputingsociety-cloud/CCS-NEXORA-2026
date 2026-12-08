import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SOCIAL_PLATFORMS } from '../data/eventData';
import { SocialBrandIcon } from './SocialIcons';

export function CommunitySection() {
  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="relative scroll-mt-16 overflow-hidden border-t border-[#0B2A5C]/10 bg-white py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.1)_0%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#0077C2] uppercase">
            Official Channels
          </p>
          <h2
            id="community-heading"
            className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#0B2A5C] sm:text-4xl lg:text-5xl"
          >
            Stay Connected With CCS
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[#334B72] sm:text-lg">
            Follow our official platforms for announcements, updates, registration
            information, and event highlights.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SOCIAL_PLATFORMS.map((platform, idx) => (
            <motion.a
              key={platform.id}
              href={platform.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-panel group flex min-h-[168px] flex-col justify-between rounded-2xl border border-[#0B2A5C]/12 p-5 shadow-[0_6px_22px_rgba(11,42,92,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#009EE8] hover:shadow-[0_14px_34px_rgba(0,144,222,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#0B2A5C]/10 bg-[#F2F6FC] transition-transform duration-200 group-hover:scale-105"
                  style={{ color: platform.accentColor }}
                >
                  <SocialBrandIcon platform={platform.id} className="h-6 w-6" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#475F84] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B2A5C]" />
              </div>

              <div className="mt-6">
                <h3 className="font-display text-lg font-semibold text-[#0B2A5C]">
                  {platform.name}
                </h3>
                <p className="mt-0.5 truncate text-sm font-medium text-[#334B72]">
                  {platform.handle}
                </p>
                <p className="mt-2 text-xs font-semibold text-[#0077C2]">
                  {platform.actionText}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
