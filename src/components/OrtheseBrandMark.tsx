type OrtheseBrandMarkProps = {
  size?: number
  className?: string
}

export function OrtheseBrandMark({ size = 18, className }: OrtheseBrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g transform="rotate(-8 12 12)">
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5.5"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="7"
          ry="2.75"
          transform="rotate(42 12 12)"
          stroke="#60a5fa"
          strokeWidth="1.65"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="7"
          ry="2.75"
          transform="rotate(-42 12 12)"
          stroke="#3b82f6"
          strokeWidth="1.65"
        />
        <circle cx="12" cy="12" r="1.7" fill="#93c5fd" />
      </g>
    </svg>
  )
}
