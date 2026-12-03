import React from "react";
export default function InfinityLogo({ size = 40 }) {
    return (
      <div
        className="infinity-logo"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 100 60"
          width={size}
          height={size * 0.6}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="syraGradient" x1="0" y1="0" x2="100" y2="60">
              <stop offset="0%" stopColor="#C4A5FF" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
  
          <path
            d="M25 15
               C8 15 8 45 25 45
               C39 45 61 15 75 15
               C92 15 92 45 75 45
               C61 45 39 15 25 15Z"
            stroke="url(#syraGradient)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }