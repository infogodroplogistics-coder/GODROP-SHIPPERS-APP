import React from 'react';

export const GoDropLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 400 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <text fill="#10B981" style={{ whiteSpace: 'pre' }} fontFamily="Arial, sans-serif" fontSize="90" fontWeight="bold">
        <tspan x="0" y="85">Go</tspan>
    </text>
    <text fill="#1F2937" style={{ whiteSpace: 'pre' }} fontFamily="Arial, sans-serif" fontSize="90" fontWeight="bold">
        <tspan x="160" y="85">Dr</tspan>
    </text>
    <text fill="#1F2937" style={{ whiteSpace: 'pre' }} fontFamily="Arial, sans-serif" fontSize="90" fontWeight="bold">
        <tspan x="320" y="85">p</tspan>
    </text>
    <g transform="translate(15, 0)">
      <path d="M270.4,60.3c5.84,0,10.58,4.74,10.58,10.58,0,8.28-10.58,18.82-10.58,18.82,0,0-10.58-10.55-10.58-18.82,0-5.84,4.74-10.58,10.58-10.58Zm0,3.58c-3.86,0-7,3.14-7,7s3.14,7,7,7,7-3.14,7-7-3.14-7-7-7Z" fill="#1F2937"/>
      <path d="M270.4,65.46c-3.05,0-5.54,2.48-5.54,5.54s2.48,5.54,5.54,5.54,5.54-2.48,5.54-5.54-2.49-5.54-5.54-5.54Z" fill="#FFD700"/>
    </g>
  </svg>
);

export const TruckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const PackageIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
);

export const VideoIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

export const BrainIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h.01M15 12h.01M10.325 9.675a2.5 2.5 0 113.35 3.65m-8.92 2.125a2.5 2.5 0 113.35 3.65M16.65 15.325a2.5 2.5 0 113.35 3.65M9 12a3 3 0 100-6 3 3 0 000 6zM4.68 13.5a3 3 0 100-6 3 3 0 000 6zM19.32 13.5a3 3 0 100-6 3 3 0 000 6zM12 4.5a3 3 0 100-6 3 3 0 000 6z" />
    </svg>
);