<template>
  <div
    class="w-full max-w-[90vw] sm:max-w-[380px] mx-auto px-4 py-3 rounded-2xl bg-black/75 backdrop-blur-md border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.45)] text-white flex flex-col gap-2.5 transition-all duration-500 relative overflow-hidden"
  >
    <!-- Dynamic Ambient Background Glow -->
    <div
      class="absolute -top-10 -left-10 w-28 h-28 rounded-full blur-2xl pointer-events-none transition-colors duration-700"
      :class="currentTheme.glowLeft"
    />
    <div
      class="absolute -bottom-10 -right-10 w-28 h-28 rounded-full blur-2xl pointer-events-none transition-colors duration-700"
      :class="currentTheme.glowRight"
    />

    <!-- GUEST MODE VIEW (WHEN USER NOT LOGGED IN) -->
    <template v-if="!isLoggedIn">
      <div class="flex items-center justify-between z-10">
        <div class="flex items-center gap-1.5">
          <div class="px-2.5 py-0.5 rounded-full font-bold text-[11px] bg-slate-800 text-amber-300 border border-amber-400/30 flex items-center gap-1">
            <span>🔒</span>
            <span>{{ $t('guestMode') }}</span>
          </div>
          <span class="text-[11px] font-medium text-white/70">{{ $t('growthExp') }}</span>
        </div>

        <div
          v-if="gainedExp > 0 || animatedGainedExp > 0"
          class="flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[12px] font-extrabold shadow-lg animate-bounce-subtle bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 border-amber-300/40"
        >
          <span>✨</span>
          <span>+{{ gainedExp || 375 }} EXP</span>
        </div>
      </div>

      <!-- Guest Progress Bar Preview -->
      <div class="relative w-full z-10 flex flex-col gap-1">
        <div class="relative w-full h-3 rounded-full bg-slate-950/80 p-0.5 border border-white/10 overflow-hidden shadow-inner">
          <div class="h-full rounded-full bg-gradient-to-r from-amber-500/60 to-orange-500/60 w-1/2 relative overflow-hidden">
            <div class="absolute inset-0 animate-shimmer-fast bg-gradient-to-r from-transparent via-white/30 to-transparent" />
          </div>
        </div>
      </div>

      <!-- Guest Login Call-To-Action (CTA) -->
      <div
        class="flex items-center justify-between text-[11px] font-semibold text-amber-200 bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-lg border border-amber-400/30 cursor-pointer transition-all duration-300 z-10 active:scale-95"
        @click="$emit('clickLogin')"
      >
        <span class="flex items-center gap-1">
          <span>💡</span> {{ $t('loginToEarnExp') }}
        </span>
        <span class="text-amber-400 font-bold text-[13px]">{{ $t('login') }} &rarr;</span>
      </div>
    </template>

    <!-- LOGGED IN USER VIEW -->
    <template v-else>
      <!-- Header: Level Badge & +EXP Gained Pill -->
      <div class="flex items-center justify-between z-10">
        <div class="flex items-center gap-1.5">
          <div
            class="flex items-center justify-center px-2.5 py-0.5 rounded-full font-extrabold text-[12px] text-black shadow-[0_2px_8px_rgba(0,0,0,0.3)] tracking-wide bg-gradient-to-r transition-all duration-700"
            :class="currentTheme.levelBadge"
          >
            <span>Lv.{{ currentLevel !== null ? currentLevel : 1 }}</span>
          </div>
          <span class="text-[11px] font-medium text-white/80 tracking-wide uppercase">
            {{ $t('growthExp') }}
          </span>
        </div>

        <!-- +EXP Badge with Pulse & Count-Up Animation -->
        <div
          v-if="gainedExp > 0 || isAnimating"
          class="flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[12px] font-extrabold shadow-lg animate-bounce-subtle bg-gradient-to-r transition-all duration-700"
          :class="currentTheme.expBadge"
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
          <!-- Dynamic Animated Progress Fill -->
          <div
            class="h-full rounded-full bg-gradient-to-r shadow-md transition-all duration-1000 ease-out relative overflow-hidden"
            :class="currentTheme.progressGradient"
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
          <span class="font-bold" :class="currentTheme.totalLabelColor">{{ $t('totalExp') }}</span>
          <span class="text-white font-semibold">{{ animatedBalanceExp.toLocaleString() }} EXP</span>
        </div>
        <div v-if="remainingExp !== null" class="flex items-center gap-1">
          <span class="text-white/90 font-semibold">{{ $t('remainingExpToNextLevel', { exp: Number(remainingExp).toLocaleString() }) }}</span>
        </div>
        <div v-else class="text-white/50">
          {{ Math.round(displayPercent) }}% Progress
        </div>
      </div>
    </template>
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
  isLoggedIn: {
    type: Boolean,
    default: true,
  },
})

defineEmits(['clickLogin'])

const animatedGainedExp = ref(0)
const animatedBalanceExp = ref(0)
const displayPercent = ref(0)
const isAnimating = ref(false)

const currentTheme = computed(() => {
  const lvl = props.currentLevel || 1

  if (lvl >= 50) {
    // Cosmic Diamond Tier (Lv. 50+)
    return {
      levelBadge: 'from-indigo-400 via-purple-400 to-pink-400 text-slate-950 font-black',
      expBadge: 'from-cyan-500/90 to-indigo-600/90 border-cyan-300/40 text-cyan-100 shadow-cyan-500/30',
      glowLeft: 'bg-cyan-500/25',
      glowRight: 'bg-indigo-500/25',
      progressGradient: 'from-cyan-400 via-indigo-500 to-pink-500 shadow-indigo-500/50',
      totalLabelColor: 'text-cyan-400',
      sisaLabelColor: 'text-pink-300',
    }
  } else if (lvl >= 30) {
    // Royal Violet & Gold Tier (Lv. 30–49)
    return {
      levelBadge: 'from-amber-400 to-amber-500 text-slate-950 font-black',
      expBadge: 'from-purple-600/90 to-pink-600/90 border-pink-400/40 text-amber-200 shadow-pink-500/30',
      glowLeft: 'bg-amber-500/20',
      glowRight: 'bg-purple-500/20',
      progressGradient: 'from-amber-400 via-purple-500 to-pink-500 shadow-purple-500/50',
      totalLabelColor: 'text-amber-400',
      sisaLabelColor: 'text-pink-300',
    }
  } else if (lvl >= 15) {
    // Emerald & Cyan Tier (Lv. 15–29)
    return {
      levelBadge: 'from-emerald-400 to-teal-500 text-slate-950 font-black',
      expBadge: 'from-teal-600/90 to-cyan-600/90 border-cyan-400/40 text-emerald-100 shadow-cyan-500/30',
      glowLeft: 'bg-emerald-500/20',
      glowRight: 'bg-cyan-500/20',
      progressGradient: 'from-emerald-400 via-teal-400 to-cyan-400 shadow-teal-500/50',
      totalLabelColor: 'text-emerald-400',
      sisaLabelColor: 'text-cyan-300',
    }
  } else {
    // Novice Amber & Flame Tier (Lv. 1–14)
    return {
      levelBadge: 'from-amber-400 to-orange-500 text-slate-950 font-black',
      expBadge: 'from-orange-500/90 to-amber-600/90 border-amber-300/40 text-amber-100 shadow-orange-500/30',
      glowLeft: 'bg-amber-500/20',
      glowRight: 'bg-orange-500/20',
      progressGradient: 'from-amber-400 via-orange-500 to-amber-600 shadow-amber-500/50',
      totalLabelColor: 'text-amber-400',
      sisaLabelColor: 'text-orange-300',
    }
  }
})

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
