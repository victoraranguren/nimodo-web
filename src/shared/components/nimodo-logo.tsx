import { useId } from "react";

interface NimodoLogoProps {
  size?: number;
  decorative?: boolean;
  className?: string;
}

/**
 * Official nimodo geometric mark: an architectural outer block framing two
 * equal white squares arranged symmetrically along the diagonal.
 */
export function NimodoLogo({
  size = 36,
  decorative = false,
  className,
}: NimodoLogoProps) {
  const uid = useId();
  const frameGrad = `${uid}-frame`;
  const strokeGrad = `${uid}-stroke`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 128 128"
      width={size}
      height={size}
      fill="none"
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "nimodo logo"}
      aria-hidden={decorative ? true : undefined}
    >
      <defs>
        <linearGradient
          id={frameGrad}
          x1="12"
          y1="10"
          x2="116"
          y2="118"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#191D2E" />
          <stop offset="100%" stopColor="#0E1019" />
        </linearGradient>
        <linearGradient
          id={strokeGrad}
          x1="12"
          y1="12"
          x2="116"
          y2="116"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7AA2F7" />
          <stop offset="55%" stopColor="#4A5A8F" />
          <stop offset="100%" stopColor="#BB9AF7" />
        </linearGradient>
      </defs>

      <rect
        x="8"
        y="8"
        width="112"
        height="112"
        rx="24"
        fill={`url(#${frameGrad})`}
        stroke={`url(#${strokeGrad})`}
        strokeWidth="4.5"
      />

      {/* Two equal white geometric squares arranged symmetrically along the diagonal */}
      <rect x="30" y="66" width="32" height="32" rx="5" fill="#FFFFFF" />
      <rect x="66" y="30" width="32" height="32" rx="5" fill="#FFFFFF" />
    </svg>
  );
}
