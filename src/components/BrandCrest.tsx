import React from 'react';

export const BrandCrest: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="30" fill="#0F0B0C" stroke="#C9A14A" strokeWidth="2.2" />
    <circle cx="32" cy="32" r="25" stroke="#C9A14A" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 3" />
    <path
      d="M25 18L29 13L32 17L35 13L39 18H25Z"
      fill="#E2C175"
    />
    <text
      x="32"
      y="41"
      textAnchor="middle"
      fill="#E2C175"
      fontFamily="Cormorant Garamond, Georgia, serif"
      fontWeight="700"
      fontSize="21"
      letterSpacing="1.5"
    >
      RV
    </text>
  </svg>
);
