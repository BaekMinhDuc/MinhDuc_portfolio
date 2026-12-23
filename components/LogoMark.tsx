/** MD monogram. Keep the path in sync with app/icon.svg. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M10 45V19L23 35.5L36 19V45M36 19H41A13 13 0 0 1 41 45H36" />
    </svg>
  );
}
