import StarfieldVideo from "./StarfieldVideo.jsx";
import "./Hero.css";

function AnimatedWords({ text, startDelay = 0 }) {
  const words = text.split(/\s+/);

  return (
    <p aria-label={text}>
      {words.map((word, index) => (
        <span
          aria-hidden="true"
          className="hero-animated-word"
          key={`${word}-${index}`}
          style={{ animationDelay: `${startDelay + index * 36}ms` }}
        >
          {word}{index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}

export default function Hero({ isDark, backgroundColor }) {
  return (
    <section
      className={`relative isolate scroll-mt-[84px] overflow-hidden ${
        isDark ? "bg-black" : ""
      }`}
      id="top"
      aria-labelledby="hero-heading"
      style={{ backgroundColor: isDark ? "#000000" : backgroundColor }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          className={`absolute inset-0 z-[1] ${
            isDark ? "bg-black/25" : "bg-white/40"
          }`}
        />
        <StarfieldVideo
          className="hero-cosmos-video"
          style={{ zIndex: 0, opacity: isDark ? 0.8 : 0.55 }}
        />
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 -z-10 w-full md:w-[49%] ${
          isDark
            ? "bg-none"
            : "bg-gradient-to-br from-transparent via-[#f9ddff] to-[#e6fff6]"
        }`}
      />

      <div
        className="relative z-10 mx-auto grid min-h-[calc(100svh-84px)] max-w-[1360px] items-center gap-10 px-6 py-8 sm:px-10 sm:py-10 md:grid-cols-2 md:gap-16 md:py-12 lg:px-0"
      >
        <div className="max-w-[620px]">
          <p
            className={`hero-reveal hero-reveal--eyebrow mb-3 text-sm font-semibold uppercase tracking-[0.18em] ${
              isDark ? "text-blue-200" : "text-blue-700"
            }`}
          >
            # salom men
          </p>
          <h1
            className={`hero-reveal hero-reveal--title mb-5 text-[clamp(2.25rem,8vw,3.75rem)] font-bold leading-[1.05] tracking-[-0.035em] ${
              isDark ? "text-white" : "text-black"
            }`}
            id="hero-heading"
          >
            Fayzullayev Diyor
          </h1>
          <div
            className={`hero-reveal hero-reveal--copy mb-7 max-w-[620px] space-y-3 text-[16px] leading-[1.75] tracking-[0.01em] sm:text-[17px] ${
              isDark ? "text-white/85" : "text-black/80"
            }`}
          >
            <AnimatedWords
              startDelay={100}
              text="I'm a freelance UI/UX designer and developer."
            />
            <AnimatedWords
              startDelay={500}
              text="Men zamonaviy, moslashuvchan va chiroyli veb-saytlar yaratishga qiziqadigan frontend dasturchiman. Ijodiy g‘oyalarni interaktiv veb-loyihalarga aylantirishni, tartibli kod yozishni va foydalanuvchiga qulay dizaynlar yaratishni yoqtiraman. Maqsadim — zamonaviy texnologiyalar yordamida sifatli, o‘ziga xos veb-saytlar yaratish."
            />
          </div>
          <a
            className={`hero-reveal hero-reveal--action inline-flex min-h-11 items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${
              isDark
                ? "bg-white text-[#10121b] hover:bg-white/85 focus-visible:outline-white"
                : "bg-[#111827] text-white hover:bg-[#273449] focus-visible:outline-[#111827]"
            }`}
            href="#portfolio"
          >
            Loyihalarimni ko‘rish
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div
          className={`hero-portrait mx-auto w-full max-w-[560px] overflow-hidden rounded-3xl border ${
            isDark
              ? "border-white/15 bg-white/5"
              : "border-black/10 bg-white"
          }`}
        >
          <img
            className="h-[clamp(250px,52svh,560px)] w-full object-cover object-[center_20%]"
            src="./Diyor.jpg"
            alt="Fayzullayev Diyor, freelance designer and developer"
          />
        </div>
      </div>
    </section>
  );
}
