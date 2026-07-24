import { distance } from '~/utils/colorEffects'

// Seeded LCG: full-period 0-1
let _seed = 1
function seededRand(id: number): number {
  _seed = (id * 9301 + 49297) % 233280
  return _seed / 233280
}

let responsiveScale = 1
function updateResponsiveScale() {
  if (typeof window !== 'undefined') {
    responsiveScale = Math.min(1, window.innerWidth / 430)
  }
}
updateResponsiveScale()
if (typeof window !== 'undefined') {
  window.addEventListener('resize', updateResponsiveScale)
}

export const generateCardParticles = (effectType: string, activeColors: any): any[] => {
  const list: any[] = []
  let id = 0
  const maxAttempts = 150 // more attempts for tighter distribution

  const tryAddStar = (
    group: string,
    size: number,
    getCoords: () => { x: number; y: number; angle: number; isOutside: boolean },
    minDist: number,
    forcedType: string | null = null
  ) => {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      let type = forcedType
      if (!type) {
        if (effectType === 'snow') {
          type = 'snow'
        } else if (effectType === 'winter_stardust') {
          type = seededRand(id * 3 + 1) < 0.33 ? 'snow' : seededRand(id * 7 + 1) > 0.5 ? 'dust' : 'star'
        } else if (effectType === 'dust') {
          type = 'dust'
        } else if (effectType === 'star') {
          type = 'star'
        } else {
          type = seededRand(id * 11 + 1) > 0.5 ? 'dust' : 'star'
        }
      }

      let { x, y, angle, isOutside } = getCoords()

      if (type === 'snow-fg') {
        x = seededRand(id * 13 + 1) < 0.5 ? 3 + seededRand(id * 17 + 1) * 8 : 89 + seededRand(id * 19 + 1) * 8
        y = 6 + seededRand(id * 23 + 1) * 88
        isOutside = false
      }

      let collision = false
      if (type !== 'snow' && type !== 'snow-fg') {
        for (const existing of list) {
          if (existing.type !== 'snow' && distance(x, y, existing.x, existing.y) < minDist) {
            collision = true
            break
          }
        }
      }

      // Avoid placing inside particles over the entire top, top-left, top-right and center character area
      // Keep x: 11%-89% clear for y: 0%-88%, allowing sparkles ONLY on the extreme left/right edges (x < 11% or x > 89%)
      if (!isOutside && x >= 11 && x <= 89 && y <= 88) {
        collision = true
      }

      if (!collision) {
        let duration = 0.8 + seededRand(id * 29 + 1) * 1.2
        const delay = seededRand(id * 31 + 1) * 1.5
        const rotation = seededRand(id * 37 + 1) * 360

        let animationClass = 'animate-dust-float'
        let zIndex = 7
        let driftX = (seededRand(id * 41 + 1) - 0.5) * 20
        let driftY = -(30 + seededRand(id * 43 + 1) * 20)
        let driftRotate = 0

        let shapeIndex = 0

        if (type === 'snow') {
          animationClass = 'animate-crystal-sway'
          zIndex = 4
          driftX = 0
          driftY = 0
          driftRotate = 0
          duration = 6.0 + ((id * 0.73) % 4.0)
          shapeIndex = id % 4
        } else if (type === 'snow-fg') {
          animationClass = 'animate-crystal-sway'
          zIndex = 16
          driftX = 0
          driftY = 0
          driftRotate = 0
          duration = 6.0 + ((id * 0.59) % 3.0)
          shapeIndex = id % 4
        } else if (effectType === 'winter_stardust' && group !== 'tiny') {
          if (type === 'dust') {
            const animOpts = ['animate-fore-sparkle', 'animate-twinkle-pulse']
            animationClass = animOpts[Math.floor(seededRand(id * 47 + 1) * animOpts.length)]
            zIndex = 10
            driftX = (seededRand(id * 53 + 1) - 0.5) * 16
            driftY = (seededRand(id * 59 + 1) - 0.5) * 16
            driftRotate = 0
            shapeIndex = 0
            duration = 2.5 + seededRand(id * 61 + 1) * 2.5
          } else {
            const animOpts = ['animate-fore-sparkle', 'animate-twinkle-pulse', 'animate-fast-shimmer']
            animationClass = animOpts[Math.floor(seededRand(id * 67 + 1) * animOpts.length)]
            zIndex = 12
            driftX = (seededRand(id * 71 + 1) - 0.5) * 12
            driftY = (seededRand(id * 73 + 1) - 0.5) * 12
            const rotateDir = seededRand(id * 79 + 1) > 0.5 ? 1 : -1
            driftRotate = rotateDir * (10 + seededRand(id * 83 + 1) * 20)
            shapeIndex = Math.floor(seededRand(id * 89 + 1) * 2)
            duration = 1.8 + seededRand(id * 97 + 1) * 2.2
          }
        } else if (group === 'large') {
          const animOptions = ['animate-fore-sparkle', 'animate-twinkle-pulse', 'animate-fast-shimmer']
          animationClass = animOptions[Math.floor(seededRand(id * 101 + 1) * animOptions.length)]
          zIndex = 12
          driftX = (seededRand(id * 103 + 1) - 0.5) * 10
          driftY = (seededRand(id * 107 + 1) - 0.5) * 10
          const rotateDir = seededRand(id * 109 + 1) > 0.5 ? 1 : -1
          driftRotate = rotateDir * (15 + seededRand(id * 113 + 1) * 15)
          shapeIndex = Math.floor(seededRand(id * 127 + 1) * 3)

          if (effectType === 'dust') {
            type = 'dust'
          } else if (effectType === 'star') {
            type = 'star'
          } else {
            type = seededRand(id * 131 + 1) > 0.5 ? 'dust' : 'star'
          }
        } else if (group === 'medium') {
          const animOptions = ['animate-back-sparkle', 'animate-twinkle-pulse', 'animate-fast-shimmer', 'animate-slow-grow-fade']
          animationClass = animOptions[Math.floor(seededRand(id * 137 + 1) * animOptions.length)]
          zIndex = 4
          driftX = (seededRand(id * 139 + 1) - 0.5) * 6
          driftY = (seededRand(id * 149 + 1) - 0.5) * 6

          if (effectType === 'star') {
            shapeIndex = seededRand(id * 151 + 1) > 0.5 ? 0 : 2
            type = 'star'
          } else if (effectType === 'dust') {
            shapeIndex = 1
            type = 'dust'
          } else {
            type = seededRand(id * 157 + 1) < 0.65 ? 'dust' : 'star'
            if (type === 'dust') {
              shapeIndex = 1
            } else {
              shapeIndex = seededRand(id * 163 + 1) > 0.5 ? 0 : 2
            }
          }
        } else {
          // tiny
          animationClass = 'animate-dust-float'
          zIndex = 7
          driftX = (seededRand(id * 167 + 1) - 0.5) * 8
          driftY = -(45 + seededRand(id * 173 + 1) * 25)

          if (effectType === 'star') {
            shapeIndex = 0
            type = 'star'
          } else if (effectType === 'dust') {
            shapeIndex = 1
            type = 'dust'
          } else {
            type = seededRand(id * 179 + 1) < 0.7 ? 'dust' : 'star'
            shapeIndex = type === 'dust' ? 1 : 0
          }
        }

        if (type !== 'snow' && type !== 'snow-fg' && isOutside === false) {
          zIndex = 16
        }

        if (['stardust', 'star', 'dust'].includes(effectType)) {
          const isMainDiagonal = (x <= 53 && y <= 53) || (x >= 47 && y >= 47)
          zIndex = isMainDiagonal ? 16 : 4
        }

        const isSnowFlake = effectType === 'snow'
        const sizeMultiplier = isSnowFlake ? 0.4 + ((id * 0.17) % 0.8) : 1
        // Scale by responsive factor
        const sizeScaled = size * sizeMultiplier * responsiveScale
        const outerStyle = {
          left: `${x}%`,
          top: `${y}%`,
          width: `${sizeScaled}px`,
          height: `${sizeScaled}px`,
          transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
          zIndex,
          '--dest-x': `${x - 50}%`,
          '--dest-y': `${y - 50}%`,
          '--entrance-delay': `${seededRand(id * 181 + 1) * 0.6}s`,
        }

        const innerStyle = {
          width: '100%',
          height: '100%',
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
          '--drift-x': `${driftX}px`,
          '--drift-y': `${driftY}px`,
          '--drift-rotate': `${driftRotate ? `${driftRotate}deg` : '0deg'}`,
          '--drift-sign': driftX > 0 ? 1 : -1,
        }

        list.push({
          id: id++,
          group,
          x,
          y,
          shapeIndex,
          type: type === 'snow-fg' ? 'snow' : type,
          animationClass,
          outerStyle,
          innerStyle,
          isOutside,
        })
        return true
      }
    }
    return false
  }

  const isWinterStardust = effectType === 'winter_stardust'
  const isSnow = effectType === 'snow'
  const isStardust = ['stardust', 'star', 'dust'].includes(effectType)

  // Responsive density
  const densityScale = responsiveScale

  // Helper: Poisson-disc-like stratified square coords with corner-weighted outside
  const getStratifiedSquareCoords = (
    index: number,
    count: number,
    halfWidth: number,
    maxInsideProb = 0.08
  ) => {
    let baseSide = 0
    let localOffsetRatio = 0
    const sideRatio = index / count

    if (isStardust) {
      if (sideRatio < 0.35) {
        if (sideRatio < 0.175) {
          baseSide = 2
          localOffsetRatio = (sideRatio / 0.175) * 0.5
        } else {
          baseSide = 0
          localOffsetRatio = ((sideRatio - 0.175) / 0.175) * 0.5
        }
      } else if (sideRatio < 0.7) {
        if (sideRatio < 0.525) {
          baseSide = 3
          localOffsetRatio = 0.5 + ((sideRatio - 0.35) / 0.175) * 0.5
        } else {
          baseSide = 1
          localOffsetRatio = 0.5 + ((sideRatio - 0.525) / 0.175) * 0.5
        }
      } else if (sideRatio < 0.85) {
        if (sideRatio < 0.775) {
          baseSide = 0
          localOffsetRatio = 0.5 + ((sideRatio - 0.7) / 0.075) * 0.5
        } else {
          baseSide = 3
          localOffsetRatio = ((sideRatio - 0.775) / 0.075) * 0.5
        }
      } else {
        if (sideRatio < 0.925) {
          baseSide = 1
          localOffsetRatio = ((sideRatio - 0.85) / 0.075) * 0.5
        } else {
          baseSide = 2
          localOffsetRatio = 0.5 + ((sideRatio - 0.925) / 0.075) * 0.5
        }
      }
    } else {
      baseSide = Math.floor(sideRatio * 4)
      localOffsetRatio = sideRatio * 4 - baseSide
    }

    const baseOffset = (localOffsetRatio - 0.5) * 2 * halfWidth
    const isOutside = seededRand(index * 191 + 1) > maxInsideProb
    const offset = isOutside ? 8 + seededRand(index * 193 + 1) * 22 : -seededRand(index * 197 + 1) * 5

    let x = 50
    let y = 50

    if (baseSide === 0) {
      x = 50 + baseOffset
      y = 50 - halfWidth - offset
    } else if (baseSide === 1) {
      x = 50 + baseOffset
      y = 50 + halfWidth + offset
    } else if (baseSide === 2) {
      x = 50 - halfWidth - offset
      y = 50 + baseOffset
    } else {
      x = 50 + halfWidth + offset
      y = 50 + baseOffset
    }

    const jitter = (seededRand(index * 199 + 1) - 0.5) * 20
    if (baseSide === 0 || baseSide === 1) {
      x += jitter
    } else {
      y += jitter
    }

    const angle = (Math.atan2(y - 50, x - 50) * 180) / Math.PI
    return { x, y, angle, isOutside }
  }

  // Large
  const largeCount = Math.round((isWinterStardust ? 12 : isSnow ? 24 : isStardust ? 20 : 10) * densityScale)
  const largeDist = isWinterStardust ? 9 : isStardust ? 7 : isSnow ? 11 : 11
  for (let i = 0; i < largeCount; i++) {
    tryAddStar(
      'large',
      22 + seededRand(i * 211 + 1) * 12,
      () => {
        if (isSnow) return getStratifiedSquareCoords(i, largeCount, 44, 0.05)
        return getStratifiedSquareCoords(i, largeCount, 44, 0.20)
      },
      largeDist
    )
  }

  // Medium
  const mediumCount = Math.round((isWinterStardust ? 22 : isSnow ? 45 : isStardust ? 40 : 18) * densityScale)
  const mediumDist = isWinterStardust ? 6.5 : isStardust ? 5 : isSnow ? 8 : 8
  for (let i = 0; i < mediumCount; i++) {
    tryAddStar(
      'medium',
      12 + seededRand(i * 223 + 1) * 10,
      () => {
        if (isSnow) return getStratifiedSquareCoords(i, mediumCount, 44, 0.05)
        return getStratifiedSquareCoords(i, mediumCount, 44, 0.25)
      },
      mediumDist
    )
  }

  // Tiny
  const tinyCount = Math.round((isWinterStardust ? 40 : isSnow ? 60 : isStardust ? 55 : 30) * densityScale)
  const tinyDist = isWinterStardust ? 4 : isStardust ? 3 : isSnow ? 5 : 5
  for (let i = 0; i < tinyCount; i++) {
    tryAddStar(
      'tiny',
      4 + seededRand(i * 227 + 1) * 6,
      () => {
        if (isSnow) return getStratifiedSquareCoords(i, tinyCount, 44, 0.05)
        return getStratifiedSquareCoords(i, tinyCount, 44, 0.25)
      },
      tinyDist
    )
  }

  // Dedicated inside side particles (left-middle, left-bottom, right-middle, right-bottom)
  const insideSideCount = Math.round(14 * densityScale)
  for (let i = 0; i < insideSideCount; i++) {
    const isLeft = seededRand(i * 307 + 1) < 0.5
    const isBottom = seededRand(i * 311 + 1) < 0.5
    const group = seededRand(i * 313 + 1) < 0.3 ? 'large' : seededRand(i * 317 + 1) < 0.7 ? 'medium' : 'tiny'
    const size = group === 'large' ? 16 + seededRand(i * 331 + 1) * 8 : group === 'medium' ? 10 + seededRand(i * 337 + 1) * 6 : 5 + seededRand(i * 347 + 1) * 4

    tryAddStar(
      group,
      size,
      () => {
        const x = isLeft
          ? 3 + seededRand(i * 353 + 1) * 7 // Extreme left edge: 3%-10%
          : 90 + seededRand(i * 359 + 1) * 7 // Extreme right edge: 90%-97%
        const y = isBottom
          ? 55 + seededRand(i * 367 + 1) * 33 // Bottom half: 55%-88%
          : 25 + seededRand(i * 373 + 1) * 30 // Middle section: 25%-55%
        const angle = seededRand(i * 383 + 1) * 360
        const isOutside = false
        return { x, y, angle, isOutside }
      },
      group === 'large' ? 6 : 4
    )
  }

  // Side/outside particles: corner-weighted for natural look
  const sideCount = Math.round((isSnow ? 0 : isStardust ? 16 : 10) * densityScale)
  for (let i = 0; i < sideCount; i++) {
    tryAddStar(
      'medium',
      10 + seededRand(i * 229 + 1) * 8,
      () => {
        const seed = seededRand(i * 233 + 1)
        // Weight towards corners: use squared distribution so more land near corners
        const t = seed * seed
        const angle = t * 360
        const radius = 54 + seededRand(i * 239 + 1) * 16
        const x = 50 + Math.cos((angle * Math.PI) / 180) * radius
        const y = 50 + Math.sin((angle * Math.PI) / 180) * radius
        const isOutside = true
        return { x, y, angle, isOutside }
      },
      isStardust ? 4 : 6.5
    )
  }

  // Snow/winter_stardust foreground particles (same snow type, no redundancy)
  if (isSnow || isWinterStardust) {
    const fgCountVal = isWinterStardust ? 2 : 4
    for (let i = 0; i < fgCountVal; i++) {
      tryAddStar(
        'large',
        20 + seededRand(i * 241 + 1) * 10,
        () => ({ x: 50 + (seededRand(i * 251 + 1) - 0.5) * 40, y: 50 + (seededRand(i * 257 + 1) - 0.5) * 40, angle: 0, isOutside: false }),
        0,
        'snow-fg'
      )
    }
    for (let i = 0; i < fgCountVal; i++) {
      tryAddStar(
        'medium',
        10 + seededRand(i * 263 + 1) * 8,
        () => ({ x: 50 + (seededRand(i * 269 + 1) - 0.5) * 40, y: 50 + (seededRand(i * 271 + 1) - 0.5) * 40, angle: 0, isOutside: false }),
        0,
        'snow-fg'
      )
    }
    for (let i = 0; i < fgCountVal; i++) {
      tryAddStar(
        'tiny',
        4 + seededRand(i * 277 + 1) * 5,
        () => ({ x: 50 + (seededRand(i * 281 + 1) - 0.5) * 40, y: 50 + (seededRand(i * 283 + 1) - 0.5) * 40, angle: 0, isOutside: false }),
        0,
        'snow-fg'
      )
    }
  }

  return list
}