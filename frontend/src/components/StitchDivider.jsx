// Clean structural hairline divider in Midnight Ink & Alabaster Silk tokens.
export default function StitchDivider({ className = '', variant = 'dark' }) {
  return (
    <div
      className={`w-full border-t ${
        variant === 'light' ? 'border-[#FBF3E8]/20' : 'border-[#3F1D38]'
      } ${className}`}
      aria-hidden="true"
    />
  );
}
