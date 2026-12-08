const items = [
  "Free delivery over €200",
  "30-day easy returns",
  "Made in Portugal & Italy",
  "Packed plastic-free",
];

export default function TrustBar() {
  return (
    <div className="mx-auto max-w-[1550px]">
      <ul className="grid grid-cols-2 gap-3 rounded-[2rem] bg-[#1a1410] p-6 text-white sm:grid-cols-4 sm:gap-4 sm:p-8">
        {items.map((t) => (
          <li
            key={t}
            className="flex items-center gap-2.5 text-sm font-semibold sm:justify-center sm:text-base"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e4ecbf] text-[#1a1410]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 13l4 4L19 7" />
              </svg>
            </span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
