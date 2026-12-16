import { useId } from "react";

/** The app's book mark (same path as the MAUI splash icon). Book is 20 x 21 units, centre 12,10.5. */
export const BOOK_PATH =
  "M12 3v18c-3-2-7-3-10-3V5c3 0 7 1 10 3Zm0 0c3-2 7-3 10-3v16c-3 0-7 1-10 3V3Z";

/** MDictionary mark: violet disc with the white book centred in it. */
export default function Logo({ size = 32 }: { size?: number }) {
  const id = useId();
  const bg = `${id}-bg`;

  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="shrink-0">
      <defs>
        <radialGradient id={bg} cx="35%" cy="28%" r="80%">
          <stop offset="0" stopColor="#8b66ff" />
          <stop offset="0.55" stopColor="#5a35d6" />
          <stop offset="1" stopColor="#3b22a3" />
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="16" fill={`url(#${bg})`} />
      {/* scale 0.75 → book is 15 x 15.75; centre 12,10.5 moved to 16,16 */}
      <path d={BOOK_PATH} fill="#fff" transform="translate(7 8.125) scale(0.75)" />
    </svg>
  );
}
