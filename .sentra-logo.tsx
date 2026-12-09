'use client';

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface SentraLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'horizontal' | 'stacked' | 'icon-only';
  theme?: 'dark' | 'light';
  showTagline?: boolean;
}

export function SentraLogoMark({
  className,
  size = 'md',
  theme = 'dark',
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  theme?: 'dark' | 'light';
}) {
  const sizeMap = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-13 h-13',
    xl: 'w-16 h-16',
  };

  void theme;

  return (
    <div className={cn(
      'relative shrink-0 flex items-center justify-center select-none transition-transform duration-300 hover:scale-[1.03]',
      sizeMap[size],
      className
    )}>
      <Image src="/sentraai-logo.png" alt="" width={100} height={100} className="w-full h-full" />
    </div>
  );
}

export function SentraLogo({
  className,
  size = 'md',
  variant = 'horizontal',
  theme = 'dark',
  showTagline = true,
}: SentraLogoProps) {
  if (variant === 'icon-only') {
    return <SentraLogoMark size={size} theme={theme} className={className} />;
  }

  const isStacked = variant === 'stacked';

  return (
    <div
      className={cn(
        'flex items-center select-none',
        isStacked ? 'flex-col text-center gap-3' : 'gap-3.5',
        className
      )}
    >
      <SentraLogoMark size={size} theme={theme} />

      <div className={cn('flex flex-col', isStacked && 'items-center')}>
        <div className="flex items-center gap-1.5 leading-none">
          <span className="text-xl font-bold tracking-tight text-white font-sans">
            Sentra
          </span>
          <span className="text-xl font-bold tracking-tight text-[#00D2E0] font-sans">
            AI
          </span>
        </div>

        {showTagline && (
          <div className="flex items-center gap-1.5 mt-1">
            <span className="w-3 h-0.5 bg-[#00D2E0]/80 rounded-full" />
            <span className="text-[11px] font-normal tracking-wide text-slate-400">
              here is the future.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
