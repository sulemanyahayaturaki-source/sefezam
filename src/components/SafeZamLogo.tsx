import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface SafeZamLogoProps {
  size?: number;
  variant?: 'color' | 'inverse' | 'wireframe';
  className?: string;
}

/**
 * Custom geometric SafeZam brand emblem:
 * Protective shield framing an upward Northern-inspired arch, twin healing leaves,
 * and subtle wellness spark symbolizing hope and a drug-free future for Zamfara State.
 */
export function SafeZamLogo({ size = 48, variant = 'color', className = '' }: SafeZamLogoProps) {
  if (variant === 'wireframe') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-label="SafeZam logo wireframe"
        className={className}
      >
        <path
          d="M32 5L53 13V30.5C53 44.3 43.9 55.2 32 59C20.1 55.2 11 44.3 11 30.5V13L32 5Z"
          stroke="#2C4035"
          strokeWidth="2.2"
          strokeDasharray="4 2"
          fill="#F5F8F6"
        />
        <path d="M32 45V23" stroke="#2C4035" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M32 35C24 35 20 29.5 20 23.5C26 23.5 31 27.5 32 35Z"
          stroke="#2C4035"
          strokeWidth="2"
        />
        <path
          d="M32 31C40 31 44 25.5 44 19.5C38 19.5 33 23.5 32 31Z"
          stroke="#2C4035"
          strokeWidth="2"
        />
      </svg>
    );
  }

  const shieldFill = variant === 'inverse' ? '#FFFFFF' : '#0F6E42';
  const shieldInner = variant === 'inverse' ? '#E4F3EA' : '#158450';
  const leafPrimary = variant === 'inverse' ? '#0F6E42' : '#FFFFFF';
  const leafAccent = variant === 'inverse' ? '#1FA063' : '#BEE9CF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="SafeZam emblem"
      className={className}
    >
      <path
        d="M32 4L54 12.5V30.6C54 44.8 44.6 56.1 32 60C19.4 56.1 10 44.8 10 30.6V12.5L32 4Z"
        fill={shieldFill}
      />
      <path
        d="M32 9.5L49 16.1V30.4C49 41.7 41.6 50.8 32 54.2C22.4 50.8 15 41.7 15 30.4V16.1L32 9.5Z"
        fill={shieldInner}
      />
      {/* Stem */}
      <path
        d="M32 46.5V22"
        stroke={leafPrimary}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Left leaf */}
      <path
        d="M32 38C23.5 37.8 19.5 32 19.5 25.2C26.2 25.2 31.2 29.8 32 38Z"
        fill={leafPrimary}
      />
      {/* Right leaf */}
      <path
        d="M32 33C40.5 32.8 44.5 27 44.5 20.2C37.8 20.2 32.8 24.8 32 33Z"
        fill={leafAccent}
      />
      {/* Subtle wellness bar forming cross motif */}
      <circle cx="32" cy="17.5" r="2.6" fill={leafPrimary} />
    </svg>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E4F3EA] to-[#F5F8F6] text-[#0F6E42] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="w-8 h-8 mb-1.5 opacity-80" />
        <span className="text-[11px] font-medium text-[#2C4035]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
