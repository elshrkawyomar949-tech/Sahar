export default function Logo({ className = "h-10" }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <svg viewBox="0 0 200 60" className="h-full w-auto" xmlns="http://www.w3.org/2000/svg">
        {/* Vault Icon */}
        <g>
          {/* Outer circle */}
          <circle cx="30" cy="30" r="24" fill="url(#gradient1)" />
          {/* Inner vault door */}
          <circle cx="30" cy="30" r="18" fill="#1e3a8a" />
          {/* Lock mechanism */}
          <circle cx="30" cy="30" r="8" fill="url(#gradient2)" />
          <rect x="28" y="30" width="4" height="8" fill="#1e3a8a" rx="1" />
          {/* Vault lines */}
          <line x1="30" y1="6" x2="30" y2="12" stroke="#60a5fa" strokeWidth="2" />
          <line x1="30" y1="48" x2="30" y2="54" stroke="#60a5fa" strokeWidth="2" />
          <line x1="6" y1="30" x2="12" y2="30" stroke="#60a5fa" strokeWidth="2" />
          <line x1="48" y1="30" x2="54" y2="30" stroke="#60a5fa" strokeWidth="2" />
        </g>
        
        {/* Text */}
        <text x="65" y="28" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="bold" fill="#1e3a8a">
          Tivault
        </text>
        <text x="65" y="45" fontFamily="Arial, sans-serif" fontSize="11" fill="#3b82f6">
          Technologies
        </text>
        
        {/* Gradients */}
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1e40af" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
