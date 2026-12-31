import { wedding } from '../config/wedding.config'
export function Lotus({ className = '' }: { className?: string }) {
  return (
    <svg className={`lotus ${className}`} viewBox="0 0 100 66" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.4">
        <path d="M50 58C21 44 31 17 50 5C69 17 79 44 50 58Z" />
        <path d="M50 58C18 60 7 34 10 19C34 20 47 33 50 58ZM50 58C82 60 93 34 90 19C66 20 53 33 50 58Z" />
        <path d="M50 58C20 69 4 54 1 40C24 34 41 44 50 58ZM50 58C80 69 96 54 99 40C76 34 59 44 50 58Z" />
        <path d="M50 58V22" />
      </g>
    </svg>
  )
}
export function Monogram({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`monogram ${small ? 'small' : ''}`}
      aria-label={`${wedding.monogram.groom} & ${wedding.monogram.bride}`}
    >
      <svg viewBox="0 0 130 130" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth=".8">
          <path d="M65 3C77 20 103 14 109 34S110 74 124 83C104 88 105 113 86 116S65 121 65 128C53 111 27 117 21 97S20 57 6 48C26 43 25 18 44 15S65 10 65 3Z" />
          <circle cx="65" cy="65" r="49" />
          <circle cx="65" cy="65" r="45" strokeDasharray="1 5" />
          <path d="M65 9V21M65 109V121M9 65H21M109 65H121" />
        </g>
      </svg>
      <span>
        {wedding.monogram.groom}
        <span className="mono-amp">&</span>
        {wedding.monogram.bride}
      </span>
    </span>
  )
}
export function Divider() {
  return (
    <div className="ornament-divider" aria-hidden="true">
      <span />
      <Lotus />
      <span />
    </div>
  )
}
export function Kolam({ className = '' }: { className?: string }) {
  return (
    <svg className={`kolam ${className}`} viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1">
        <path d="M100 10Q165 35 100 100Q35 165 10 100Q35 35 100 100Q165 165 100 190Q35 165 100 100Q165 35 190 100Q165 165 100 100Q35 35 100 10Z" />
        <path d="M100 30Q145 45 100 100Q45 145 30 100Q45 45 100 100Q145 145 100 170Q45 145 100 100Q145 45 170 100Q145 145 100 100Q45 45 100 30Z" />
        <path d="M100 1L199 100L100 199L1 100Z" strokeDasharray="1 5" />
      </g>
      {[50, 75, 100, 125, 150].map((x) =>
        [50, 75, 100, 125, 150].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill="currentColor" />
        )),
      )}
    </svg>
  )
}
export function Lamp({ className = '' }: { className?: string }) {
  return (
    <svg className={`lamp ${className}`} viewBox="0 0 120 340" aria-hidden="true">
      <defs>
        <linearGradient id={`brass-${className}`}>
          <stop stopColor="#7a5524" />
          <stop offset=".5" stopColor="#e0bd6b" />
          <stop offset="1" stopColor="#946a2e" />
        </linearGradient>
      </defs>
      <g fill={`url(#brass-${className})`}>
        <path d="M52 111H68L65 270L83 291H37L55 270Z" />
        <ellipse cx="60" cy="296" rx="39" ry="8" />
        <path d="M34 297L20 315H100L86 297Z" />
        <ellipse cx="60" cy="317" rx="48" ry="9" />
        <path d="M14 97Q60 126 106 97L94 117Q60 139 26 117Z" />
        <ellipse cx="60" cy="98" rx="46" ry="7" />
        <path d="M56 96L55 66L60 52L65 66L64 96Z" />
        <circle cx="60" cy="146" r="11" />
      </g>
      <g className="flames" fill="#ffdc8a">
        <path d="M19 95Q5 75 21 61Q33 83 19 95Z" />
        <path d="M99 95Q86 75 101 61Q114 83 99 95Z" />
      </g>
    </svg>
  )
}
