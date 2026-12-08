import {
  BrainCircuit,
  Clapperboard,
  Compass,
  Gamepad2,
  Layers,
  Rocket,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { BRAND_ASSETS, EVENT_TRACKS, EventTrack } from '../data/eventData';

function TrackIcon({ iconName }: { iconName: EventTrack['iconName'] }) {
  const iconClass = 'h-5 w-5 text-[#0082CC]';
  switch (iconName) {
    case 'ai':
      return <BrainCircuit className={iconClass} />;
    case 'technical':
      return <Terminal className={iconClass} />;
    case 'cybersecurity':
      return <ShieldCheck className={iconClass} />;
    case 'gaming':
      return <Gamepad2 className={iconClass} />;
    case 'entrepreneurship':
      return <Rocket className={iconClass} />;
    case 'media':
      return <Clapperboard className={iconClass} />;
    case 'exhibition':
      return <Layers className={iconClass} />;
    case 'innovation':
      return <Compass className={iconClass} />;
  }
}

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-16 overflow-hidden border-t border-[#0B2A5C]/10 bg-[#F4F7FC] py-20 sm:py-28"
    >
      <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative + 3D Crystal Prism Visual */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#0077C2] uppercase">
                About The Event
              </p>
              <h2
                id="about-heading"
                className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#0B2A5C] sm:text-4xl"
              >
                Where Technology Meets Innovation
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-[#334B72]">
                CCS NEXORA 2026 is organized by the{' '}
                <strong className="font-semibold text-[#0B2A5C]">
                  Core Computing Society (CCS)
                </strong>
                , Department of Computer Science, University of Peshawar. Designed as
                the flagship technology and innovation festival on campus, it brings
                together builders, problem-solvers, creators, and entrepreneurs in one
                unified arena.
              </p>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-[#475F84] sm:text-base">
                From high-precision engineering competitions and AI challenges to
                startup stalls, esports tournaments, and creative showcases, NEXORA
                celebrates the full spectrum of modern computing.
              </p>
            </div>

            {/* Futuristic 3D Light Showcase Frame with Resilient Fallback */}
            <div className="relative overflow-hidden rounded-2xl border border-[#0B2A5C]/12 bg-white shadow-[0_14px_40px_rgba(11,42,92,0.08)]">
              <div className="aspect-video w-full">
                {!imageError ? (
                  <img
                    src={BRAND_ASSETS.innovationMesh}
                    alt="3D crystal glass prism neural network representing CCS NEXORA 2026 innovation tracks"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(0,180,255,0.16)_0%,#F2F6FC_75%)] p-6 text-center">
                    <BrainCircuit className="h-10 w-10 text-[#0082CC]" />
                    <p className="mt-3 text-sm font-medium text-[#0B2A5C]">
                      CCS NEXORA 2026 Innovation Arena
                    </p>
                  </div>
                )}
              </div>
              <div className="border-t border-[#0B2A5C]/10 bg-white px-5 py-3.5">
                <p className="text-xs font-medium text-[#334B72]">
                  Core Computing Society · Department of Computer Science · University
                  of Peshawar
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 8 Highlighted Tracks Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {EVENT_TRACKS.map((track, idx) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between rounded-2xl border border-[#0B2A5C]/10 bg-white/90 p-5 shadow-[0_4px_18px_rgba(11,42,92,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#009EE8]/60 hover:bg-white hover:shadow-[0_12px_28px_rgba(0,144,222,0.1)]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#009EE8]/25 bg-[#F2F6FC] transition-colors duration-200 group-hover:border-[#009EE8]/60">
                    <TrackIcon iconName={track.iconName} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold tracking-tight text-[#0B2A5C]">
                      {track.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#334B72]">
                      {track.summary}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
