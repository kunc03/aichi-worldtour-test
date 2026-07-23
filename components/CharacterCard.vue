<template>
  <div
    :class="[
      props.variant === 'without-background' ? 'bg-transparent' : '',
      'h-full flex justify-center items-center character-card-wrapper',
      roundedClass
    ]"
    :style="variantStyle"
  >
    <div class="relative w-full h-full">
      <img
        :src="image || notImage"
        alt="character"
        class="relative object-contain w-full h-full character-image-with-grain"
        preload
        @error="handleImageError"
        :class="isDisabled ? 'opacity-50' : ''"
      />
      
      <!-- Film Grain Overlay Layer 1 - Primary Noise -->
      <div class="film-grain-overlay grain-layer-1" :class="{ 'grain-disabled': isDisabled }"></div>
      
      <!-- Film Grain Overlay Layer 2 - Fine Texture -->
      <div class="film-grain-overlay grain-layer-2" :class="{ 'grain-disabled': isDisabled }"></div>
      
      <!-- Subtle Vignette Effect -->
      <div class="vignette-overlay"></div>
    </div>
    
    <!-- SVG Noise Filter Definition -->
    <svg class="noise-svg" aria-hidden="true">
      <defs>
        <filter id="film-grain-filter">
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency="0.85" 
            numOctaves="4" 
            seed="2"
            result="noise"
          />
          <feColorMatrix 
            in="noise" 
            type="saturate" 
            values="0"
            result="desaturatedNoise"
          />
          <feComponentTransfer in="desaturatedNoise" result="brightenedNoise">
            <feFuncA type="discrete" tableValues="0 0 0 0 1" />
          </feComponentTransfer>
          <feBlend 
            in="SourceGraphic" 
            in2="brightenedNoise" 
            mode="multiply"
          />
        </filter>
      </defs>
    </svg>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import notImage from '~/assets/images/notimage.png'

const props = defineProps({
  image: String,
  variant: {
    type: String,
    default: 'with-background',
    validator: (value) =>
      ['with-background', 'without-background'].includes(value),
  },
  bgColor: {
    type: String,
    default: '#FFF6E8',
  },
  hasRounded: {
    type: Boolean,
    default: false,
  },
  isDisabled: Boolean,
})

const variantStyle = computed(() => {
  return props.variant === 'with-background'
    ? { backgroundColor: props.bgColor }
    : {}
})

const handleImageError = (e) => {
  e.target.src = notImage
}

const roundedClass = computed(() => {
  return props.hasRounded ? 'rounded-xl' : 'rounded-none'
})
</script>

<style scoped>
.character-card-wrapper {
  position: relative;
  overflow: hidden;
}

/* SVG Filter - Hidden but available */
.noise-svg {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0;
  pointer-events: none;
}

/* Apply filter directly to image for more visible grain */
.character-image-with-grain {
  filter: contrast(1.05) brightness(0.98);
}

/* Film Grain Overlay Layer 1 - Primary coarse grain */
.grain-layer-1 {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background-image: 
    repeating-linear-gradient(
      0deg,
      transparent 0,
      rgba(0, 0, 0, 0.08) 1px,
      transparent 2px,
      rgba(255, 255, 255, 0.04) 3px,
      transparent 4px
    ),
    repeating-linear-gradient(
      90deg,
      transparent 0,
      rgba(0, 0, 0, 0.08) 1px,
      transparent 2px,
      rgba(255, 255, 255, 0.04) 3px,
      transparent 4px
    );
  background-size: 3px 3px;
  opacity: 0.65;
  mix-blend-mode: overlay;
  pointer-events: none;
  animation: grain-animation-1 6s steps(8) infinite;
  z-index: 2;
}

/* Film Grain Overlay Layer 2 - Fine texture details */
.grain-layer-2 {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background-image: 
    repeating-linear-gradient(
      45deg,
      transparent 0,
      rgba(0, 0, 0, 0.06) 1px,
      transparent 1.5px,
      transparent 3px
    ),
    repeating-linear-gradient(
      -45deg,
      transparent 0,
      rgba(255, 255, 255, 0.05) 1px,
      transparent 1.5px,
      transparent 3px
    );
  background-size: 2px 2px;
  opacity: 0.7;
  mix-blend-mode: soft-light;
  pointer-events: none;
  animation: grain-animation-2 10s steps(12) infinite reverse;
  z-index: 3;
}

.film-grain-overlay.grain-disabled {
  opacity: 0.25;
}

/* Vignette for Depth */
.vignette-overlay {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(
    ellipse at center,
    transparent 0%,
    transparent 50%,
    rgba(0, 0, 0, 0.08) 100%
  );
  pointer-events: none;
  z-index: 1;
  opacity: 0.6;
}

/* Grain Animation Layer 1 - Coarse movement */
@keyframes grain-animation-1 {
  0%, 100% { 
    background-position: 0% 0%, 0% 0%;
    opacity: 0.65;
  }
  12.5% { 
    background-position: -8% -6%, 6% 7%;
    opacity: 0.7;
  }
  25% { 
    background-position: -15% 8%, -7% 12%;
    opacity: 0.6;
  }
  37.5% { 
    background-position: 7% -12%, 13% -8%;
    opacity: 0.68;
  }
  50% { 
    background-position: -6% 6%, 8% -7%;
    opacity: 0.63;
  }
  62.5% { 
    background-position: 12% 14%, -13% -12%;
    opacity: 0.66;
  }
  75% { 
    background-position: 8% -7%, -9% 9%;
    opacity: 0.69;
  }
  87.5% { 
    background-position: -12% -14%, 14% 13%;
    opacity: 0.64;
  }
}

/* Grain Animation Layer 2 - Fine texture */
@keyframes grain-animation-2 {
  0%, 100% { 
    background-position: 0% 0%, 0% 0%;
    opacity: 0.7;
    transform: translate(0, 0);
  }
  16.66% { 
    background-position: -5% -4%, 4% 5%;
    opacity: 0.75;
    transform: translate(-1px, 1px);
  }
  33.33% { 
    background-position: -9% 5%, -4% 8%;
    opacity: 0.65;
    transform: translate(1px, -1px);
  }
  50% { 
    background-position: 4% -8%, 9% -5%;
    opacity: 0.72;
    transform: translate(-1px, -1px);
  }
  66.66% { 
    background-position: -4% 4%, 6% -5%;
    opacity: 0.68;
    transform: translate(1px, 1px);
  }
  83.33% { 
    background-position: 8% 9%, -9% -8%;
    opacity: 0.73;
    transform: translate(0, -1px);
  }
}

/* Slow Drift for Natural Movement */
@keyframes grain-drift {
  0% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(-2%, 2%) scale(1.01);
  }
  50% {
    transform: translate(-1%, -1%) scale(1);
  }
  75% {
    transform: translate(2%, -2%) scale(1.01);
  }
  100% {
    transform: translate(0, 0) scale(1);
  }
}

/* Additional SVG noise texture overlay for more realistic grain */
.grain-layer-1::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='5' seed='15' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
  opacity: 0.35;
  mix-blend-mode: overlay;
  animation: grain-shift 15s infinite alternate;
}

/* Second layer of SVG noise for depth */
.grain-layer-2::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter2'%3E%3CfeTurbulence type='turbulence' baseFrequency='2.5' numOctaves='3' seed='42' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter2)'/%3E%3C/svg%3E");
  opacity: 0.25;
  mix-blend-mode: soft-light;
  animation: grain-shift-fine 20s infinite alternate-reverse;
}

@keyframes grain-shift {
  0% {
    transform: translate(0, 0) rotate(0deg) scale(1);
    opacity: 0.35;
  }
  33% {
    transform: translate(2%, -1.5%) rotate(0.8deg) scale(1.02);
    opacity: 0.42;
  }
  66% {
    transform: translate(-1.5%, 2%) rotate(-0.6deg) scale(0.98);
    opacity: 0.38;
  }
  100% {
    transform: translate(-2%, -2%) rotate(0.4deg) scale(1.01);
    opacity: 0.35;
  }
}

@keyframes grain-shift-fine {
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 0.25;
  }
  25% {
    transform: translate(-1%, 1%) scale(1.03);
    opacity: 0.3;
  }
  50% {
    transform: translate(1%, -1%) scale(0.97);
    opacity: 0.28;
  }
  75% {
    transform: translate(1%, 1%) scale(1.02);
    opacity: 0.26;
  }
  100% {
    transform: translate(-1%, -1%) scale(0.98);
    opacity: 0.25;
  }
}
</style>
