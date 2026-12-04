import { useEffect, useRef } from 'react'

export default function NewYearSnowVideo({ isDark, backgroundColor }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    const canvas = document.createElement('canvas')
    canvas.width = 1280
    canvas.height = 900

    const context = canvas.getContext('2d')
    if (!video || !context || typeof canvas.captureStream !== 'function') return undefined

    const stream = canvas.captureStream(24)
    const snowflakes = Array.from({ length: 130 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: 1 + Math.random() * 3,
      speed: 20 + Math.random() * 55,
      drift: (Math.random() - 0.5) * 24,
      phase: Math.random() * Math.PI * 2,
    }))
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    let frameId = 0

    function drawGift(x, y, width, height, color) {
      const depth = width * 0.18
      const frontWidth = width - depth
      const center = x + frontWidth / 2

      context.save()
      context.fillStyle = 'rgba(0, 0, 0, 0.2)'
      context.beginPath()
      context.ellipse(x + width / 2, y + height + depth + 5, width * 0.62, 12, 0, 0, Math.PI * 2)
      context.fill()
      context.restore()

      const front = context.createLinearGradient(x, y, x + frontWidth, y + height)
      front.addColorStop(0, color)
      front.addColorStop(1, '#332742')
      context.fillStyle = front
      context.fillRect(x, y, frontWidth, height)

      const side = context.createLinearGradient(x + frontWidth, y, x + width, y + height)
      side.addColorStop(0, color)
      side.addColorStop(1, '#262033')
      context.fillStyle = side
      context.beginPath()
      context.moveTo(x + frontWidth, y)
      context.lineTo(x + width, y + depth)
      context.lineTo(x + width, y + height + depth)
      context.lineTo(x + frontWidth, y + height)
      context.closePath()
      context.fill()

      const top = context.createLinearGradient(x, y - depth, x + width, y + depth)
      top.addColorStop(0, '#fff0bd')
      top.addColorStop(1, color)
      context.fillStyle = top
      context.beginPath()
      context.moveTo(x, y)
      context.lineTo(x + frontWidth, y)
      context.lineTo(x + width, y + depth)
      context.lineTo(x + depth, y + depth)
      context.closePath()
      context.fill()

      context.fillStyle = '#f6d46b'
      context.fillRect(center - width * 0.07, y, width * 0.14, height)
      context.fillRect(x + frontWidth - width * 0.07, y + depth, width * 0.14, height)
      context.fillRect(x, y + height * 0.25, frontWidth, height * 0.11)
      context.beginPath()
      context.ellipse(center - width * 0.08, y - 3, width * 0.12, height * 0.08, -0.5, 0, Math.PI * 2)
      context.ellipse(center + width * 0.08, y - 3, width * 0.12, height * 0.08, 0.5, 0, Math.PI * 2)
      context.fill()
      context.beginPath()
      context.arc(center, y, width * 0.055, 0, Math.PI * 2)
      context.fill()
    }

    function drawScene(time) {
      context.fillStyle = isDark ? '#05070e' : backgroundColor || '#ffffff'
      context.fillRect(0, 0, canvas.width, canvas.height)

      const atmosphere = context.createRadialGradient(
        canvas.width * 0.5,
        canvas.height * 0.47,
        0,
        canvas.width * 0.5,
        canvas.height * 0.47,
        canvas.width * 0.64,
      )
      atmosphere.addColorStop(0, isDark ? 'rgba(23, 54, 91, 0.34)' : 'rgba(220, 237, 255, 0.45)')
      atmosphere.addColorStop(1, 'rgba(0, 0, 0, 0)')
      context.fillStyle = atmosphere
      context.fillRect(0, 0, canvas.width, canvas.height)

      const centerX = canvas.width * 0.5
      const baseY = canvas.height * 0.82
      const treeGlow = context.createRadialGradient(centerX, baseY * 0.62, 0, centerX, baseY * 0.62, 310)
      treeGlow.addColorStop(0, isDark ? 'rgba(31, 120, 85, 0.24)' : 'rgba(51, 142, 92, 0.14)')
      treeGlow.addColorStop(1, 'rgba(0, 0, 0, 0)')
      context.fillStyle = treeGlow
      context.fillRect(0, 0, canvas.width, canvas.height)

      context.fillStyle = 'rgba(12, 24, 35, 0.18)'
      context.beginPath()
      context.ellipse(centerX, baseY + 4, 290, 24, 0, 0, Math.PI * 2)
      context.fill()

      context.save()
      context.globalAlpha = isDark ? 0.78 : 0.58
      const trunkFront = context.createLinearGradient(centerX - 30, 0, centerX + 30, 0)
      trunkFront.addColorStop(0, '#a76b3c')
      trunkFront.addColorStop(0.55, '#704629')
      trunkFront.addColorStop(1, '#3f2a22')
      context.fillStyle = trunkFront
      context.fillRect(centerX - 30, baseY - 112, 60, 115)

      const treeLevels = [
        { top: baseY - 570, bottom: baseY - 350, width: 285 },
        { top: baseY - 455, bottom: baseY - 220, width: 380 },
        { top: baseY - 330, bottom: baseY - 36, width: 490 },
      ]

      treeLevels.forEach(({ top, bottom, width }, index) => {
        const needles = context.createLinearGradient(centerX - width / 2, top, centerX + width / 2, bottom)
        needles.addColorStop(0, '#2da36a')
        needles.addColorStop(0.38, index % 2 ? '#197e52' : '#218858')
        needles.addColorStop(0.72, '#0f6845')
        needles.addColorStop(1, '#063a2b')
        context.beginPath()
        context.moveTo(centerX, top)
        context.lineTo(centerX - width / 2, bottom)
        context.lineTo(centerX + width / 2, bottom)
        context.closePath()
        context.fillStyle = needles
        context.fill()

        const litFacet = context.createLinearGradient(centerX - width / 2, top, centerX, bottom)
        litFacet.addColorStop(0, 'rgba(162, 255, 202, 0.4)')
        litFacet.addColorStop(1, 'rgba(61, 190, 119, 0.04)')
        context.beginPath()
        context.moveTo(centerX, top)
        context.lineTo(centerX - width / 2, bottom)
        context.lineTo(centerX, bottom - 16)
        context.closePath()
        context.fillStyle = litFacet
        context.fill()

        const shadedFacet = context.createLinearGradient(centerX, top, centerX + width / 2, bottom)
        shadedFacet.addColorStop(0, 'rgba(2, 43, 31, 0.05)')
        shadedFacet.addColorStop(1, 'rgba(0, 20, 19, 0.48)')
        context.beginPath()
        context.moveTo(centerX, top)
        context.lineTo(centerX + width / 2, bottom)
        context.lineTo(centerX, bottom - 16)
        context.closePath()
        context.fillStyle = shadedFacet
        context.fill()

        context.beginPath()
        context.moveTo(centerX - width * 0.42, bottom - 10)
        context.quadraticCurveTo(centerX, bottom + 22, centerX + width * 0.42, bottom - 10)
        context.strokeStyle = 'rgba(2, 50, 35, 0.58)'
        context.lineWidth = 9
        context.lineCap = 'round'
        context.stroke()
      })

      const treeBase = treeLevels[treeLevels.length - 1]
      context.save()
      context.beginPath()
      context.moveTo(centerX, treeLevels[0].top)
      context.lineTo(centerX - treeBase.width / 2, treeBase.bottom)
      context.lineTo(centerX + treeBase.width / 2, treeBase.bottom)
      context.closePath()
      context.clip()

      treeLevels.forEach(({ top, bottom, width }, tier) => {
        const rows = 9
        for (let row = 0; row < rows; row += 1) {
          const progress = 0.18 + (row / (rows - 1)) * 0.76
          const branchY = top + (bottom - top) * progress
          const spread = (width / 2) * progress

          for (const side of [-1, 1]) {
            const branchEndX = centerX + side * spread
            const branchEndY = branchY + 13
            const branchColor = side < 0 ? '#3d9b63' : '#06462f'
            context.beginPath()
            context.moveTo(centerX, branchY - 18)
            context.quadraticCurveTo(
              centerX + side * spread * 0.55,
              branchY + 5,
              branchEndX,
              branchEndY,
            )
            context.strokeStyle = branchColor
            context.lineWidth = Math.max(4, 12 - tier * 2 - row * 0.45)
            context.lineCap = 'round'
            context.stroke()

            for (let needle = 1; needle <= 6; needle += 1) {
              const along = needle / 7
              const needleX = centerX + side * spread * along
              const needleY = branchY - 18 + 34 * along
              const length = 8 + row * 0.45
              context.beginPath()
              context.moveTo(needleX, needleY)
              context.lineTo(needleX + side * length, needleY - length * 0.55)
              context.lineTo(needleX + side * length * 1.25, needleY + length * 0.18)
              context.strokeStyle = needle % 2 ? '#50a873' : '#0a5638'
              context.lineWidth = 2.4
              context.lineCap = 'round'
              context.stroke()
            }
          }
        }
      })
      context.restore()

      context.strokeStyle = '#f5d875'
      context.lineWidth = 5
      context.shadowColor = '#f5d875'
      context.shadowBlur = 12
      const garlandRows = [
        { y: baseY - 455, width: 215 },
        { y: baseY - 375, width: 285 },
        { y: baseY - 292, width: 350 },
        { y: baseY - 202, width: 410 },
        { y: baseY - 112, width: 455 },
      ]
      garlandRows.forEach(({ y, width }, index) => {
        context.beginPath()
        context.moveTo(centerX - width * 0.48, y)
        context.quadraticCurveTo(
          centerX,
          y + 42 + index * 4,
          centerX + width * 0.48,
          y + 12,
        )
        context.stroke()

        for (let light = 0; light < 11; light += 1) {
          const point = light / 10
          const x = centerX - width * 0.48 + width * 0.96 * point
          const yOffset = 42 + index * 4
          const bulbY = y + yOffset * 2 * point * (1 - point) + 12 * point
          context.beginPath()
          context.arc(x, bulbY, 4.5, 0, Math.PI * 2)
          context.fillStyle = ['#fff0a8', '#e84a4a', '#79d6ff'][light % 3]
          context.fill()
        }
      })
      context.shadowBlur = 0

      const ornaments = [
        [-38, baseY - 492, '#d6303e'],
        [48, baseY - 465, '#f5d875'],
        [-86, baseY - 425, '#f5d875'],
        [94, baseY - 405, '#d6303e'],
        [-26, baseY - 380, '#e9e9e9'],
        [-135, baseY - 345, '#d6303e'],
        [145, baseY - 328, '#f5d875'],
        [-72, baseY - 307, '#f5d875'],
        [45, baseY - 287, '#d6303e'],
        [-180, baseY - 267, '#e9e9e9'],
        [175, baseY - 246, '#d6303e'],
        [-115, baseY - 229, '#f5d875'],
        [12, baseY - 216, '#d6303e'],
        [121, baseY - 195, '#e9e9e9'],
        [-208, baseY - 174, '#f5d875'],
        [-34, baseY - 161, '#d6303e'],
        [204, baseY - 142, '#f5d875'],
        [-140, baseY - 126, '#d6303e'],
        [67, baseY - 108, '#e9e9e9'],
      ]

      ornaments.forEach(([offsetX, y, color], index) => {
        const radius = 10 + (index % 2) * 2
        const ornament = context.createRadialGradient(
          centerX + offsetX - radius * 0.35,
          y - radius * 0.4,
          1,
          centerX + offsetX,
          y,
          radius * 1.3,
        )
        ornament.addColorStop(0, '#ffffff')
        ornament.addColorStop(0.22, color)
        ornament.addColorStop(0.72, color)
        ornament.addColorStop(1, '#102522')
        context.beginPath()
        context.arc(centerX + offsetX, y, radius, 0, Math.PI * 2)
        context.fillStyle = ornament
        context.shadowColor = color
        context.shadowBlur = 10
        context.fill()
        context.shadowBlur = 0
      })

      const starGlow = context.createRadialGradient(centerX, baseY - 580, 2, centerX, baseY - 580, 48)
      starGlow.addColorStop(0, '#fffbe3')
      starGlow.addColorStop(0.35, '#f5d875')
      starGlow.addColorStop(1, 'rgba(245, 216, 117, 0)')
      context.fillStyle = starGlow
      context.beginPath()
      context.arc(centerX, baseY - 580, 48, 0, Math.PI * 2)
      context.fill()

      const starFace = context.createLinearGradient(centerX - 25, baseY - 610, centerX + 28, baseY - 550)
      starFace.addColorStop(0, '#fff8c4')
      starFace.addColorStop(0.55, '#f5d875')
      starFace.addColorStop(1, '#d78a34')
      context.fillStyle = starFace
      context.shadowColor = '#f5d875'
      context.shadowBlur = 18
      context.beginPath()
      for (let point = 0; point < 10; point += 1) {
        const radius = point % 2 === 0 ? 32 : 14
        const angle = -Math.PI / 2 + (point * Math.PI) / 5
        const x = centerX + Math.cos(angle) * radius
        const y = baseY - 580 + Math.sin(angle) * radius
        if (point === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      }
      context.closePath()
      context.fill()
      context.shadowBlur = 0

      context.globalAlpha = isDark ? 0.9 : 0.76
      drawGift(centerX - 302, baseY - 12, 104, 78, '#c72d36')
      drawGift(centerX - 205, baseY - 30, 115, 95, '#bd3f50')
      drawGift(centerX - 62, baseY - 50, 124, 115, '#315fa8')
      drawGift(centerX + 88, baseY - 24, 118, 89, '#d58c36')
      drawGift(centerX + 196, baseY - 10, 112, 78, '#c72d36')
      drawGift(centerX - 248, baseY - 94, 92, 68, '#d6a53c')
      drawGift(centerX + 212, baseY - 83, 96, 70, '#d6a53c')
      context.restore()

      snowflakes.forEach((flake) => {
        flake.y += flake.speed / 24
        flake.x += (flake.drift + Math.sin(time / 900 + flake.phase) * 8) / 24
        if (flake.y > canvas.height + 8) {
          flake.y = -8
          flake.x = Math.random() * canvas.width
        }
        if (flake.x < -8) flake.x = canvas.width + 8
        if (flake.x > canvas.width + 8) flake.x = -8

        context.beginPath()
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2)
        context.fillStyle = isDark ? 'rgba(241, 248, 255, 0.86)' : 'rgba(94, 129, 169, 0.52)'
        context.fill()
      })
    }

    function drawFrame(time) {
      drawScene(time)
      if (!prefersReducedMotion) frameId = window.requestAnimationFrame(drawFrame)
    }

    video.srcObject = stream
    frameId = window.requestAnimationFrame(drawFrame)

    return () => {
      window.cancelAnimationFrame(frameId)
      stream.getTracks().forEach((track) => track.stop())
      video.srcObject = null
    }
  }, [backgroundColor, isDark])

  return (
    <video
      aria-hidden="true"
      autoPlay
      className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      muted
      playsInline
      ref={videoRef}
    />
  )
}
