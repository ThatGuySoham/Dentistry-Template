export default function AnimatedLogo({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id="toothG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#38BDF8" />
          <stop offset="1" stopColor="#1E5FD8" />
        </linearGradient>
      </defs>
      <path d="M12 11c3-2 5 0 8 0s5-2 8 0c3 3 1 9 0 13-1 5-1 8-3 8s-2-5-5-5-3 5-5 5-2-3-3-8c-1-4-3-10 0-13Z" fill="url(#toothG)" />
      <g className="orb">
        <ellipse cx="20" cy="20" rx="17" ry="6.5" transform="rotate(-25 20 20)" fill="none" stroke="#38BDF8" strokeOpacity=".6" strokeWidth="1.5" />
        <circle className="spark" cx="34" cy="14" r="2.6" fill="#F59E0B" />
      </g>
    </svg>
  )
}
