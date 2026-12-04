import Snowfall from "./Snowfall.jsx";

const socialProfiles = [
  {
    name: "Facebook",
    url: "https://facebook.com/YOUR_USERNAME",
    icon: <span className="text-[27px] font-bold leading-none">f</span>,
  },
  {
    name: "Dribbble",
    url: "https://dribbble.com/YOUR_USERNAME",
    icon: (
      <svg
        className="size-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <circle cx="12" cy="12" r="9" />
        <path
          strokeLinecap="round"
          d="M7 4.5c4.5 4 7.5 9 9 14.5M4 9c5.5 1 11 .5 15.5-2M5 17c3-4 8-6 14.5-5"
        />
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "https://instagram.com/772_fd",
    icon: (
      <svg
        className="size-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/YOUR_USERNAME",
    icon: <span className="text-[18px] font-extrabold">in</span>,
  },
  {
    name: "Behance",
    url: "https://behance.net/YOUR_USERNAME",
    icon: (
      <span className="text-[16px] font-extrabold tracking-[-0.08em]">Bē</span>
    ),
  },
  {
    name: "GitHub",
    url: "https://github.com/YOUR_USERNAME",
    icon: (
      <svg className="size-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.6 10.6 0 0 1 5.57 0c2.13-1.44 3.06-1.14 3.06-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.52.4.34.76 1 .76 2.02v3.13c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    ),
  },
];

function SocialLinks({ isDark }) {
  return (
    <div
      className={`absolute bottom-0 left-1/2 flex w-[min(360px,95%)] -translate-x-1/2 items-center justify-between rounded-md px-5 py-6 shadow-[0_12px_35px_rgba(30,30,40,0.12)] sm:px-7 ${
        isDark ? "bg-[#1f2937]" : "bg-white"
      }`}
    >
      {socialProfiles.map(({ name, url, icon }, index) => (
        <a
          key={name}
          data-scroll-reveal="up"
          style={{ '--scroll-reveal-delay': `${index * 45}ms` }}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          title={name}
          className="flex size-9 items-center justify-center rounded-md text-[#0453e6] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:text-[#023cb0]"
        >
          {icon}
        </a>
      ))}
    </div>
  );
}

function DownloadIcon() {
  return (
    <svg
      className="size-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v3h14v-3"
      />
    </svg>
  );
}

export default function About({ isDark, backgroundColor }) {
  return (
    <section
      className={`relative isolate scroll-mt-[84px] overflow-hidden py-16 transition-colors duration-300 sm:py-20 lg:py-24 ${
        isDark ? "bg-black text-white" : "text-black"
      }`}
      id="about"
      aria-labelledby="about-heading"
      style={{
        backgroundColor: isDark ? "#05070e" : backgroundColor,
        backgroundImage: 'url("/snowy-street.jpg")',
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <Snowfall />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[1] ${
          isDark ? "bg-black/65" : "bg-white/40"
        }`}
      />

      {/* Background */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 ${
          isDark
            ? "bg-none"
            : "bg-[radial-gradient(ellipse_at_left_bottom,_#fff0d4_0%,_transparent_28%),radial-gradient(ellipse_at_right_top,_#ddf8f1_0%,_transparent_28%)]"
        }`}
      />

      <div
        className="relative z-[3] mx-auto max-w-[1324px] px-6 sm:px-10 lg:px-0"
      >
        <h2
          className={`mb-10 text-center text-3xl font-bold tracking-[-0.025em] sm:mb-16 sm:text-[44px] ${
            isDark ? "text-white" : "text-black"
          }`}
          id="about-heading"
          data-scroll-reveal="up"
        >
          About
        </h2>

        <div className="grid items-center gap-16 lg:grid-cols-[512px_1fr] lg:gap-40">
        {/* Profile Image */}
        <div className="relative mx-auto w-full max-w-[512px] pb-14" data-scroll-reveal="left">
          <div className="overflow-hidden rounded-[16px] bg-[#f0f1f3]">
            <img
              className="h-[360px] w-full object-cover object-[center_18%] sm:h-[460px] lg:h-[565px]"
              src="./Diyor.jpg"
              alt="My profile"
            />
          </div>

          <SocialLinks isDark={isDark} />
        </div>

        {/* About Content */}
        <div className="max-w-[620px]" data-scroll-reveal="right">
          <h3
            className={`mb-8 text-3xl font-bold leading-[1.15] tracking-[-0.025em] sm:text-[44px] ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            Men MONDAY akademiyasida o'qiyman
          </h3>

          <p
            className={`mb-6 text-[17px] leading-[1.8] tracking-[0.01em] sm:text-[19px] ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            Salom! Men 14 yoshli, dasturlashga qiziqadigan yosh dasturchiman.
            Hozirda MONDAY akademiyasida Frontend va Backend dasturlash
            yo'nalishlarini o'rganyapman.
          </p>

          <p
            className={`mb-10 text-[17px] leading-[1.8] tracking-[0.01em] sm:text-[19px] ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            Zamonaviy veb-saytlar, interaktiv web-ilovalar va foydalanuvchilar
            uchun qulay raqamli mahsulotlar yaratishga qiziqaman. Maqsadim —
            kelajakda professional Full-Stack Developer bo'lish va o'z
            g'oyalarimni haqiqiy loyihalarga aylantirish.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              data-scroll-reveal="left"
              className={`inline-flex min-h-[58px] items-center justify-center rounded-md px-7 font-semibold text-white shadow-md transition ${
                isDark ? "bg-[#0453e6] hover:bg-[#034de2]" : "bg-black hover:bg-[#00000089]"
              }`}
              href="#portfolio"
            >
              Mening loyihalarim
            </a>

            <a
              data-scroll-reveal="right"
              className={`inline-flex min-h-[58px] items-center justify-center gap-2 rounded-md border px-6 font-semibold transition ${
                isDark
                  ? "border-gray-600 bg-[#1f2937] text-white hover:border-white"
                  : "border-[#e5e5e8] bg-white text-black hover:border-[#000000] hover:text-[#0d16cb]"
              }`}
              href="/Diyor-CV.pdf"
              download
            >
              <DownloadIcon />
              CW-ni yuklab olish  
            </a>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
