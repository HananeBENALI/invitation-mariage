/** Eight folded petals around the same star used in the zellige border. */
export function Rosette({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="-100 -100 200 200"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${45 * i})`}>
          <path
            d="M0-12C-5-29-32-39-22-58C-13-59-6-70 0-87C6-70 13-59 22-58C32-39 5-29 0-12Z"
            fill="currentColor"
            fillOpacity=".09"
          />
          <path d="M0-27C-3-39-16-45-15-55Q-4-61 0-74Q4-61 15-55C16-45 3-39 0-27ZM0-49V-64M-22-60Q-31-68-30-78Q-20-76-19-68" />
          <circle cy="-94" r="1.8" fill="currentColor" />
        </g>
      ))}
      <path
        d="m0-20 6 6h8v8l6 6-6 6v8H6l-6 6-6-6h-8V6l-6-6 6-6v-8h8Z"
        fill="currentColor"
      />
      <circle r="6" fill="var(--paper, #fbf2df)" stroke="none" />
    </svg>
  );
}
