import { useEffect, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Portfolio from './components/Portfolio.jsx'
import Contact from './components/Contact.jsx'
import PortalIntro from './components/PortalIntro.jsx'
import AiChat from './components/AiChat.jsx'
import Gallery from './components/Gallery.jsx'

export default function App() {
  const [hasEnteredPortal, setHasEnteredPortal] = useState(false)
  const pageContentRef = useRef(null)
  const [isDark, setIsDark] = useState(() => {
    return window.localStorage.getItem('site-theme') === 'dark'
  })
  const [heroBackgroundColor, setHeroBackgroundColor] = useState(() => {
    return window.localStorage.getItem('hero-background-color') || '#ffffff'
  })
  const [aboutBackgroundColor, setAboutBackgroundColor] = useState(() => {
    return window.localStorage.getItem('about-background-color') || '#ffffff'
  })
  const [portfolioBackgroundColor, setPortfolioBackgroundColor] = useState(() => {
    return window.localStorage.getItem('portfolio-background-color') || '#ffffff'
  })
  const [contactBackgroundColor, setContactBackgroundColor] = useState(() => {
    return window.localStorage.getItem('contact-background-color') || '#ffffff'
  })

  useEffect(() => {
    window.localStorage.setItem('site-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    window.localStorage.setItem('hero-background-color', heroBackgroundColor)
  }, [heroBackgroundColor])

  useEffect(() => {
    window.localStorage.setItem('about-background-color', aboutBackgroundColor)
  }, [aboutBackgroundColor])

  useEffect(() => {
    window.localStorage.setItem('portfolio-background-color', portfolioBackgroundColor)
  }, [portfolioBackgroundColor])

  useEffect(() => {
    window.localStorage.setItem('contact-background-color', contactBackgroundColor)
  }, [contactBackgroundColor])

  useEffect(() => {
    const pageContent = pageContentRef.current
    if (!hasEnteredPortal || !pageContent) return undefined
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof window.IntersectionObserver !== 'function'
    ) {
      return undefined
    }

    const revealSelector = '[data-scroll-reveal]'
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.setAttribute('data-scroll-visible', 'true')
          revealObserver.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    function observeNode(node) {
      if (!(node instanceof Element)) return
      if (node.matches(revealSelector)) revealObserver.observe(node)
      node.querySelectorAll(revealSelector).forEach((element) => {
        revealObserver.observe(element)
      })
    }

    observeNode(pageContent)
    pageContent.dataset.scrollReady = 'true'

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach(observeNode)
      })
    })
    mutationObserver.observe(pageContent, { childList: true, subtree: true })

    return () => {
      revealObserver.disconnect()
      mutationObserver.disconnect()
      delete pageContent.dataset.scrollReady
    }
  }, [hasEnteredPortal])

  function setSharedBackgroundColor(color) {
    setHeroBackgroundColor(color)
    setAboutBackgroundColor(color)
    setPortfolioBackgroundColor(color)
    setContactBackgroundColor(color)
  }

  function toggleTheme() {
    if (isDark) setSharedBackgroundColor('#ffffff')
    setIsDark((current) => !current)
  }

  if (!hasEnteredPortal) {
    return <PortalIntro onEnter={() => setHasEnteredPortal(true)} />
  }

  return (
    <>
      <Header
        isDark={isDark}
        onToggleDark={toggleTheme}
        backgroundColor={heroBackgroundColor}
      />
      <main className="pt-[84px]" ref={pageContentRef}>
        <Hero
          isDark={isDark}
          backgroundColor={heroBackgroundColor}
        />
        <About isDark={isDark} backgroundColor={aboutBackgroundColor} />
        <Portfolio isDark={isDark} backgroundColor={portfolioBackgroundColor} />
        <Gallery isDark={isDark} backgroundColor={portfolioBackgroundColor} />
        <Contact isDark={isDark} backgroundColor={contactBackgroundColor} />
        <AiChat isDark={isDark} />
      </main>
    </>
  )
}
