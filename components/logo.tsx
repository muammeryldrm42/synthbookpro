import React from "react";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sb_a" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#18D6C8" />
          <stop offset="1" stopColor="#FF3B3B" />
        </linearGradient>
      </defs>
      <path
        d="M15 20c4-6 11-9 19-9 7 0 14 2 19 7"
        stroke="url(#sb_a)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M49 44c-4 6-11 9-19 9-7 0-14-2-19-7"
        stroke="url(#sb_a)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M44 23c-3-2-6-3-10-3-6 0-10 2-13 7"
        stroke="#18D6C8"
        strokeOpacity="0.55"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M20 41c3 2 6 3 10 3 6 0 10-2 13-7"
        stroke="#FF3B3B"
        strokeOpacity="0.55"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
