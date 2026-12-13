export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 11h18m-13 5h2m4 0h2" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    ),
    glass: (
      <>
        <path d="M7 3h10l-1 8a4 4 0 0 1-8 0L7 3Zm5 12v6m-4 0h8M8 8h8" />
      </>
    ),
    music: (
      <>
        <path d="M9 18V5l12-2v13M9 9l12-2" />
        <ellipse cx="6" cy="18" rx="3" ry="2.5" />
        <ellipse cx="18" cy="16" rx="3" ry="2.5" />
      </>
    ),
    pause: (
      <>
        <path d="M8 5v14M16 5v14" strokeWidth="3" />
      </>
    ),
    sparkles: (
      <>
        <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Zm7 0v4m-2-2h4" />
      </>
    ),
    chat: (
      <path d="M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-4-.8L3 21l1.3-5a9 9 0 1 1 16.7-4.5ZM8 10h8m-8 4h5" />
    ),
    share: (
      <>
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="13" height="13" rx="2" />
        <path d="M16 8V3H3v13h5" />
      </>
    ),
    leaf: (
      <>
        <path d="M20 3C5 1 1 11 7 17s16 2 13-14ZM4 21 17 7M8 17v-5m5 0h5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.heart}
    </svg>
  );
}

export function Botanical({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`botanical ${className}`}
      viewBox="0 0 180 280"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.3">
        <path d="M85 276C79 212 112 149 93 24M92 198C56 175 38 135 25 100m70 51c34-21 52-52 60-86M92 111C68 93 55 63 57 31" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${i % 2 ? 4 : -2} ${i * 37})`}>
            <path
              d="M94 46C64 43 67 17 74 9c13 9 22 20 20 37Z"
              fill="currentColor"
              fillOpacity=".08"
            />
            <path
              d="M96 62c25-9 34-28 29-44-19 9-29 24-29 44Z"
              fill="currentColor"
              fillOpacity=".11"
            />
          </g>
        ))}
        <path
          d="M43 139c-23 1-30-18-26-30 13 5 22 15 26 30Zm10 17c17-15 15-31 7-40-9 12-10 24-7 40Zm81-49c25 1 34-16 30-30-15 6-25 16-30 30Z"
          fill="currentColor"
          fillOpacity=".1"
        />
      </g>
    </svg>
  );
}
