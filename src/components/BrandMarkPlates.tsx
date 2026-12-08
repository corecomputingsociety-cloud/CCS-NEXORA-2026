import { BRAND_ASSETS } from '../data/eventData';

interface CcsLogoPlateProps {
  size?: 'sm' | 'md' | 'lg';
}

export function CcsLogoPlate({ size = 'md' }: CcsLogoPlateProps) {
  const dimensions =
    size === 'sm'
      ? 'h-12 w-12 p-1'
      : size === 'lg'
        ? 'h-24 w-24 sm:h-28 sm:w-28 p-1.5'
        : 'h-16 w-16 sm:h-20 sm:w-20 p-1.5';

  return (
    <div
      className={`relative shrink-0 rounded-full bg-white shadow-[0_10px_28px_rgba(11,42,92,0.1)] ring-1 ring-[#0B2A5C]/12 transition-transform duration-300 hover:scale-[1.03] ${dimensions}`}
    >
      <img
        src={BRAND_ASSETS.ccsLogo}
        alt="Core Computing Society (CCS) University of Peshawar Official Logo"
        referrerPolicy="no-referrer"
        className="h-full w-full rounded-full object-contain"
      />
    </div>
  );
}

interface NexoraLogoPlateProps {
  size?: 'sm' | 'md' | 'lg';
}

export function NexoraLogoPlate({ size = 'md' }: NexoraLogoPlateProps) {
  const dimensions =
    size === 'sm'
      ? 'h-12 px-3 py-1.5 rounded-xl'
      : size === 'lg'
        ? 'h-20 sm:h-24 md:h-28 px-4 sm:px-6 py-2.5 sm:py-3 rounded-2xl'
        : 'h-16 sm:h-20 px-4 py-2 rounded-xl';

  return (
    <div
      className={`relative flex items-center justify-center bg-[#F2F6FC] shadow-[0_12px_32px_rgba(0,180,255,0.14)] ring-1 ring-[#0B2A5C]/12 transition-transform duration-300 hover:scale-[1.02] ${dimensions}`}
    >
      <img
        src={BRAND_ASSETS.nexoraLogo}
        alt="CCS NEXORA 2026 Official Event Logo"
        referrerPolicy="no-referrer"
        className="h-full w-auto max-w-full object-contain"
      />
    </div>
  );
}
