// Meridian Kiln mark: a kiln arch with the sun inside it.
export default function Logo({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" fillRule="evenodd" d="M2 23V11a10 10 0 0 1 20 0v12Zm10-16.5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" />
      <circle cx="12" cy="11.5" r="2.4" fill="currentColor" />
    </svg>
  );
}
