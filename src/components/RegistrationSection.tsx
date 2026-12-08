import { ArrowUpRight, BrainCircuit, Gamepad2, Store } from 'lucide-react';
import { motion } from 'motion/react';
import { REGISTRATION_OPTIONS, RegistrationOption } from '../data/eventData';

function RegistrationIcon({ type }: { type: RegistrationOption['iconName'] }) {
  switch (type) {
    case 'ai':
      return <BrainCircuit className="h-7 w-7 text-[#0082CC]" />;
    case 'stall':
      return <Store className="h-7 w-7 text-[#0B3C9E]" />;
    case 'gaming':
      return <Gamepad2 className="h-7 w-7 text-[#0082CC]" />;
  }
}

export function RegistrationSection() {
  return (
    <section
      id="registrations"
      aria-labelledby="registrations-heading"
      className="relative scroll-mt-16 overflow-hidden border-t border-[#0B2A5C]/10 bg-white py-20 sm:py-28"
    >
      {/* Subtle Cyan Top Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.12)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-[#0077C2] uppercase">
            Official Event Registrations
          </p>
          <h2
            id="registrations-heading"
            className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#0B2A5C] sm:text-4xl lg:text-5xl"
          >
            Choose Your Experience
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[#334B72] sm:text-lg">
            Be part of the action. Register for your preferred competition or apply for a
            stall.
          </p>
        </motion.div>

        {/* Three Primary Clickable Registration Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {REGISTRATION_OPTIONS.map((option, idx) => (
            <motion.a
              key={option.id}
              href={option.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-panel group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#0B2A5C]/12 p-6 sm:p-8 shadow-[0_10px_30px_rgba(11,42,92,0.05)] transition-all duration-200 hover:-translate-y-1.5 hover:border-[#009EE8] hover:shadow-[0_22px_48px_rgba(0,144,222,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              {/* Subtle Corner Radial Light */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${option.accentClass} opacity-65 transition-opacity duration-200 group-hover:opacity-100`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#009EE8]/25 bg-[#F2F6FC] transition-transform duration-200 group-hover:scale-105 group-hover:border-[#009EE8]/60">
                    <RegistrationIcon type={option.iconName} />
                  </div>
                  <span className="font-mono text-sm font-semibold tabular-nums text-[#0B2A5C]/50">
                    {option.index}
                  </span>
                </div>

                <p className="mt-6 text-xs font-semibold tracking-wider text-[#0077C2] uppercase">
                  {option.category}
                </p>

                <h3 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-[#0B2A5C]">
                  {option.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#334B72] sm:text-[15px]">
                  {option.description}
                </p>
              </div>

              {/* Large Touch-Friendly CTA Button */}
              <div className="relative z-10 mt-8 pt-4">
                <span className="flex min-h-[50px] w-full items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-[#0090DE] to-[#0B3C9E] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(11,60,158,0.22)] transition-all duration-200 group-hover:brightness-110 group-hover:shadow-[0_12px_28px_rgba(0,144,222,0.34)]">
                  <span className="whitespace-nowrap">{option.ctaLabel}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
