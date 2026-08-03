<template>
  <Dialog
    :visible="visible"
    @update:visible="$emit('update:visible')"
    modal
    class="!w-11/12 !max-w-sm border border-exd-gray-44"
    :style="{
      background: settings?.global?.modal?.background_color,
    }"
  >
    <template v-if="afterGacha?.option == '2'" #container>
      <div>
        <img
          src="/images/close.svg"
          alt="close"
          width="30"
          height="30"
          class="absolute z-50 cursor-pointer right-1 top-1"
          @click="handleCloseDialog"
        />

        <div
          class="w-full flex flex-col justify-center items-center py-6 gap-4 !pb-8 relative"
        >
          <!-- Popup Image -->
          <div
            v-if="afterGacha?.data?.select_image !== 'none'"
            class="w-auto h-24"
          >
            <img
              :src="handleImageAfterGacha(afterGacha?.data)"
              class="object-contain w-full h-full"
            />
          </div>

          <!-- Modal Text -->
          <div
            :class="{
              'font-bold px-4 text-exd-1530 text-center text-exd-gray-scorpion': true,
              'py-10': afterGacha?.data?.button_and_social_media === 'button'
            }"
            style="text-shadow: 0 3px 3px rgba(0, 0, 0, 0.16)"
          >
            <p class="max-h-[200px] px-8 leading-normal whitespace-pre-line">
              {{ afterGacha?.data?.modal_text }}
            </p>
          </div>

          <!-- Social Media Icons -->
          <div
            v-if="afterGacha?.data?.button_and_social_media !== 'button'"
            class="inline-flex flex-wrap items-center justify-center w-full px-8 gap-x-3 gap-y-1"
          >
            <div class="speech-bubble text-[10pt]">
              {{ $t('share') }}
              <div class="triangle-border"></div>
              <div class="triangle-inner"></div>
            </div>
            <img
              :src="download"
              alt="download"
              class="cursor-pointer size-5"
              @click="share('image')"
              preload
            />
            <img
              :src="line"
              alt="line"
              class="cursor-pointer size-[22px]"
              @click="share('line')"
              preload
            />
            <img
              :src="x"
              alt="x"
              class="cursor-pointer size-[22px]"
              @click="share('x')"
              preload
            />
            <img
              :src="shareIcon"
              alt="share"
              width="18"
              height="18"
              class="cursor-pointer size-[18px]"
              @click="shareGeneral"
              preload
            />
          </div>

          <!-- Button -->
            <SolidButton
              v-if="afterGacha?.data?.button_and_social_media !== 'social_media'"
              :label="gachaSettings?.after_gacha_screen?.data?.button_text"
              :bgColor="
                gachaSettings?.after_gacha_screen?.data?.button_and_text_color
                  ?.background
              "
              :textColor="
                gachaSettings?.after_gacha_screen?.data?.button_and_text_color
                  ?.color
              "
              @click="handleToRedirect"
            />
        </div>
      </div>
    </template>

    <template v-else-if="afterGacha?.option == '1'" #container>
      <img
        src="/images/close.svg"
        alt="close"
        width="30"
        height="30"
        preload
        class="absolute z-50 cursor-pointer right-1 top-1"
        @click="handleCloseDialog"
      />
      <div
        class="w-full flex flex-col justify-center items-center gap-4 py-6 !pb-8 relative"
      >
        <div
          class="px-4 mt-8 mb-4 font-bold text-center text-exd-1624 text-exd-gray-scorpion"
        >
          <p
            style="text-shadow: 0 3px 3px rgba(0, 0, 0, 0.16)"
            class="whitespace-pre-line"
          >
            {{ gachaSettings?.after_gacha_screen?.data?.popup_title }}
          </p>
        </div>
        <SolidButton
          :label="gachaSettings?.after_gacha_screen?.data?.button_1_text"
          :bgColor="
            gachaSettings?.after_gacha_screen?.data?.button_1_text_color
              ?.background
          "
          :textColor="
            gachaSettings?.after_gacha_screen?.data?.button_1_text_color
              ?.color
          "
          :on-click="handleToRegister"
        />
        <SolidButton
          :label="gachaSettings?.after_gacha_screen?.data?.button_2_text"
          :bgColor="
            gachaSettings?.after_gacha_screen?.data?.button_2_text_color
              ?.background
          "
          :textColor="
            gachaSettings?.after_gacha_screen?.data?.button_2_text_color
              ?.color
          "
          :on-click="handleToLogin"
        />
      </div>
    </template>
  </Dialog>

  <ModalLogin v-model="modalLogin" />
</template>

<script setup>
import download from '~/assets/images/download.svg'
import line from '~/assets/images/line.svg'
import x from '~/assets/images/x.svg'
import shareIcon from '~/assets/images/share.svg'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  isRedirect: { type: Boolean, default: false },
  popupButton: { type: String, default: '' },
  popupLink: { type: String, default: '' },
  popupDescription: { type: String, default: '' },
  popupImage: { type: String, default: '' },
  pointCategoryIsFail: { type: Boolean, default: false },
})

const emit = defineEmits(['update:visible', 'closeModalLogin'])

const route = useRoute()
const modalLogin = ref(false)

const { decryptData } = useEncryption()
const { setSourceFrom } = useRegister()

const settings = useState('settings')
const gachaType = useState('GACHA_TYPE')
const gachaSettings = computed(() =>
  gachaType.value === 'external' || gachaType.value === 'external_prize'
    ? settings.value?.external_gacha
    : settings.value?.gacha
)
const afterGacha = computed(() => gachaSettings.value?.after_gacha_screen)

const socialMediaLinks = ref([])

const handleShowDialog = () => emit('update:visible', true)
const handleCloseDialog = () => emit('update:visible', false)

const handleToRedirectToDashboard = async () => {
  await navigateTo('/dashboard')
}

const detailCharacter = ref({ character_image: null, point_image: null })

const description = settings.value?.global?.ogp?.description
const requestURL = useRequestURL()
const url = requestURL.origin

function stripHtml(html) {
  if (import.meta.client) {
    const div = document.createElement('div')
    div.innerHTML = html
    return div.textContent || div.innerText || ''
  }
  return html
}

const cleanDescription = stripHtml(description)
const ogpTitle = settings.value?.global?.ogp?.title || ''
const fullQuoteText =
  ogpTitle && cleanDescription
    ? `${ogpTitle} - ${cleanDescription}`
    : ogpTitle || cleanDescription || ''

const quote = fullQuoteText ? `${fullQuoteText} ${url}` : url

const getSlugFromValidPassword = () => {
  const storedData = useCookie('VALID_PASSWORD')
  if (!storedData.value) return null

  try {
    const parsedData = decryptData(storedData.value)
    const slug = parsedData?.slug
    return typeof slug === 'string' && slug ? slug : null
  } catch (e) {
    return null
  }
}

const getSpinSlug = () => {
  const cookieSlug = getSlugFromValidPassword()
  if (cookieSlug) return cookieSlug

  let paramSlug = route.params?.randomCode || route.params?.slug
  if (Array.isArray(paramSlug)) paramSlug = paramSlug[0]
  return typeof paramSlug === 'string' && paramSlug ? paramSlug : null
}

const isExternalContext = computed(() => {
  return (
    gachaType.value === 'external' ||
    gachaType.value === 'external_prize' ||
    route.query?.gachaType === 'external' ||
    !!route.query?.prize_id
  )
})

const handleToRedirect = async () => {
  if (props.pointCategoryIsFail) {
    const slug = getSpinSlug()
    if (!slug) {
      await handleToRedirectToDashboard()
      return
    }

    await navigateTo({
      path: `/spin/${slug}`,
      query: isExternalContext.value
        ? { prize_id: route.query?.prize_id, gachaType: 'external' }
        : undefined,
    })
  } else {
    const url = gachaSettings.value?.after_gacha_screen?.data?.url_link

    if (url) {
      const normalizePath = (path) => {
        const raw = String(path || '')
        const withLeadingSlash = raw.startsWith('/') ? raw : `/${raw}`
        const normalized = withLeadingSlash.replace(/\/+$/, '')
        return normalized || '/'
      }

      let targetPath = ''
      let isSameOrigin = false
      try {
        const resolved = new URL(url, window.location.origin)
        targetPath = resolved.pathname
        isSameOrigin = resolved.origin === window.location.origin
      } catch (e) {
        targetPath = String(url).split('?')[0].split('#')[0]
        isSameOrigin = !/^https?:\/\//i.test(String(url))
      }

      const currentPath = route.path
      const normalizedCurrentPath = normalizePath(currentPath)
      const normalizedTargetPath = normalizePath(targetPath)
      const isPathIncluded =
        normalizedTargetPath === normalizedCurrentPath ||
        normalizedTargetPath.startsWith(`${normalizedCurrentPath}/`) ||
        normalizedCurrentPath.startsWith(`${normalizedTargetPath}/`)
      const target = isSameOrigin && isPathIncluded ? '_self' : '_blank'
      window.open(url, target)
    }
  }
}

const handleToRegister = async () => {
  setSourceFrom('spin')
  await navigateTo('/register')
}

const handleToLogin = () => {
  setSourceFrom('spin')
  handleCloseDialog()
  modalLogin.value = true
  emit('closeModalLogin')
}

const openLink = (url) => {
  window.open(url.value, '_blank')
}

const downloadImage = async () => {
  try {
    const imageUrl = handleImageAfterGacha(afterGacha.value?.data)
    if (!imageUrl) return
    const response = await fetch(imageUrl)
    const blob = await response.blob()
    const link = document.createElement('a')
    const fileName = (detailCharacter.value?.character_name || 'gacha_character') + '.png'
    link.href = URL.createObjectURL(blob)
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(link.href)
  } catch (error) {
    console.error('Error downloading the image:', error)
  }
}

const share = (type) => {
  let objectToShare = generateUrlToShare()
  const { url, quote } = objectToShare || {}
  const targetUrl = url || (typeof window !== 'undefined' ? window.location.href : '')
  const shareText = quote || ''

  switch (type) {
    case 'image':
      downloadImage()
      break
    case 'line': {
      const ua = typeof navigator !== 'undefined' ? navigator.userAgent : ''
      const isIOS = /iPhone|iPad|iPod/i.test(ua)
      const isAndroid = /Android/i.test(ua)

      if (isIOS) {
        const combinedText = shareText ? `${shareText}\n${targetUrl}` : targetUrl
        const lineUrl = `https://line.me/R/msg/text?${encodeURIComponent(combinedText)}`
        window.location.href = lineUrl
      } else if (isAndroid) {
        const textParam = shareText ? `&text=${encodeURIComponent(shareText)}` : ''
        const lineUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(targetUrl)}${textParam}`
        window.location.href = lineUrl
      } else {
        const textParam = shareText ? `&text=${encodeURIComponent(shareText)}` : ''
        const lineUrl = `https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(targetUrl)}${textParam}`
        window.open(lineUrl, '_blank', 'noopener,noreferrer')
      }
      break
    }
    case 'x': {
      const xUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(targetUrl)}`
      window.open(xUrl, '_blank', 'noopener,noreferrer')
      break
    }
    case 'facebook': {
      const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(targetUrl)}`
      window.open(fbUrl, '_blank', 'noopener,noreferrer')
      break
    }
    default:
      shareGeneral()
      break
  }
}

const generateUrlToShare = () => {
  const slug = getSpinSlug()
  
  let objectToShare = {
    url: url,
    quote: quote,
  }

  try {
    if (!slug) return objectToShare
    const sharePath = `/spin/${slug}`
    const shareQuery = isExternalContext.value
      ? `?prize_id=${encodeURIComponent(String(route.query?.prize_id || ''))}&gachaType=external`
      : ''
    objectToShare.url = url + sharePath + shareQuery
    objectToShare.quote = quote + sharePath + shareQuery
  } catch (error) {
    console.log(error)
  }

  return objectToShare
}

const fetchImageFile = async (imageUrl) => {
  if (!imageUrl) return null
  try {
    const response = await fetch(imageUrl)
    if (!response.ok) return null
    const blob = await response.blob()

    let fileName = imageUrl.split('/').pop()?.split('?')[0] || 'share_image'
    const mimeType = blob.type || 'image/jpeg'
    const ext = mimeType.split('/')[1] || 'jpg'

    if (!fileName.includes('.')) {
      fileName = `${fileName}.${ext}`
    }

    return new File([blob], fileName, { type: mimeType })
  } catch (err) {
    console.warn('[fetchImageFile] Failed to fetch image for share:', err)
    return null
  }
}

const shareGeneral = async () => {
  let objectToShare = generateUrlToShare()
  try {
    const { url, quote } = objectToShare || {}
    if (!url) return

    const shareTitle = fullQuoteText || 'Gacharary'

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: quote || '',
          url: url || (typeof window !== 'undefined' ? window.location.href : ''),
        })
        return
      } catch (shareErr) {
        if (shareErr.name === 'AbortError') return
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(url)
      return
    }

    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      url
    )}`
    window.open(shareUrl, '_blank', 'noopener,noreferrer')
  } catch (error) {
    console.log(error)
  }
}

const handleImageAfterGacha = (data) => {
  if (!data) return

  const type = data.select_image

  if (type === 'character') {
    return detailCharacter.value.character_image
  } else if (type === 'point') {
    return detailCharacter.value.point_image
  } else if (type === 'point_category') {
    return props.popupImage
  } else {
    return data?.without_registration_image
  }
}

const handleKeydown = (event) => {
  if (event.key === 'Enter') {
    if (props.visible && afterGacha.value?.option === '2') { 
      handleToRedirect()
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

onMounted(() => {
  const slug = getSpinSlug()
  if (!slug) {
    socialMediaLinks.value = []
    return
  }

  let slugData = null
  try {
    slugData =
      decryptData(localStorage.getItem(`${slug.toUpperCase()}_GACHA`)) || null
  } catch {
    slugData = null
  }
  const gachaSocialMedia = afterGacha.value?.data?.data_share_social_media

  detailCharacter.value = {
    character_image: null,
    point_image: null,
    ...(slugData && typeof slugData === 'object' ? slugData : {}),
  }

  if (!gachaSocialMedia) {
    socialMediaLinks.value = []
    return
  }

  socialMediaLinks.value = Object.entries(gachaSocialMedia)
    .filter(([_, value]) => value)
    .map(([key, value]) => ({
      key,
      value,
    }))
})
</script>

<style scooped>
.speech-bubble {
  position: relative;
  background-color: #ffffff;
  border: 1px solid #555555;
  border-radius: 6px;
  padding: 7px 12px;
  display: inline-block;
  color: #000;
  max-width: 300px;
}

.triangle-border {
  position: absolute;
  top: 50%;
  right: -9px;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 4px 0 4px 9px;
  border-color: transparent transparent transparent #606060;
  transform: translateY(-50%);
}

.triangle-inner {
  position: absolute;
  top: 50%;
  right: -8px;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 4px 0 4px 14px;
  border-color: transparent transparent transparent white;
  transform: translateY(-50%);
}
</style>
