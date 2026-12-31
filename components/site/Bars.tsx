// The four rising bars from the logo. Used in the logo, beside homepage section headings & (larger)
// next to Matthew's photo. Don't add them anywhere else.
export default function Bars({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 26" aria-hidden="true" className={className}>
      <path fill="var(--color-ink)" d="M0 21h5v5H0zM7.5 17h5v9h-5zM15 10.5h5V26h-5z" />
      <path fill="var(--color-accent)" d="M22.5 0h5v26h-5z" />
    </svg>
  );
}
