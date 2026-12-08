import { ArrowDownRight, Compass } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { BRAND_ASSETS } from '../data/eventData';
import { CcsLogoPlate, NexoraLogoPlate } from './BrandMarkPlates';
import { ParticleField } from './ParticleField';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [backdropError, setBackdropError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const backdropY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const backdropOpacity = useTransform(scrollYProgress, [0, 0.9], [0.46, 0.16]);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F7FC] pt-20 pb-16 sm:pt-24 sm:pb-20"
    >
      {/* Parallax 3D Light Architectural Backdrop with Fallback */}
      <motion.div
        style={{ y: backdropY, opacity: backdropOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        {!backdropError ? (
          <img
            src={BRAND_ASSETS.heroBackdrop}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBackdropError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_top,#DCEBFA_0%,#F4F7FC_70%)]" />
        )}
      </motion.div>

      {/* Subtle Precision Grid, Ambient Cyan Aura, and Luminous Readability Veil */}
      <div
        aria-hidden="true"
        className="tech-grid-bg pointer-events-none absolute inset-0 opacity-75"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-glow pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.22)_0%,rgba(14,73,181,0.08)_48%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F4F7FC]/85 via-[#F4F7FC]/72 to-[#F4F7FC]"
      />

      {/* Interactive Light Constellation Particles */}
      <ParticleField />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        {/* Official Identity Lockup: Unaltered CCS + CCS NEXORA 2026 Logos */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          <CcsLogoPlate size="lg" />
          <NexoraLogoPlate size="lg" />
        </motion.div>

        {/* Clean Unboxed Institutional Label */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-[0.2em] text-[#0077C2] uppercase sm:text-sm"
        >
          <span>UNIVERSITY OF PESHAWAR</span>
          <span aria-hidden="true" className="text-[#0B2A5C]/35">
            ·
          </span>
          <span className="text-[#334B72]">Department of Computer Science</span>
        </motion.p>

        {/* Primary Display Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="font-display max-w-4xl text-balance text-[clamp(2.5rem,5.4vw,4.5rem)] font-extrabold leading-[1.08] tracking-tight text-[#0B2A5C]"
        >
          CCS{' '}
          <span className="bg-gradient-to-r from-[#0B2A5C] via-[#008CE0] to-[#00B4FF] bg-clip-text text-transparent">
            NEXORA
          </span>{' '}
          2026
        </motion.h1>

        {/* Tagline Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display mt-4 max-w-3xl text-balance text-lg font-semibold tracking-tight text-[#163B75] sm:text-2xl"
        >
          Explore Technology. Experience Innovation. Build the Future.
        </motion.p>

        {/* Supporting Copy */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-[#334B72] sm:text-lg"
        >
          Join a celebration of Artificial Intelligence, Cybersecurity, Innovation,
          Gaming, Entrepreneurship, and Digital Creativity.
        </motion.p>

        {/* Primary & Secondary Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex w-full max-w-md flex-col items-stretch justify-center gap-3.5 sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
        >
          <a
            href="#registrations"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#registrations');
            }}
            className="group relative inline-flex min-h-[50px] items-center justify-center gap-2.5 whitespace-nowrap shrink-0 overflow-hidden rounded-xl bg-gradient-to-r from-[#0090DE] to-[#0B3C9E] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(11,60,158,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(0,144,222,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F7FC] sm:text-base"
          >
            <span>Explore Registrations</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#community"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#community');
            }}
            className="inline-flex min-h-[50px] items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-xl border border-[#0B2A5C]/15 bg-white/90 px-7 py-3.5 text-sm font-semibold text-[#0B2A5C] shadow-[0_4px_16px_rgba(11,42,92,0.06)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0090DE] hover:bg-white hover:text-[#0B3C9E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F7FC] sm:text-base"
          >
            <Compass className="h-4 w-4 text-[#008CE0]" />
            <span>Follow CCS</span>
          </a>
        </motion.div>

        {/* Quiet Event Provenance Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-[#0B2A5C]/12 pt-6 text-xs font-medium text-[#475F84] sm:text-sm"
        >
          <span>Organized by Core Computing Society (CCS)</span>
          <span aria-hidden="true" className="hidden text-[#0B2A5C]/30 sm:inline">
            ·
          </span>
          <span>Peshawar, Pakistan</span>
          <span aria-hidden="true" className="hidden text-[#0B2A5C]/30 sm:inline">
            ·
          </span>
          <span>Open for University Students, Startups &amp; Gamers</span>
        </motion.div>
      </div>
    </section>
  );
}
