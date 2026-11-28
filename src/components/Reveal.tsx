import React, { useState } from 'react';
import { motion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function ArchitecturalImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  priority = false,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#EAE4D8] border border-[#DDD6C8] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#8C7355]"
        >
          <rect x="4" y="8" width="32" height="24" stroke="currentColor" strokeWidth="1" />
          <line x1="16" y1="8" x2="16" y2="32" stroke="currentColor" strokeWidth="1" />
          <line x1="4" y1="20" x2="36" y2="20" stroke="currentColor" strokeWidth="1" />
        </svg>
        <p className="font-serif text-lg text-[#1A1918]">{title || 'Architectural Monograph'}</p>
        <p className="mt-1 text-xs text-[#6A655D]">Dubai Design District Archive</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAE4D8] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

export function ElevationMotifSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 120"
      fill="none"
      aria-hidden="true"
      className={`w-full text-[#8C7355]/55 ${className}`}
    >
      <line x1="0" y1="104" x2="360" y2="104" stroke="currentColor" strokeWidth="0.75" />
      <rect x="36" y="42" width="128" height="62" stroke="currentColor" strokeWidth="0.75" />
      <rect x="96" y="18" width="168" height="24" stroke="currentColor" strokeWidth="0.75" />
      <rect x="192" y="42" width="124" height="62" stroke="currentColor" strokeWidth="0.75" />
      <line x1="68" y1="42" x2="68" y2="104" stroke="currentColor" strokeWidth="0.6" />
      <line x1="254" y1="42" x2="254" y2="104" stroke="currentColor" strokeWidth="0.6" />
      <line x1="18" y1="18" x2="18" y2="104" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
    </svg>
  );
}
