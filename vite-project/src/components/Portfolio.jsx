const projects = [
  {
    title: 'Mobile CSS',
    category: 'HTML & CSS',
    image:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Pink abstract interface design',
    description: 'HTML va CSS yordamida yaratilgan, moslashuvchan kartalar tartibi.',
    href: '/mobilecss/index.html',
  },
  {
    title: 'Grid',
    category: 'HTML & CSS',
    image:
      'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Modern architecture reaching into the sky',
    description: 'CSS Grid yordamida yaratilgan to‘rt kartali joylashuv.',
    href: '/grid/index.html',
  },
  {
    title: 'Yangiliklar sahifasi',
    category: 'HTML & CSS',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85',
    imageAlt: 'Noutbukda veb-sahifa dizayni',
    description: 'Asosiy yangilik va so‘nggi xabarlar joylashtirilgan moslashuvchan sahifa.',
    href: '',
  },
]

function ArrowRight() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  )
}

function ProjectCard({ project, index, isDark }) {
  return (
    <article
      className={`overflow-hidden rounded-[10px] border ${
        isDark ? "border-gray-700 bg-black" : "border-[#e1e4e8] bg-white"
      }`}
      data-scroll-reveal={index % 2 === 0 ? 'left' : 'right'}
      style={{ '--scroll-reveal-delay': `${index * 100}ms` }}
    >
      <img
        className="h-[250px] w-full object-cover sm:h-[292px]"
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
      />
      <div className="px-7 py-8 sm:px-9">
        <p className={`mb-3 text-[13px] font-medium uppercase tracking-wide ${
          isDark ? "text-white" : "text-black"
        }`}>
          {project.category || 'UI-UX Design'}
        </p>
        <h3 className={`mb-4 text-xl font-bold ${isDark ? "text-white" : "text-black"}`}>
          {project.title || 'Product Admin Dashboard'}
        </h3>
        <p className={`mb-6 min-h-[72px] text-[16px] leading-[1.5] ${
          isDark ? "text-white" : "text-black"
        }`}>
          {project.description}
        </p>
        <a
          data-scroll-reveal="up"
          className={`inline-flex min-h-14 items-center gap-4 rounded-md border px-7 font-semibold transition hover:border-[#0453e6] hover:text-[#0453e6] ${
            isDark ? "border-gray-600 text-white" : "border-[#e5e5e8] text-black"
          }`}
          href={project.href || `mailto:hello@brooklyn.design?subject=Case%20Study%20${index + 1}`}
        >
          {project.href ? "Proyectni ko'rish" : 'Case Study'}
          <ArrowRight />
        </a>
      </div>
    </article>
  )
}

export default function Portfolio({ isDark, backgroundColor }) {
  return (
    <section
      className={`classic-portfolio relative scroll-mt-[84px] overflow-hidden py-20 transition-colors duration-300 sm:py-24 ${
        isDark ? "classic-portfolio-dark bg-black" : "bg-white"
      }`}
      id="portfolio"
      aria-labelledby="portfolio-heading"
      style={{ backgroundColor: isDark ? "#0a0a0a" : backgroundColor }}
    >
      <div
        aria-hidden="true"
        className="classic-portfolio-frame pointer-events-none absolute inset-5 sm:inset-8"
      />
      <div aria-hidden="true" className="classic-corner classic-corner-left top-10 left-10 sm:top-14 sm:left-14" />
      <div aria-hidden="true" className="classic-corner classic-corner-right top-10 right-10 sm:top-14 sm:right-14" />
      <div aria-hidden="true" className="classic-corner classic-corner-left bottom-10 left-10 rotate-[-90deg] sm:bottom-14 sm:left-14" />
      <div aria-hidden="true" className="classic-corner classic-corner-right bottom-10 right-10 rotate-90 sm:bottom-14 sm:right-14" />
      <div className="relative z-10 mx-auto max-w-[1556px] px-6 sm:px-10">
        <div className="mx-auto mb-16 max-w-[680px] text-center sm:mb-20" data-scroll-reveal="up">
          <h2
            className={`mb-5 font-serif text-4xl font-bold tracking-[0.04em] sm:text-[44px] ${
              isDark ? "text-white" : "text-black"
            }`}
            id="portfolio-heading"
          >
            Portfolio
          </h2>
          <div
            aria-hidden="true"
            className={`classic-portfolio-ornament mx-auto mb-6 h-3 w-36 ${
              isDark ? "opacity-70" : ""
            }`}
          />
          <p className={`text-[17px] leading-[1.6] sm:text-[19px] ${
            isDark ? "text-white" : "text-black"
          }`}>
            Bu yerda foydalanuvchiga yo‘naltirilgan va vizual jihatdan jozibali interfeyslar yaratish bo‘yicha mahoratimni namoyon etuvchi so‘nggi ishlarimdan namunalar keltirilgan.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.image} project={project} index={index} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  )
}
