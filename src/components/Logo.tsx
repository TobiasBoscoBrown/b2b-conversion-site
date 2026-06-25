type Props = { className?: string; mono?: boolean }

export function Logo({ className = '', mono = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 font-display font-700 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="8" fill={mono ? 'currentColor' : '#5B5BFF'} />
        <path
          d="M9 23V9l7 9 7-9v14"
          fill="none"
          stroke={mono ? '#0B1437' : '#ffffff'}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[1.35rem] tracking-tight">Northwind</span>
    </span>
  )
}
