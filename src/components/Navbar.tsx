import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { label: 'Overview', href: '#hero' },
  { label: 'Registrations', href: '#registrations' },
  { label: 'Tracks', href: '#about' },
  { label: 'Community', href: '#community' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#0B2A5C]/10 bg-white/88 backdrop-blur-xl shadow-[0_4px_24px_rgba(11,42,92,0.05)]'
          : 'border-b border-transparent bg-gradient-to-b from-[#F4F7FC]/90 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="font-display whitespace-nowrap shrink-0 rounded-md px-1 text-lg font-bold tracking-tight text-[#0B2A5C] transition-colors hover:text-[#0077C2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F7FC]"
        >
          CCS NEXORA 2026
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#334B72]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="group relative whitespace-nowrap shrink-0 rounded py-1.5 transition-colors hover:text-[#0B2A5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008CE0]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#009EE8] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#registrations"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#registrations');
            }}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-[#0090DE] to-[#0B3C9E] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(14,73,181,0.22)] transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008CE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F7FC]"
          >
            Register Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#0B2A5C]/15 bg-white/90 text-[#0B2A5C] transition-colors hover:border-[#009EE8] hover:text-[#0E49B5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008CE0] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#0B2A5C]/10 bg-white/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-[#334B72] transition-colors hover:bg-[#00B4FF]/10 hover:text-[#0B2A5C]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#registrations"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#registrations');
                }}
                className="mt-2 flex min-h-[48px] items-center justify-center rounded-lg bg-gradient-to-r from-[#0090DE] to-[#0B3C9E] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(14,73,181,0.22)]"
              >
                Explore Registrations
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
