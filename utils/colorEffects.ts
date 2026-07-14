export interface ColorPreset {
  primary: string
  secondary: string
  light: string
  glow: string
  glowHalf: string
}

export const colorPresets: Record<string, ColorPreset> = {
  gold: {
    primary: '#FFD700',
    secondary: '#B8860B',
    light: '#FFF9C4',
    glow: 'rgba(255, 215, 0, 0.85)',
    glowHalf: 'rgba(255, 215, 0, 0.65)'
  },
  silver: {
    primary: '#C0C0C0',
    secondary: '#708090',
    light: '#F8F8FF',
    glow: 'rgba(192, 192, 192, 0.85)',
    glowHalf: 'rgba(192, 192, 192, 0.65)'
  },
  red: {
    primary: '#FF4D4D',
    secondary: '#8B0000',
    light: '#FFCCCC',
    glow: 'rgba(255, 77, 77, 0.85)',
    glowHalf: 'rgba(255, 77, 77, 0.65)'
  },
  blue: {
    primary: '#3B82F6',
    secondary: '#1E3A8A',
    light: '#93C5FD',
    glow: 'rgba(59, 130, 246, 0.85)',
    glowHalf: 'rgba(59, 130, 246, 0.65)'
  },
  green: {
    primary: '#10B981',
    secondary: '#064E3B',
    light: '#A7F3D0',
    glow: 'rgba(16, 185, 129, 0.85)',
    glowHalf: 'rgba(16, 185, 129, 0.65)'
  },
  purple: {
    primary: '#A855F7',
    secondary: '#581C87',
    light: '#E9D5FF',
    glow: 'rgba(168, 85, 247, 0.85)',
    glowHalf: 'rgba(168, 85, 247, 0.65)'
  }
}

export const hexToRgb = (hex: string): { r: number; g: number; b: number } => {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i
  const fullHex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b)
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 255, g: 215, b: 0 }
}

export const darkenColor = (hex: string, percent: number): string => {
  const rgb = hexToRgb(hex)
  const r = Math.max(0, Math.floor(rgb.r * (1 - percent / 100)))
  const g = Math.max(0, Math.floor(rgb.g * (1 - percent / 100)))
  const b = Math.max(0, Math.floor(rgb.b * (1 - percent / 100)))
  return `rgb(${r}, ${g}, ${b})`
}

export const resolveColors = (color: string): ColorPreset => {
  const cleanColor = color.trim().toLowerCase()
  if (colorPresets[cleanColor]) {
    return colorPresets[cleanColor]
  }
  if (color.startsWith('#')) {
    const rgb = hexToRgb(color)
    return {
      primary: color,
      secondary: darkenColor(color, 40),
      light: '#FFFFFF',
      glow: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.85)`,
      glowHalf: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.65)`
    }
  }
  return colorPresets.gold
}

export const distance = (x1: number, y1: number, x2: number, y2: number): number => {
  return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2)
}
