"use client";

import type { CSSProperties } from "react";

interface DeepSeekBrandIconProps {
  size?: number;
  variant?: "hero" | "avatar" | "mark";
  className?: string;
  style?: CSSProperties;
}

/**
 * DeepSeek-inspired deep-ocean-blue whale & wave geometric mark.
 * Used in the empty-session welcome hero, assistant message avatars, and brand accents.
 */
export function DeepSeekBrandIcon({
  size = 28,
  variant = "avatar",
  className,
  style,
}: DeepSeekBrandIconProps) {
  const isAvatar = variant === "avatar";
  const isHero = variant === "hero";
  const radius = isAvatar ? 32 : 18;
  const gradId = `ds-brand-grad-${variant}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      style={{
        flexShrink: 0,
        display: "block",
        ...(isHero ? { filter: "drop-shadow(0 6px 16px rgba(77, 107, 254, 0.24))" } : null),
        ...style,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5C7BFF" />
          <stop offset="55%" stopColor="#4D6BFE" />
          <stop offset="100%" stopColor="#3250E8" />
        </linearGradient>
      </defs>
      {variant !== "mark" && (
        <rect x="2" y="2" width="60" height="60" rx={radius} fill={`url(#${gradId})`} />
      )}
      <path
        d="M15.5 36.6c0-9.6 7.8-16.8 17.5-16.8 6.4 0 11.7 3.1 14.3 8 .9 1.7-.3 3.8-2.2 3.8h-2.9c-1.8 0-3.4.9-4.4 2.4-1.6 2.5-4.4 4.2-7.8 4.2-2.2 0-4.2-.8-5.7-2.1-.6-.5-1.5-.3-1.8.4-.9 2-2.8 3.6-5.1 4.1-1.1.2-1.9-.6-1.9-1.7v-2.3Z"
        fill={variant === "mark" ? "#4D6BFE" : "#FFFFFF"}
        fillOpacity={variant === "mark" ? 1 : 0.96}
      />
      <path
        d="M44.2 25.2c1.9-2.8 4.9-4.6 8.2-4.9.9-.1 1.6.8 1.2 1.6-1 2.2-2.6 4.1-4.7 5.3 2 .4 3.8 1.3 5.2 2.7.6.6.1 1.7-.8 1.6-3.4-.3-6.4-1.9-8.5-4.5-.5-.6-.5-1.2-.6-1.8Z"
        fill={variant === "mark" ? "#4D6BFE" : "#FFFFFF"}
        fillOpacity={variant === "mark" ? 0.9 : 0.94}
      />
      <path
        d="M15 45.4c4.4 2.1 9.5 2.7 14.7 1.6 4.4-.9 8.4-1 12.6.5 2.4.8 4.9.9 7.2.2"
        stroke={variant === "mark" ? "#4D6BFE" : "#FFFFFF"}
        strokeOpacity={variant === "mark" ? 0.65 : 0.72}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="26.2" cy="29.4" r="2.2" fill={variant === "mark" ? "#FFFFFF" : "#3B59EC"} />
    </svg>
  );
}
