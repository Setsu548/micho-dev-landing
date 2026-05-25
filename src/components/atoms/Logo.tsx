interface LogoProps {
  size?: number
  variant?: 'light' | 'dark'
  className?: string
  color?: string
}

export default function Logo({ size = 48, variant = 'light', className = '', color }: LogoProps) {
  const defaultColor = variant === 'light' ? '#e2e2e2' : '#2B2F36'
  const stroke = color ?? defaultColor
  const fill = color ?? defaultColor

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Micho Dev logo"
      role="img"
    >
      <path
        d="M120 180L170 130H342L392 180L342 230H170L120 180Z"
        stroke={stroke}
        strokeWidth="8"
        strokeLinejoin="round"
      />
      <text
        x="256"
        y="198"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="56"
        fontWeight="600"
        fill={fill}
        letterSpacing="4"
      >
        M•D
      </text>
      <circle cx="138" cy="182" r="7" fill={fill} />
      <circle cx="374" cy="226" r="7" fill={fill} />
      <text
        x="256"
        y="310"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="34"
        fontWeight="500"
        fill={fill}
        letterSpacing="8"
      >
        MICHO-DEV
      </text>
    </svg>
  )
}
