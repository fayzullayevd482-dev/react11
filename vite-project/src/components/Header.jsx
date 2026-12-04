import LightToggle from './LightToggle.jsx'

const navigation = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Galereya', href: '#gallery' },
]

function getNavigationLinkClass(isDark) {
  return `flex h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
    isDark
      ? 'text-white/75 hover:bg-white/10 hover:text-white focus-visible:outline-white'
      : 'text-[#4b5563] hover:bg-black/5 hover:text-[#111827] focus-visible:outline-[#111827]'
  }`
}

function getContactLinkClass(isDark) {
  return `group inline-flex h-11 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-white shadow-[0_5px_0_#1e3a8a,0_9px_16px_rgba(37,99,235,0.22)] transition-[transform,box-shadow,background-color] duration-150 hover:-translate-y-0.5 hover:shadow-[0_7px_0_#1e3a8a,0_12px_20px_rgba(37,99,235,0.3)] active:translate-y-[3px] active:shadow-[0_1px_0_#1e3a8a,0_3px_8px_rgba(37,99,235,0.18)] focus-visible:outline-2 focus-visible:outline-offset-4 ${
    isDark
      ? 'bg-[#6d55e8] hover:bg-[#5a43cf] focus-visible:outline-[#9b8cff]'
      : 'bg-[#2563eb] hover:bg-[#1d4ed8] focus-visible:outline-[#1d4ed8]'
  }`
}

function Logo({ isDark }) {
  return (
    <a className="flex shrink-0 items-center gap-3" href="#top" aria-label="DF_">
      <span className="relative flex h-16 w-12 items-center justify-center rounded-[16px] border-[3px] border-[#0453e6] bg-[#0453e6] shadow-[0_5px_14px_rgba(4,83,230,0.28)]">
        <span className="absolute top-[7px] h-[3px] w-4 rounded-full bg-white/70" />
        <span className="mt-1 flex size-9 items-center justify-center rounded-full border-2 border-white/90 text-xl font-bold text-white">
          D
        </span>
        <span className="absolute bottom-[5px] size-2 rounded-full border border-white/80" />
      </span>
      <span className={`text-[27px] font-bold tracking-tight ${isDark ? "text-white" : "text-[#07070d]"}`}>DF_</span>
    </a>
  )
}

function Navigation({ isDark }) {
  const linkClass = getNavigationLinkClass(isDark)

  return (
    <nav className="hidden items-center gap-1 md:flex lg:gap-2" aria-label="Main navigation">
      {navigation.map((item) => (
        <a
          className={linkClass}
          href={item.href}
          key={item.label}
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}

export default function Header({
  isDark,
  onToggleDark,
  backgroundColor,
}) {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 shadow-sm"
      style={{ backgroundColor: isDark ? "#000000" : backgroundColor }}
    >
      <div className="mx-auto flex h-[84px] max-w-[1360px] items-center justify-between px-6 sm:px-10 lg:px-0">
        <Logo isDark={isDark} />
        <div className="flex items-center gap-4 lg:gap-8">
          <Navigation isDark={isDark} />
          <a
            className={getContactLinkClass(isDark)}
            href="#contact"
          >
            Contact
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
          <LightToggle
            isDark={isDark}
            onToggleDark={onToggleDark}
            backgroundColor={isDark ? "#000000" : backgroundColor}
            className="translate-x-2"
          />
        </div>
      </div>
    </header>
  )
}
