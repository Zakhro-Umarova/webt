/** Original illustration: a browser window, connected nodes and learning cards. */
export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 440 320" className={className} role="img" aria-label="Web technologies illustration">
      <defs>
        <linearGradient id="hg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#22c3d6" /><stop offset="1" stopColor="#4f63d9" /></linearGradient>
      </defs>
      <circle cx="220" cy="160" r="140" fill="rgba(255,255,255,.07)" />
      <g stroke="rgba(255,255,255,.35)" strokeWidth="2" strokeDasharray="4 6" fill="none">
        <path d="M70 70 L170 120" /><path d="M370 60 L290 120" /><path d="M360 260 L290 200" /><path d="M80 250 L160 205" />
      </g>
      {[[70, 70, "1.0"], [370, 60, "2.0"], [360, 260, "3.0"], [80, 250, "4.0"]].map(([x, y, l]) => (
        <g key={String(l)}>
          <circle cx={x as number} cy={y as number} r="26" fill="url(#hg)" />
          <text x={x as number} y={(y as number) + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">{l as string}</text>
        </g>
      ))}
      <rect x="150" y="105" width="140" height="110" rx="12" fill="#fff" />
      <rect x="150" y="105" width="140" height="24" rx="12" fill="#e8ecf8" />
      <rect x="150" y="117" width="140" height="12" fill="#e8ecf8" />
      <circle cx="165" cy="117" r="3.5" fill="#f0716b" /><circle cx="177" cy="117" r="3.5" fill="#f5c04c" /><circle cx="189" cy="117" r="3.5" fill="#4cc38a" />
      <text x="165" y="156" fontSize="15" fontWeight="700" fill="#1f2a6b">&lt;/&gt;</text>
      <rect x="165" y="168" width="70" height="7" rx="3.5" fill="#c9d1ee" />
      <rect x="165" y="182" width="104" height="7" rx="3.5" fill="#c9d1ee" />
      <rect x="165" y="196" width="48" height="7" rx="3.5" fill="#22c3d6" />
    </svg>
  );
}
