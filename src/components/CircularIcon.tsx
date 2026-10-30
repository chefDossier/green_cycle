export const CircularIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="8" strokeDasharray="160 80" />
    <path d="M50 10 L50 30" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
    <path d="M85 50 L65 50" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
  </svg>
);