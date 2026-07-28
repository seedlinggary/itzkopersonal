const paths = {
  chart: 'M4 19V5m5 14V9m5 10V3m5 16v-7',
  pipeline: 'M4 6h16M4 12h10M4 18h16M18 9v6',
  brain: 'M9 4a3 3 0 0 0-3 3v1a3 3 0 0 0-1 5.83V17a3 3 0 0 0 3 3h1m3-16a3 3 0 0 1 3 3v1a3 3 0 0 1 1 5.83V17a3 3 0 0 1-3 3h-1m0-16v16',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm3.5-14.5-2 5-5 2 2-5 5-2Z',
  check: 'm5 13 4 4L19 7',
  quote: 'M9 7H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1v3l-2 2h4v-7a3 3 0 0 0-1-5Zm10 0h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1v3l-2 2h4v-7a3 3 0 0 0-1-5Z',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
}

export default function Icon({ name, className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name] || paths.check} />
    </svg>
  )
}
