export default function LightToggle({ isDark, onToggleDark, backgroundColor = "#ffffff", className = "" }) {
  const isWhiteHeader = !isDark && backgroundColor.toLowerCase() === "#ffffff"

  return (
    <button
      type="button"
      aria-label={isDark ? "Oq fon rejimini yoqish" : "Qora fon rejimini yoqish"}
      aria-pressed={isDark}
      onClick={onToggleDark}
      className={`z-10 flex size-11 items-center justify-center rounded-full shadow-md transition ${
        isWhiteHeader
          ? "bg-black text-white hover:bg-[#1f1f1f]"
          : isDark
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-white text-[#0453e6] hover:bg-blue-50"
      } ${className}`}
    >
      <svg
        aria-hidden="true"
        className="size-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 18h6m-5 3h4m-5-6.2a7 7 0 1 1 6 0c-.8.5-1 1.2-1 2.2h-4c0-1-.2-1.7-1-2.2Z"
        />
      </svg>
    </button>
  )
}
