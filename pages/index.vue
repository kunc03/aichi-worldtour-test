<template>
  <div
    ref="containerRef"
    class="relative flex flex-col overflow-y-auto overscroll-none cursor-pointer grow min-h-svh"
    :style="{
      background:
        tapSplashScreen?.bottom_background.type === 'image'
          ? 'transparent'
          : tapSplashScreen?.bottom_background.value
    }"
    @click="handleShowModal"
    @scroll="handleScroll"
  >
    <!-- container scrollable -->
    <div 
      v-if="tapSplashScreen && isBackgroundReady" 
      class="w-full flex-shrink-0 pb-[150px]"
      >
      <div class="flex justify-center items-center gap-2 py-1 bg-black">
        <img src="~/assets/images/icon-person.png" alt="icon-person" width="22" height="22" />
        <h1 class="text-md text-center py-1 text-white">
          {{ $t('myPage') }}
        </h1>
      </div>
      <img
        v-if="tapSplashScreen?.background.type === 'image'"
        :src="tapSplashScreen?.background.value"
        class="w-full h-auto block select-none pointer-events-none"
        alt="Background"
      />
      <div
        v-else
        class="w-full h-svh"
        :style="{
          backgroundColor: tapSplashScreen?.background.value
        }"
      ></div>
    </div>

    <!-- Tap screen -->
    <div
      v-if="tapSplashScreen && isBackgroundReady"
      class="fixed bottom-0 left-0 right-0 z-10 max-w-md mx-auto flex flex-col items-center justify-end flex-shrink-0"
    >
      <div
        class="w-full h-[150px] flex flex-col justify-center items-center pb-[5%] gap-3"
        :class="isBottom ? 'opacity-100' : 'opacity-85'"
        :style="{
          background:
            tapSplashScreen?.bottom_background.type === 'image'
              ? `url(${tapSplashScreen?.bottom_background.value})`
              : tapSplashScreen?.bottom_background.value
        }"
      >
        <div v-if="tapSplashScreen?.tap_screen?.show_tap_screen == 1" class="w-[243px] h-[60.2px]">
          <TapScreen :color="tapSplashScreen?.tap_screen?.tap_screen_color" />
        </div>
        <p
          v-if="tapSplashScreen?.call_to_action?.call_to_action_text || tapSplashScreen?.call_to_action?.show_call_to_action == 1"
          class="font-semibold text-center text-white sm:text-exd-1320 text-exd-1218"
        >
          {{ tapSplashScreen?.call_to_action?.call_to_action_text }}
        </p>
        <p
          v-if="tapSplashScreen?.url?.url_text || tapSplashScreen?.url?.add_url == 1"
          class="font-semibold text-center text-white underline cursor-pointer sm:text-exd-1320 text-exd-1218"
          @click.stop="openBookmarkLink"
        >
          {{ tapSplashScreen?.url?.url_text }}
        </p>
      </div>
    </div>
  </div>

  <ModalLogin v-model="hasModal" :email="emailVerified" />

  <WarningPopUp
    :is-open="isComplete"
    :on-close="handleClose"
    :has-button="true"
    :on-click-button="handleDialog"
    :label-button="settings?.register_login?.successful_member_registration_page?.button_text"
    :modal-title="settings?.register_login?.successful_member_registration_page?.pop_up_text"
    :bgColor="settings?.register_login?.successful_member_registration_page?.button_text_and_color?.background"
    :textColor="settings?.register_login?.successful_member_registration_page?.button_text_and_color?.color"
  />

  <WarningPopUp
    :is-open="isFailed"
    :on-close="handleClose"
    :has-button="true"
    :on-click-button="handleDialog"
    label-button="GO!"
    :modal-title="$t('verificationFailed')"
  />
</template>

<script setup>
import { nextTick } from 'vue'
import WarningPopUp from '~/components/WarningPopUp.vue'

const route = useRoute()
const router = useRouter()
const { setSourceFrom } = useRegister()
const hasModal = ref(false)
const isComplete = ref(false)
const isFailed = ref(false)
const emailVerified = ref('')

const TOKEN = useCookie('TOKEN')
const USER = useCookie('USER')
const VALID_PASSWORD = useCookie('VALID_PASSWORD')
const settings = useState('settings')

const tapSplashScreen = computed(() => settings?.value?.gacha?.user_tap_splash_screen)
const isBackgroundReady = ref(false);
const isBottom = ref(false) // Set default to false so it starts transparent
const containerRef = ref(null)

const handleScroll = (event) => {
  // Support reading from direct scroll event or manual trigger
  const target = event ? event.target : containerRef.value
  if (!target) return

  const scrollBottom = target.scrollHeight - target.scrollTop - target.clientHeight

  // If remaining scroll is less than or equal to 145px (reaching the bottom edge), make it solid
  if (scrollBottom <= 145) {
    isBottom.value = true
  } else {
    isBottom.value = false
  }
}

// Watch for background readiness to calculate the initial scroll layout precisely after image renders
watch(isBackgroundReady, async (ready) => {
  if (ready) {
    await nextTick()
    handleScroll()
  }
})

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  // Removed handleScroll from here to prevent premature calculation before image loads
})

// Helper function to preload image and detect when loaded
const preloadImage = (url) => {
  return new Promise((resolve) => {
    if (!url) {
      resolve(true);
      return;
    }

    if (process.client) {
      const img = new Image();
      
      // 1. Definisikan handler terlebih dahulu
      img.onload = () => resolve(true);
      img.onerror = () => resolve(true); // Still resolve on error to not block UI
      
      // 2. Set src DI BAWAH handler
      img.src = url;

      // 3. Antispasi jika gambar sudah ada di cache browser (sangat sering terjadi di local BE)
      if (img.complete) {
        resolve(true);
        return;
      }

      // Timeout fallback (3 seconds)
      setTimeout(() => resolve(true), 3000);
    } else {
      resolve(true); // Resolve immediately if not on client side
    }
  });
};

// Watch for background changes and detect when ready
watch(
  () => tapSplashScreen.value?.background,
  async (newBackground) => {
    // CRITICAL: Reset selalu ke false setiap ada perubahan asset/state background baru
    isBackgroundReady.value = false;

    if (!newBackground) {
      isBackgroundReady.value = true;
      return;
    }

    if (newBackground.type === 'color') {
      isBackgroundReady.value = true;
    } else if (newBackground.type === 'image') {
      await preloadImage(settings?.value?.gacha?.user_tap_splash_screen.background?.value);
      isBackgroundReady.value = true;
    }
  },
  { immediate: true, deep: true } // Tambahkan deep: true jika memantau nested object (.background)
);

const handleShowModal = () => {
  hasModal.value = true
  setSourceFrom('top')
}
const handleDialog = async () => {
  isComplete.value = false
  isFailed.value = false
  router.push('/')
  await nextTick()
  handleShowModal()
}

const handleClose = () => {
  isComplete.value = false
  isFailed.value = false
}

const form = ref({
  emailAddress: '',
  password: '',
})

const checkVerified = async (verified) => {
  try {
    const { status, data } = await useFetchApi(
      'GET',
      `/login/decrypt/${verified}`
    )
    if (status && data && data.email) {
      emailVerified.value = data.email
      handleShowModal()
    }
  } catch (error) {
    console.log(error)
  }
}

const openBookmarkLink = () => {
  window.open(settings.value?.gacha?.user_tap_splash_screen?.url?.url_link, '_blank')
}

const handleEmailVerify = async (token) => {
  await useFetchApi('POST', '/email/verify', { body: { token } })
  navigateTo('/#registration-complete')
}

const handleKeydown = (event) => {
  if (event.key === 'Enter') {
    if (isComplete.value || isFailed.value) {
      handleDialog()
    } else {
      if (!hasModal.value) {
        handleShowModal()
      }
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

onMounted(async () => {
  const { verified, token } = route.query
  const hash = window.location.hash

  const clearSession = () => {
    localStorage.clear()
    sessionStorage.clear()
    TOKEN.value = null
    USER.value = null
    VALID_PASSWORD.value = null
  }

  try {
    if (verified) {
      await checkVerified(verified)
      clearSession()
    } else if (hash === '#verification-failed') {
      isFailed.value = true
      clearSession()
    } else if (token) {
      await handleEmailVerify(token)
    } else if (TOKEN.value) {
      return navigateTo('/dashboard')
    }
  } catch (err) {
    console.error(err)
    navigateTo('/')
  }
})

watchEffect(() => {
  if (route.hash === '#registration-complete') {
    isComplete.value = true
  }
})

</script>

<style>
.no-scrollbar {
  overflow-x: hidden; /* Mencegah scroll horizontal */
  scrollbar-width: none; /* Sembunyikan scrollbar pada Firefox */
}

/* Sembunyikan scrollbar pada Chrome, Edge, dan Safari */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.background-gradient {
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0%,
    rgba(63, 11, 6, 0.8) 0%,
    rgba(63, 11, 6, 1) 50%
  );
  pointer-events: none;
}

.tap-screen {
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0%,
    rgba(63, 11, 6, 0.8) 00%,
    rgba(63, 11, 6, 1) 100%
  );
  pointer-events: none;
}
</style>
