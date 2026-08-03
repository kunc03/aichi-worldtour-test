<template>
  <ClientOnly v-if="show && ['star', 'dust', 'stardust', 'winter_stardust', 'snow'].includes(type)">
    <!-- SVG Gradient Defs (always rendered, both positions need them) -->
    <svg style="width:0; height:0; position:absolute;" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="goldGradHistory" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFFFFF" />
          <stop offset="25%" :stop-color="activeColors.light" />
          <stop offset="70%" :stop-color="activeColors.primary" />
          <stop offset="100%" :stop-color="activeColors.secondary" />
        </radialGradient>
      </defs>
    </svg>

    <div
      v-for="star in filteredStars"
      :key="star.id"
      class="absolute pointer-events-none particle-container animate-star-entrance"
      :style="star.outerStyle"
    >
      <!-- Background Radial Glow with screen blend -->
      <div
        class="absolute inset-[-40%] rounded-full opacity-90 z-[-1]"
        :style="{
          background: `radial-gradient(circle, ${star.glow || activeColors.glow} 0%, rgba(0,0,0,0) 70%)`,
          mixBlendMode: 'screen',
        }"
      ></div>

      <div :style="star.innerStyle" :class="star.animationClass">
        <!-- Focus Star: Large Composite Shapes -->
        <template v-if="['star', 'dust'].includes(star.type)">
          <template v-if="star.group === 'large'">
            <template v-if="star.shapeIndex === 0">
              <div
                v-if="star.type === 'dust'"
                class="w-full h-full rounded-full opacity-80 glow-blur"
                :style="{ background: `radial-gradient(circle, rgba(255,255,255,1) 0%, ${star.glow || activeColors.glowHalf} 45%, rgba(0,0,0,0) 80%)` }"
              ></div>
              <svg
                v-else
                viewBox="0 0 100 100"
                class="w-full h-full gold-star-sparkle"
                style="mix-blend-mode: screen;"
              >
                <path d="M 50 0 C 50 30, 55 32, 68 32 C 55 32, 50 45, 100 50 C 50 55, 55 68, 68 68 C 55 68, 50 100, 50 100 C 50 70, 45 68, 32 68 C 45 68, 50 55, 0 50 C 50 45, 45 32, 32 32 C 45 32, 50 30, 50 0 Z" fill="url(#goldGradHistory)" />
                <circle cx="50" cy="50" r="6" fill="#FFFFFF" style="filter: blur(0.6px);" />
              </svg>
            </template>

            <template v-else-if="star.shapeIndex === 1">
              <div
                v-if="star.type === 'dust'"
                class="w-full h-full rounded-full opacity-80 glow-blur"
                :style="{ background: `radial-gradient(circle, rgba(255,255,255,1) 0%, ${activeColors.glowHalf} 45%, rgba(0,0,0,0) 80%)` }"
              ></div>
              <svg
                v-else
                viewBox="0 0 100 100"
                class="w-full h-full gold-star-sparkle"
                style="mix-blend-mode: screen;"
              >
                <path d="M50 0C50 48.2 48.2 49.2 0 50C48.2 50.8 50 51.8 50 100C50 51.8 51.8 50.8 100 50C51.8 49.2 50 48.2 50 0Z" fill="url(#goldGradHistory)" />
                <circle cx="50" cy="50" r="6" fill="#FFFFFF" style="filter: blur(0.6px);" />
              </svg>
            </template>

            <template v-else>
              <div
                v-if="star.type === 'dust'"
                class="w-full h-full rounded-full opacity-80 glow-blur"
                :style="{ background: `radial-gradient(circle, rgba(255,255,255,1) 0%, ${activeColors.glowHalf} 45%, rgba(0,0,0,0) 80%)` }"
              ></div>
              <svg
                v-else
                viewBox="0 0 100 100"
                class="w-full h-full gold-star-sparkle"
                style="mix-blend-mode: screen;"
              >
                <path d="M50 12C50 43.6 48.6 44.4 12 45C48.6 45.6 50 46.4 50 82C50 46.4 51.4 45.6 88 45C51.4 44.4 50 43.6 50 12Z" fill="url(#goldGradHistory)" />
                <circle cx="50" cy="45" r="5" fill="#FFFFFF" style="filter: blur(0.5px);" />
                <path d="M80 18C80 30 79.4 30.4 66 31C79.4 31.6 80 32 80 44C80 32 80.6 31.6 94 31C80.6 30.4 80 30 80 18Z" fill="url(#goldGradHistory)" opacity="0.8" />
                <circle cx="80" cy="31" r="2" fill="#FFFFFF" style="filter: blur(0.2px);" />
                <path d="M22 58C22 68 21.5 68.3 10 69C21.5 69.7 22 70 22 80C22 70 22.5 69.7 34 69C22.5 68.3 22 68 22 58Z" fill="url(#goldGradHistory)" opacity="0.8" />
                <circle cx="22" cy="69" r="1.5" fill="#FFFFFF" style="filter: blur(0.2px);" />
              </svg>
            </template>
          </template>

          <template v-else-if="star.group === 'medium'">
            <svg
              v-if="star.shapeIndex === 0"
              viewBox="0 0 100 100"
              class="w-full h-full gold-star-sparkle"
              style="filter: blur(0.8px); mix-blend-mode: screen;"
            >
              <path d="M50 0C50 46 46 49.2 0 50C46 50.8 50 54 50 100C50 54 54 50.8 100 50C54 49.2 50 46 50 0Z" fill="url(#goldGradHistory)" />
              <circle cx="50" cy="50" r="5" fill="#FFFFFF" style="filter: blur(0.5px);" />
            </svg>

            <div
              v-else-if="star.shapeIndex === 1"
              class="w-full h-full rounded-full opacity-75 glow-blur"
              :style="{ background: `radial-gradient(circle, rgba(255,255,255,0.95) 0%, ${activeColors.glowHalf} 40%, rgba(0,0,0,0) 80%)` }"
            ></div>

            <svg
              v-else
              viewBox="0 0 100 100"
              class="w-full h-full gold-star-sparkle"
              style="filter: blur(0.8px); mix-blend-mode: screen;"
            >
              <path d="M 50 0 C 50 30, 55 32, 68 32 C 55 32, 50 45, 100 50 C 50 55, 55 68, 68 68 C 55 68, 50 100, 50 100 C 50 70, 45 68, 32 68 C 45 68, 50 55, 0 50 C 50 45, 45 32, 32 32 C 45 32, 50 30, 50 0 Z" fill="url(#goldGradHistory)" />
              <circle cx="50" cy="50" r="5" fill="#FFFFFF" style="filter: blur(0.5px);" />
            </svg>
          </template>

          <template v-else>
            <svg
              v-if="star.shapeIndex === 0"
              viewBox="0 0 100 100"
              class="w-full h-full gold-star-sparkle"
              style="filter: blur(0.4px); mix-blend-mode: screen;"
            >
              <path d="M50 18C50 46.5 46.5 49.2 10 50C46.5 50.8 50 53.5 50 82C50 53.5 53.5 50.8 90 50C53.5 49.2 50 46.5 50 18Z" fill="url(#goldGradHistory)" />
              <circle cx="50" cy="50" r="4" fill="#FFFFFF" style="filter: blur(0.4px);" />
            </svg>

            <div
              v-else
              class="w-full h-full rounded-full opacity-65 glow-blur"
              :style="{ background: `radial-gradient(circle, rgba(255,255,255,0.95) 0%, ${activeColors.glowHalf} 45%, rgba(0,0,0,0) 80%)` }"
            ></div>
          </template>
        </template>

        <!-- Snow Particles -->
        <template v-if="star.type === 'snow'">
          <svg
            v-if="star.shapeIndex === 0"
            viewBox="0 0 24 24"
            class="w-full h-full pointer-events-none snow-crystal-sparkle"
            fill="none"
            stroke="#FFFFFF"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z" fill="rgba(255, 255, 255, 0.25)" />
            <path d="M 17,5 L 17.5,6.5 L 19,7 L 17.5,7.5 L 17,9 L 16.5,7.5 L 15,7 L 16.5,6.5 Z" class="crystal-glint" :style="{ animationDelay: `${(star.id * 0.43) % 2.0}s`, animationDuration: `${1.2 + ((star.id * 0.29) % 1.5)}s` }" fill="#FFFFFF" stroke="none" stroke-width="0" />
          </svg>

          <svg
            v-else-if="star.shapeIndex === 1"
            viewBox="0 0 24 24"
            class="w-full h-full pointer-events-none snow-crystal-sparkle"
            fill="none"
            stroke="#FFFFFF"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <line x1="12" y1="2" x2="12" y2="22"></line>
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
            <line x1="4.93" y1="19.07" x2="19.07" y2="4.93"></line>
            <polyline points="20 8 16 12 20 16"></polyline>
            <polyline points="4 16 8 12 4 8"></polyline>
            <polyline points="16 20 12 16 8 20"></polyline>
            <polyline points="8 4 12 8 16 4"></polyline>
            <path d="M 19,3 L 19.5,4.5 L 21,5 L 19.5,5.5 L 19,7 L 18.5,5.5 L 17,5 L 18.5,4.5 Z" class="crystal-glint" :style="{ animationDelay: `${(star.id * 0.43) % 2.0}s`, animationDuration: `${1.2 + ((star.id * 0.29) % 1.5)}s` }" fill="#FFFFFF" stroke="none" stroke-width="0" />
          </svg>

          <svg
            v-else-if="star.shapeIndex === 2"
            viewBox="0 0 24 24"
            class="w-full h-full pointer-events-none snow-crystal-sparkle"
            fill="none"
            stroke="#FFFFFF"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="12" y1="2" x2="12" y2="22"></line>
            <line x1="3.34" y1="7" x2="20.66" y2="17"></line>
            <line x1="3.34" y1="17" x2="20.66" y2="7"></line>
            <path d="M9 5l3-3 3 3" />
            <path d="M9 19l3 3 3-3" />
            <path d="M19 8.5l1.66 3.5-3.66.5" />
            <path d="M5 8.5L3.34 12l3.66.5" />
            <path d="M19 15.5l1.66-3.5-3.66-.5" />
            <path d="M5 15.5L3.34 12l3.66-.5" />
            <path d="M 20,4 L 20.5,5.5 L 22,6 L 20.5,6.5 L 20,8 L 19.5,6.5 L 18,6 L 19.5,5.5 Z" class="crystal-glint" :style="{ animationDelay: `${(star.id * 0.43) % 2.0}s`, animationDuration: `${1.2 + ((star.id * 0.29) % 1.5)}s` }" fill="#FFFFFF" stroke="none" stroke-width="0" />
          </svg>

          <svg
            v-else
            viewBox="0 0 24 24"
            class="w-full h-full pointer-events-none snow-crystal-sparkle"
            fill="none"
            stroke="#FFFFFF"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="3" />
            <line x1="12" y1="2" x2="9" y2="12" />
            <line x1="15" y1="12" x2="22" y2="12" />
            <path d="M10 6l2-2 2 2" />
            <path d="M10 18l2 2 2-2" />
            <path d="M6 10l-2 2 2 2" />
            <path d="M18 10l2 2-2 2" />
            <path d="M 18,6 L 18.5,7.5 L 20,8 L 18.5,8.5 L 18,10 L 17.5,8.5 L 16,8 L 17.5,7.5 Z" class="crystal-glint" :style="{ animationDelay: `${(star.id * 0.43) % 2.0}s`, animationDuration: `${1.2 + ((star.id * 0.29) % 1.5)}s` }" fill="#FFFFFF" stroke="none" stroke-width="0" />
          </svg>
        </template>
      </div>
    </div>
  </ClientOnly>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  show: {
    type: [Boolean, Number],
    required: true
  },
  type: {
    type: String,
    required: true
  },
  color: {
    type: String,
    required: true
  },
  position: {
    type: String,
    validator: (value) => ['inside', 'outside'].includes(value),
    required: true
  },
  stars: {
    type: Array,
    required: true
  },
  activeColors: {
    type: Object,
    required: true
  }
});

const filteredStars = computed(() => {
  if (props.position === 'outside') {
    return props.stars.filter(s => s.isOutside);
  } else {
    return props.stars.filter(s => !s.isOutside);
  }
});
</script>

<style scoped>
/* Initial hidden state — override inline entrance delay from outerStyle */
.particle-container {
  opacity: 0;
  transform: scale(0);
  will-change: transform, opacity;
}

@keyframes starEntrance {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  30% {
    transform: scale(1.12);
    opacity: 0.95;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
.animate-star-entrance {
  animation: starEntrance 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  animation-delay: var(--entrance-delay, 0s);
}

.gold-star-sparkle {
  filter: drop-shadow(0 0 3px #FFFFFF) drop-shadow(0 0 7px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 12px rgba(255, 255, 255, 0.6));
  overflow: visible !important;
}

.snow-crystal-sparkle {
  filter: drop-shadow(0 0 3px #FFFFFF) drop-shadow(0 0 7px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 12px rgba(255, 255, 255, 0.6));
  overflow: visible !important;
}

/* Glow layer screen blend */
.glow-blur {
  mix-blend-mode: screen;
  filter: blur(2px);
}

/* Foreground Sparkles: Twinkle + Fast drift */
@keyframes foreSparkle {
  0%, 100% {
    opacity: 0;
    transform: scale(0.6) translate(0, 0) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.15) translate(var(--drift-x, -4px), var(--drift-y, 4px)) rotate(var(--drift-rotate, 15deg));
  }
}
.animate-fore-sparkle {
  animation: foreSparkle 1.8s ease-in-out infinite;
}

/* Twinkle & Pulse (Scale + Opacity) */
@keyframes twinklePulse {
  0%, 100% {
    opacity: 0.1;
    transform: scale(0.5) translate(0, 0) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.2) translate(var(--drift-x, -3px), var(--drift-y, 3px)) rotate(var(--drift-rotate, 10deg));
  }
}
.animate-twinkle-pulse {
  animation: twinklePulse 2s ease-in-out infinite;
}

/* Fast Shimmer (Rapid blinking + subtle scale) */
@keyframes fastShimmer {
  0%, 100% {
    opacity: 0.2;
    transform: scale(0.8) translate(0, 0);
  }
  50% {
    opacity: 1;
    transform: scale(1.05) translate(var(--drift-x, 2px), var(--drift-y, -2px));
  }
}
.animate-fast-shimmer {
  animation: fastShimmer 1.1s ease-in-out infinite;
}

/* Slow Grow & Fade (Slow scale pulse + slow opacity) */
@keyframes slowGrowFade {
  0%, 100% {
    opacity: 0;
    transform: scale(0.4) translate(0, 0);
  }
  40%, 60% {
    opacity: 0.85;
  }
  50% {
    transform: scale(1.15) translate(var(--drift-x, -2px), var(--drift-y, 2px));
  }
}
.animate-slow-grow-fade {
  animation: slowGrowFade 3.2s ease-in-out infinite;
}

/* Back Sparkle */
@keyframes backSparkle {
  0%, 100% {
    opacity: 0.1;
    transform: scale(0.6) translate(0, 0);
  }
  50% {
    opacity: 0.6;
    transform: scale(1) translate(var(--drift-x, -2px), var(--drift-y, -2px));
  }
}
.animate-back-sparkle {
  animation: backSparkle 3.5s ease-in-out infinite;
}

/* Background Soft Bokeh / Dust: Slowly float upwards & fade with horizontal wander */
@keyframes bgDustFloat {
  0% {
    opacity: 0;
    transform: translateY(12px) translateX(0) scale(0.85);
  }
  20%, 75% {
    opacity: var(--base-opacity, 0.75);
  }
  50% {
    transform: translateY(-6px) translateX(var(--drift-x, 4px)) scale(1);
  }
  100% {
    opacity: 0;
    transform: translateY(-24px) translateX(calc(var(--drift-x, 4px) * -0.5)) scale(1.1);
  }
}
.animate-dust-float {
  animation: bgDustFloat 3.2s ease-out infinite;
}

/* Snow crystal: gentle pendulum sway instead of mechanical spin */
@keyframes crystalSway {
  0% {
    transform: rotate(-15deg) translateY(0);
    opacity: 0.5;
  }
  25% {
    transform: rotate(8deg) translateY(-3px);
    opacity: 0.9;
  }
  50% {
    transform: rotate(-5deg) translateY(4px);
    opacity: 0.7;
  }
  75% {
    transform: rotate(12deg) translateY(-2px);
    opacity: 0.95;
  }
  100% {
    transform: rotate(-15deg) translateY(0);
    opacity: 0.5;
  }
}
.animate-crystal-sway {
  animation: crystalSway ease-in-out infinite;
}

/* Twinkling/flashing glints on one side of snow crystals */
@keyframes crystalGlint {
  0%, 100% {
    opacity: 0.15;
    filter: drop-shadow(0 0 1px #FFFFFF);
  }
  50% {
    opacity: 1;
    filter: drop-shadow(0 0 3px #FFFFFF) drop-shadow(0 0 8px rgba(255, 255, 255, 1));
  }
}
.crystal-glint {
  animation: crystalGlint infinite ease-in-out;
}
</style>