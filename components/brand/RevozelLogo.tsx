import React from 'react';
import { cn } from '@/lib/utils';

interface RevozelLogoProps {
  variant?: 'default' | 'dark' | 'mark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const markSizes = {
  sm: 24,
  md: 28,
  lg: 36,
};

const textSizes = {
  sm: 'text-[17px]',
  md: 'text-xl',
  lg: 'text-2xl',
};

export function RevozelMark({
  variant = 'default',
  size = 28,
  className,
}: {
  variant?: 'default' | 'dark';
  size?: number;
  className?: string;
}) {
  const isDark = variant === 'dark';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('shrink-0', className)}
      aria-hidden="true"
    >
      <path
        d="M9 8.5C9 7.12 10.12 6 11.5 6H19V42H11.5C10.12 42 9 40.88 9 39.5V8.5Z"
        fill={isDark ? '#F3EEE8' : '#244C3B'}
      />
      <path
        d="M19 6H27.5C34.4 6 39 10.3 39 16.5C39 22.1 35.2 26.2 29.2 27L19 28.4V19.6L26.8 18.6C28.8 18.3 29.8 17.5 29.8 16.4C29.8 15.1 28.7 14.3 26.7 14.3H19V6Z"
        fill={isDark ? '#A5C3AA' : '#17645F'}
      />
      <path
        d="M20.2 26.2L29.6 24.9L39.6 39.1C40.6 40.4 39.6 42 38 42H30.2C29.3 42 28.5 41.5 28 40.8L19 27.9L20.2 26.2Z"
        fill={isDark ? '#E5E8CE' : '#789575'}
      />
      <path
        d="M19 26.6L25.4 25.8L22.2 31.6L19 27.9V26.6Z"
        fill="#244C3B"
        fillOpacity={isDark ? 0.45 : 0.35}
      />
    </svg>
  );
}

export function RevozelLogo({
  variant = 'default',
  size = 'md',
  className,
}: RevozelLogoProps) {
  const isDark = variant === 'dark';

  if (variant === 'mark') {
    return <RevozelMark size={markSizes[size]} className={className} />;
  }

  return (
    <span className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <RevozelMark variant={isDark ? 'dark' : 'default'} size={markSizes[size]} />
      <span
        className={cn(
          'font-heading font-extrabold tracking-[-0.03em] leading-none',
          textSizes[size],
          isDark ? 'text-[#F3EEE8]' : 'text-[#244C3B]'
        )}
      >
        Revozel
      </span>
    </span>
  );
}
