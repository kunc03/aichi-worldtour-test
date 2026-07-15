import { distance } from '~/utils/colorEffects'

export const generateCardParticles = (effectType: string, activeColors: any): any[] => {
  const list: any[] = []
  let id = 0
  const maxAttempts = 120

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
          type = Math.random() < 0.33 ? 'snow' : Math.random() > 0.5 ? 'dust' : 'star'
        } else if (effectType === 'dust') {
          type = 'dust'
        } else if (effectType === 'star') {
          type = 'star'
        } else {
          type = Math.random() > 0.5 ? 'dust' : 'star'
        }
      }

      let { x, y, angle, isOutside } = getCoords()

      if (type === 'snow-fg') {
        x = Math.random() < 0.5 ? 22 + Math.random() * 16 : 62 + Math.random() * 16
        y = 15 + Math.random() * 70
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

      if (!collision) {
        let duration = 0.8 + Math.random() * 1.2
        const delay = Math.random() * 1.5
        const rotation = Math.random() * 360

        let animationClass = 'animate-dust-float'
        let zIndex = 7
        let driftX = (Math.random() - 0.5) * 20
        let driftY = -(30 + Math.random() * 20)
        let driftRotate = 0

        let shapeIndex = 0
        const starColor = null
        const starGlow = null

        if (type === 'snow') {
          animationClass = 'animate-crystal-spin'
          zIndex = 4
          driftX = 0
          driftY = 0
          driftRotate = 0
          duration = 8.0 + ((id * 0.73) % 7.0)
          shapeIndex = id % 4
        } else if (type === 'snow-fg') {
          animationClass = 'animate-crystal-spin'
          zIndex = 16
          driftX = 0
          driftY = 0
          driftRotate = 0
          duration = 7.0 + ((id * 0.59) % 5.0)
          shapeIndex = id % 4
        } else if (effectType === 'winter_stardust' && group !== 'tiny') {
          if (type === 'dust') {
            const animDustOpts = ['animate-fore-sparkle', 'animate-twinkle-pulse']
            animationClass = animDustOpts[Math.floor(Math.random() * animDustOpts.length)]
            zIndex = 10
            driftX = (Math.random() - 0.5) * 18
            driftY = (Math.random() - 0.5) * 18
            driftRotate = 0
            shapeIndex = 0
            duration = 2.5 + Math.random() * 2.5
          } else {
            const animStarOpts = ['animate-fore-sparkle', 'animate-twinkle-pulse', 'animate-fast-shimmer']
            animationClass = animStarOpts[Math.floor(Math.random() * animStarOpts.length)]
            zIndex = 12
            driftX = (Math.random() - 0.5) * 14
            driftY = (Math.random() - 0.5) * 14
            const rotateDir = Math.random() > 0.5 ? 1 : -1
            driftRotate = rotateDir * (10 + Math.random() * 20)
            shapeIndex = Math.floor(Math.random() * 2)
            duration = 1.8 + Math.random() * 2.2
          }
        } else if (group === 'large') {
          const animOptions = ['animate-fore-sparkle', 'animate-twinkle-pulse', 'animate-fast-shimmer']
          animationClass = animOptions[Math.floor(Math.random() * animOptions.length)]
          zIndex = 12
          driftX = (Math.random() - 0.5) * 12
          driftY = (Math.random() - 0.5) * 12
          const rotateDir = Math.random() > 0.5 ? 1 : -1
          driftRotate = rotateDir * (15 + Math.random() * 15)
          shapeIndex = Math.floor(Math.random() * 3)

          if (effectType === 'dust') {
            type = 'dust'
          } else if (effectType === 'star') {
            type = 'star'
          } else {
            type = Math.random() > 0.5 ? 'dust' : 'star'
          }
        } else if (group === 'medium') {
          const animOptions = ['animate-back-sparkle', 'animate-twinkle-pulse', 'animate-fast-shimmer', 'animate-slow-grow-fade']
          animationClass = animOptions[Math.floor(Math.random() * animOptions.length)]
          zIndex = 4
          driftX = (Math.random() - 0.5) * 6
          driftY = (Math.random() - 0.5) * 6

          if (effectType === 'star') {
            shapeIndex = Math.random() > 0.5 ? 0 : 2
            type = 'star'
          } else if (effectType === 'dust') {
            shapeIndex = 1
            type = 'dust'
          } else {
            type = Math.random() < 0.65 ? 'dust' : 'star'
            if (type === 'dust') {
              shapeIndex = 1
            } else {
              shapeIndex = Math.random() > 0.5 ? 0 : 2
            }
          }
        } else {
          animationClass = 'animate-dust-float'
          zIndex = 7
          driftX = (Math.random() - 0.5) * 8
          driftY = -(45 + Math.random() * 25)

          if (effectType === 'star') {
            shapeIndex = 0
            type = 'star'
          } else if (effectType === 'dust') {
            shapeIndex = 1
            type = 'dust'
          } else {
            type = Math.random() < 0.7 ? 'dust' : 'star'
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
        const outerStyle = {
          left: `${x}%`,
          top: `${y}%`,
          width: `${size * sizeMultiplier}px`,
          height: `${size * sizeMultiplier}px`,
          transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
          zIndex,
          '--dest-x': `${x - 50}%`,
          '--dest-y': `${y - 50}%`,
          '--entrance-delay': `${Math.random() * 0.45}s`,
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
          color: starColor,
          glow: starGlow,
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

  const getStratifiedSquareCoords = (
    index: number,
    count: number,
    halfWidth: number,
    maxInsideProb = 0.05
  ) => {
    let baseSide = 0
    let localOffsetRatio = 0
    const sideRatio = index / count

    if (['stardust', 'star', 'dust'].includes(effectType)) {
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
    const isOutside = Math.random() > maxInsideProb
    const offset = isOutside ? 2 + Math.random() * 26 : -Math.random() * 3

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

    const jitter = (Math.random() - 0.5) * 22
    if (baseSide === 0 || baseSide === 1) {
      x += jitter
    } else {
      y += jitter
    }

    const angle = (Math.atan2(y - 50, x - 50) * 180) / Math.PI
    return { x, y, angle, isOutside }
  }

  const isStardust = ['stardust', 'star', 'dust'].includes(effectType)

  const largeCount = isWinterStardust ? 12 : isSnow ? 30 : isStardust ? 24 : 10
  const largeDist = isWinterStardust ? 7.5 : isStardust ? 5.5 : 9.5
  for (let i = 0; i < largeCount; i++) {
    tryAddStar(
      'large',
      22 + Math.random() * 12,
      () => {
        if (isSnow) {
          return getStratifiedSquareCoords(i, largeCount, 33, 0.18)
        }
        return getStratifiedSquareCoords(i, largeCount, 31, 0.05)
      },
      largeDist
    )
  }

  const mediumCount = isWinterStardust ? 25 : isSnow ? 55 : isStardust ? 48 : 20
  const mediumDist = isWinterStardust ? 5.5 : isStardust ? 4.0 : 7
  for (let i = 0; i < mediumCount; i++) {
    tryAddStar(
      'medium',
      12 + Math.random() * 10,
      () => {
        if (isSnow) {
          return getStratifiedSquareCoords(i, mediumCount, 33, 0.18)
        }
        return getStratifiedSquareCoords(i, mediumCount, 32, 0.05)
      },
      mediumDist
    )
  }

  const tinyCount = isWinterStardust ? 45 : isSnow ? 75 : isStardust ? 65 : 35
  const tinyDist = isWinterStardust ? 3.5 : isStardust ? 2.2 : 4.5
  for (let i = 0; i < tinyCount; i++) {
    tryAddStar(
      'tiny',
      4 + Math.random() * 6,
      () => {
        if (isSnow) {
          return getStratifiedSquareCoords(i, tinyCount, 33, 0.18)
        }
        return getStratifiedSquareCoords(i, tinyCount, 33, 0.05)
      },
      tinyDist
    )
  }

  const sideCount = isSnow ? 0 : isStardust ? 14 : 8
  for (let i = 0; i < sideCount; i++) {
    tryAddStar(
      'medium',
      10 + Math.random() * 8,
      () => {
        const isLeft = Math.random() > 0.5
        const angle = isLeft ? 135 + Math.random() * 90 : -45 + Math.random() * 90

        const radius = 34 + Math.random() * 14
        const x = 50 + Math.cos((angle * Math.PI) / 180) * radius
        const y = 50 + Math.sin((angle * Math.PI) / 180) * radius
        const isOutside = true
        return { x, y, angle, isOutside }
      },
      isStardust ? 3.5 : 6.0
    )
  }

  if (isSnow || isWinterStardust) {
    const fgCount = isWinterStardust ? 2 : 5
    for (let i = 0; i < fgCount; i++) {
      tryAddStar(
        'large',
        20 + Math.random() * 10,
        () => ({ x: 50, y: 50, angle: 0, isOutside: false }),
        0,
        'snow-fg'
      )
    }
    for (let i = 0; i < fgCount; i++) {
      tryAddStar(
        'medium',
        10 + Math.random() * 8,
        () => ({ x: 50, y: 50, angle: 0, isOutside: false }),
        0,
        'snow-fg'
      )
    }
    for (let i = 0; i < fgCount; i++) {
      tryAddStar(
        'tiny',
        4 + Math.random() * 5,
        () => ({ x: 50, y: 50, angle: 0, isOutside: false }),
        0,
        'snow-fg'
      )
    }
  }

  return list
}
