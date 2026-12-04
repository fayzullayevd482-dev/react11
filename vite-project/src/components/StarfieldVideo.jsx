import { useEffect, useRef } from 'react'

export default function StarfieldVideo({ className = '', style }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    const canvas = document.createElement('canvas')
    canvas.width = 1280
    canvas.height = 720

    const context = canvas.getContext('2d')
    if (!video || !context || typeof canvas.captureStream !== 'function') return undefined

    const stream = canvas.captureStream(24)
    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: 0.6 + Math.random() * 1.4,
      speed: 3 + Math.random() * 10,
      phase: Math.random() * Math.PI * 2,
    }))
    let frameId = 0

    video.srcObject = stream

    function drawFrame(time) {
      context.fillStyle = '#070916'
      context.fillRect(0, 0, canvas.width, canvas.height)

      context.globalCompositeOperation = 'screen'
      const nebulae = [
        {
          x: canvas.width * (0.32 + Math.sin(time / 6500) * 0.07),
          y: canvas.height * (0.43 + Math.cos(time / 7000) * 0.08),
          color: 'rgba(81, 69, 220, 0.6)',
        },
        {
          x: canvas.width * (0.72 + Math.cos(time / 8000) * 0.08),
          y: canvas.height * (0.58 + Math.sin(time / 6000) * 0.08),
          color: 'rgba(31, 135, 205, 0.46)',
        },
      ]

      nebulae.forEach(({ x, y, color }) => {
        const nebula = context.createRadialGradient(x, y, 0, x, y, canvas.height * 0.56)
        nebula.addColorStop(0, color)
        nebula.addColorStop(0.42, 'rgba(70, 79, 190, 0.2)')
        nebula.addColorStop(1, 'rgba(7, 9, 22, 0)')
        context.fillStyle = nebula
        context.fillRect(0, 0, canvas.width, canvas.height)
      })

      context.globalCompositeOperation = 'source-over'
      stars.forEach((star) => {
        star.y = (star.y + star.speed / 24) % canvas.height
        const opacity = 0.35 + (Math.sin(time / 900 + star.phase) + 1) * 0.28
        context.beginPath()
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(205, 222, 255, ${opacity})`
        context.fill()
      })

      frameId = window.requestAnimationFrame(drawFrame)
    }

    frameId = window.requestAnimationFrame(drawFrame)

    return () => {
      window.cancelAnimationFrame(frameId)
      stream.getTracks().forEach((track) => track.stop())
      video.srcObject = null
    }
  }, [])

  return (
    <video
      aria-hidden="true"
      autoPlay
      className={`portal-stars-video ${className}`}
      muted
      playsInline
      ref={videoRef}
      style={style}
    />
  )
}
