export default function BrandMark({ className = 'w-8 h-8' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28" stroke="#B18A4B" strokeWidth="1.25" />
      <path
        d="M16 42L32 19L48 42H16Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 42L32 29.5L40 42"
        stroke="#A34E24"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="13.5" r="2" fill="#A34E24" />
    </svg>
  );
}
