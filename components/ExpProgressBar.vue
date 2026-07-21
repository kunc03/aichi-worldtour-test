<template>
  <div
    class="w-full max-w-[90vw] sm:max-w-[380px] mx-auto px-4 py-3 rounded-2xl bg-black/65 backdrop-blur-md border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.37)] text-white flex flex-col gap-2.5 transition-all duration-500 hover:border-amber-400/40 relative overflow-hidden"
  >
    <!-- Background Ambient Glow -->
    <div
      class="absolute -top-10 -left-10 w-28 h-28 bg-amber-500/20 rounded-full blur-2xl pointer-events-none"
    />
    <div
      class="absolute -bottom-10 -right-10 w-28 h-28 bg-purple-500/20 rounded-full blur-2xl pointer-events-none"
    />

    <!-- Header: Level Badge & +EXP Gained Pill -->
    <div class="flex items-center justify-between z-10">
      <div class="flex items-center gap-1.5">
        <div
          class="flex items-center justify-center px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 font-extrabold text-[12px] text-black shadow-[0_2px_8px_rgba(245,158,11,0.4)] tracking-wide"
        >
          <span>Lv.{{ currentLevel !== null ? currentLevel : 1 }}</span>
        </div>
        <span class="text-[11px] font-medium text-white/80 tracking-wide uppercase">
          Growth EXP
        </span>
      </div>

      <!-- +EXP Badge with Pulse & Count-Up Animation -->
      <div
        v-if="gainedExp > 0 || isAnimating"
        class="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-600/90 to-pink-600/90 border border-pink-400/40 text-[12px] font-extrabold text-amber-200 shadow-[0_0_12px_rgba(236,72,153,0.5)] animate-bounce-subtle"
      >
        <span class="text-[10px]">✨</span>
        <span>+{{ animatedGainedExp }} EXP</span>
      </div>
    </div>

    <!-- Main Progress Bar -->
    <div class="relative w-full z-10 flex flex-col gap-1">
      <div
        class="relative w-full h-3.5 rounded-full bg-slate-950/80 p-0.5 border border-white/10 overflow-hidden shadow-inner"
      >
        <!-- Animated Progress Fill -->
        <div
          class="h-full rounded-full bg-gradient-to-r from-amber-500 via-purple-500 to-pink-500 shadow-[0_0_12px_rgba(245,158,11,0.6)] transition-all duration-1000 ease-out relative overflow-hidden"
          :style="{ width: `${displayPercent}%` }"
        >
          <!-- Shimmer Sweep Effect -->
          <div class="absolute inset-0 animate-shimmer-fast bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        </div>
      </div>
    </div>

    <!-- Footer Stats -->
    <div class="flex items-center justify-between text-[10.5px] font-medium text-white/70 z-10">
      <div class="flex items-center gap-1">
        <span class="text-amber-400 font-bold">Total:</span>
        <span class="text-white font-semibold">{{ animatedBalanceExp.toLocaleString() }} EXP</span>
      </div>
      <div v-if="remainingExp !== null" class="flex items-center gap-1">
        <span class="text-pink-300 font-bold">Sisa:</span>
        <span class="text-white/90 font-semibold">{{ Number(remainingExp).toLocaleString() }} EXP lagi</span>
      </div>
      <div v-else class="text-white/50">
        {{ Math.round(displayPercent) }}% Progress
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'

const props = defineProps({
  gainedExp: {
    type: Number,
    default: 0,
  },
  balanceExp: {
    type: Number,
    default: 0,
  },
  currentLevel: {
    type: Number,
    default: null,
  },
  remainingExp: {
    type: Number,
    default: null,
  },
})

const animatedGainedExp = ref(0)
const animatedBalanceExp = ref(0)
const displayPercent = ref(0)
const isAnimating = ref(false)

const calculatePercent = (expVal) => {
  const rem = props.remainingExp !== null && props.remainingExp >= 0 ? Number(props.remainingExp) : null
  const gained = props.gainedExp || 0

  if (rem !== null) {
    // Determine the level step capacity C
    // e.g. level step capacity is at least (rem + gained), or standard 500 / 1000 step
    const estimatedCapacity = Math.max(rem + gained, 500)
    const currentLevelEarned = Math.max(0, estimatedCapacity - rem)
    return Math.min(100, Math.max(8, (currentLevelEarned / estimatedCapacity) * 100))
  }

  // Fallback if remainingExp from dashboard API has not loaded yet
  const currentStep = expVal % 1000
  return Math.min(100, Math.max(8, (currentStep / 1000) * 100))
}

const triggerAnimations = () => {
  const startGained = 0
  const targetGained = props.gainedExp || 0

  const prevBalance = Math.max(0, (props.balanceExp || 0) - targetGained)
  const targetBalance = props.balanceExp || 0

  const startPercent = calculatePercent(prevBalance)
  const targetPercent = calculatePercent(targetBalance)

  displayPercent.value = startPercent
  animatedGainedExp.value = startGained
  animatedBalanceExp.value = prevBalance
  isAnimating.value = true

  const duration = 1200 // ms
  const steps = 30
  const stepTime = duration / steps

  let step = 0
  const interval = setInterval(() => {
    step++
    const progress = step / steps
    // Ease out quad formula
    const easeProgress = 1 - (1 - progress) * (1 - progress)

    animatedGainedExp.value = Math.round(startGained + (targetGained - startGained) * easeProgress)
    animatedBalanceExp.value = Math.round(prevBalance + (targetBalance - prevBalance) * easeProgress)
    displayPercent.value = startPercent + (targetPercent - startPercent) * easeProgress

    if (step >= steps) {
      clearInterval(interval)
      animatedGainedExp.value = targetGained
      animatedBalanceExp.value = targetBalance
      displayPercent.value = targetPercent
      isAnimating.value = false
    }
  }, stepTime)
}

onMounted(() => {
  triggerAnimations()
})

watch(
  () => [props.gainedExp, props.balanceExp, props.remainingExp, props.currentLevel],
  () => {
    triggerAnimations()
  }
)
</script>

<style scoped>
@keyframes shimmerSweep {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(200%);
  }
}

.animate-shimmer-fast {
  animation: shimmerSweep 1.8s infinite cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes bounceSubtle {
  0%, 100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-2px) scale(1.05);
  }
}

.animate-bounce-subtle {
  animation: bounceSubtle 1.5s infinite ease-in-out;
}
</style>
