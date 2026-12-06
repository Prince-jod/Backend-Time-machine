import { Link } from 'react-router-dom'

export function LogoMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7c7cff" />
          <stop offset="1" stopColor="#4aa3ff" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="#181b24" stroke="rgba(255,255,255,0.1)" />
      <circle cx="16" cy="16" r="8" fill="none" stroke="url(#logo-g)" strokeWidth="2.5" />
      <path d="M16 11v5l3.5 2" fill="none" stroke="url(#logo-g)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Logo({ to = '/', compact = false }) {
  return (
    <Link to={to} className="flex items-center gap-2.5" aria-label="AI Backend Time Machine home">
      <LogoMark />
      {!compact && <span className="whitespace-nowrap text-[0.95rem] font-semibold tracking-tight">AI Backend Time Machine</span>}
    </Link>
  )
}
