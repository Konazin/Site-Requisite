import React from 'react';

export default function Logo({ size = 32, color = '#95B75B', dark = '#323A2B' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Requisite logo">
      <path d="M16 2 L28 10 L28 22 L16 30 L4 22 L4 10 Z" fill={dark} stroke={color} strokeWidth="1.5" />
      <path d="M10 16 L16 10 L22 16 L16 22 Z" fill={color} />
      <path d="M16 10 L19 16 L16 22 L13 16 Z" fill="#7A8469" />
    </svg>
  );
}
