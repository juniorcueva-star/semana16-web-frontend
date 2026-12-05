// Balón dibujado en SVG para los adornos.
export default function Balon({ className = '' }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="30" fill="#f5f2e8" />
      <path d="M32 20l11 8-4 13H25l-4-13z" fill="#08231a" />
      <path
        d="M32 20V3M43 28l16-6M39 41l11 14M25 41L14 55M21 28L5 22"
        stroke="#08231a"
        strokeWidth="2"
        fill="none"
      />
      <path d="M24 4l8 6 8-6zM60 20l-8 5 7 9zM54 52l-9-4-3 12zM10 52l9-4 3 12zM4 20l8 5-7 9z" fill="#08231a" />
      <circle cx="32" cy="32" r="30" fill="none" stroke="#08231a" strokeWidth="1.5" />
    </svg>
  );
}
