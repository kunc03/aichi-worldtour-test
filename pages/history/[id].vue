<template>
  <div>
    <HeaderBar hasBack>
      <p
        style="text-shadow: 0 3px 3px rgba(0, 0, 0, 0.16)"
        class="text-exd-gray-scorpion font-bold text-exd-1824.52"
      >
        {{ historyData?.page_title }}
      </p>
    </HeaderBar>
    <div class="flex flex-col gap-3 px-8 pt-32 text-black">
    <div class="relative max-w-sm bg-white rounded-lg shadow">
      <div class="relative w-full">
        <!-- Outside Sparkles (rendered outside overflow-hidden, floats around card) -->
        <CardSparkles
          :show="showRewardAnimation"
          :type="effectType"
          :color="effectColor"
          position="outside"
          :stars="stars"
          :active-colors="activeColors"
        />

        <!-- Card Image Crop Container (overflow-hidden to clip inside sparkles) -->
        <div class="relative w-full overflow-hidden rounded-t-lg aspect-square">
          <Skeleton v-if="isFetching" class="!w-full !h-full !rounded-t-lg"></Skeleton>
          <template v-else>
            <div class="relative w-full h-full">
              <CharacterCard
                :image="
                  historyDetailData.character_image != null
                    ? historyDetailData.character_image
                    : duck
                "
                :bgColor="
                  settings?.character_collection?.step_2_image_background_color
                "
                class="relative z-[10]"
              />

              <!-- Inside Sparkles (overlays on character image, clips at card edges) -->
              <CardSparkles
                :show="showRewardAnimation"
                :type="effectType"
                :color="effectColor"
                position="inside"
                :stars="stars"
                :active-colors="activeColors"
              />
            </div>
          </template>
        </div>
      </div>
      <div class="relative z-[20] flex flex-col gap-2 p-5 bg-white rounded-b-lg">
        <div class="inline-flex items-center justify-between w-full gap-5 mb-2">
          <Skeleton
            v-if="isFetching"
            class="!h-3 !bg-exd-gray-scorpion !rounded-full"
            width="15rem"
          />
          <p
            v-else
            class="max-w-full font-bold text-exd-1424 line-clamp-2 text-exd-gray-scorpion"
            :class="{
              'max-w-[220px] line-clamp-3':
                !historyDetailData.show_character_rarity,
            }"
          >
            {{ historyDetailData.character_name }}
          </p>
          <Skeleton
            v-if="isFetching"
            class="!h-3 !bg-exd-gold !rounded-full"
            width="2rem "
          />

          <img
            v-if="
              !isFetching &&
              settings?.flow?.screens?.spin_gacha_2_screen
                ?.show_character_rarity
            "
            :src="rarityImg"
            alt="rarity icon"
            class="w-10"
          />
        </div>
        <div v-if="isFetching" class="flex items-center gap-5 text-exd-1218">
          <Skeleton
            class="border-[1px] border-exd-green text-exd-green rounded-[5px] px-2"
          />
          <Skeleton class="text-exd-gray-scorpion bg-exd-gray-scorpion" />
        </div>
        <div
          v-else-if="!isFetching && historyDetailData.character_category"
          class="flex items-center gap-5 text-exd-1218"
        >
          <p
            class="border-[1px] border-exd-green text-exd-green rounded-[5px] px-2"
          >
            {{ $t('category') }}
          </p>
          <p class="text-exd-gray-scorpion">
            {{ historyDetailData.character_category }}
          </p>
        </div>

        <Skeleton
          v-if="isFetching"
          class="!h-3 !bg-exd-gray-scorpion !rounded-full"
          width="5rem"
        />
        <p
          v-else
          class="font-medium text-exd-1218 text-exd-gray-scorpion text-word-wrap vhtml-desc"
          v-html="historyDetailData.character_description"
        />

        <div
          v-if="star1 || star2 || star3"
          class="flex flex-col gap-2 py-4 text-exd-gray-scorpion text-exd-1218"
        >
          <div class="w-full">
            <p v-if="star1" class="flex flex-row justify-between max-w-full">
              {{ star1Name }}<StarRating :value="star1" :show-value="false" />
            </p>
            <p v-if="star2" class="flex flex-row justify-between max-w-full">
              {{ star2Name }}<StarRating :value="star2" :show-value="false" />
            </p>
            <p v-if="star3" class="flex justify-between max-w-full">
              {{ star3Name }}
              <StarRating :value="star3" :show-value="false" />
            </p>
          </div>
        </div>

        <HeadingSection
          :is-fetching="isFetching"
          :title="historyDetailData?.store_name ?? ''"
          :body="historyDetailData?.store_description ?? ''"
        />

        <div
          v-if="socialMediaLinks.length"
          class="inline-flex md:gap-3 gap-[6px] w-full justify-center items-center mb-6 bg-exd-zinc-100 p-5 rounded-lg"
        >
          <img
            v-for="(link, index) in socialMediaLinks"
            :key="index"
            :src="link.src"
            :alt="link.alt"
            :aria-label="link.alt"
            class="cursor-pointer md:size-7 size-7"
            @click="openLink(link.url)"
            preload
          />
        </div>

        <div v-if="historyData?.show_redemption" class="w-full">
          <Skeleton v-if="isFetching" class="!w-full !h-72" />
          <div
            class="relative"
            v-show="!isFetching"
            id="parentMap"
            style="width: 100%; height: 300px"
          >
            <div id="map" tabindex="-1" style="width: 100%; height: 100%" />
            <div class="absolute inset-0 z-10"></div>
            <div
              class="absolute inset-x-0 bottom-0 z-20 flex items-center h-8 bg-white"
            >
              <span
                class="flex items-center text-sm border-b cursor-pointer text-exd-green border-b-exd-green"
                @click="openGoogleMaps"
                >{{ $t('openGoogleMaps') }}
                <img
                  src="~/assets/images/export-green.svg"
                  alt="export"
                  width="15"
                  height="15"
                  class="inline ml-1"
                />
              </span>
            </div>
          </div>
        </div>

        <div
          v-if="displayBanners.length > 0"
          class="relative inline-flex flex-col w-full mx-auto mt-5"
        >
          <Swiper
            :key="displayBanners.length"
            :loop="displayBanners.length > 1"
            :speed="800"
            :spaceBetween="30"
            :centeredSlides="true"
            :autoplay="{
              delay: 5000,
              disableOnInteraction: false,
            }"
            :navigation="false"
            :modules="[Autoplay, Navigation]"
            @swiper="onSwiper"
            @slideChange="onSlideChange"
            class=""
          >
            <SwiperSlide
              v-for="(item, index) in displayBanners"
              :key="index"
              class="!items-start"
            >
              <a :href="item.banner_url" target="_blank" class="w-full">
                <img :src="item.banner_image" />
              </a>
            </SwiperSlide>
          </Swiper>

          <!-- Custom Pagination below Swiper for better contrast and layout -->
          <div
            v-if="bannerList && bannerList.length > 1"
            class="flex justify-center gap-1.5 mt-2.5"
          >
            <span
              v-for="(item, index) in bannerList"
              :key="index"
              @click="goToSlide(index)"
              class="inline-block w-[6px] h-[6px] rounded-full cursor-pointer transition-all duration-300"
              :class="activeIndex === index ? 'bg-exd-gray-scorpion scale-110' : 'bg-gray-300'"
            />
          </div>
        </div>
      </div>

      <div class="inline-flex items-center justify-center w-full gap-3 mb-6">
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
    </div>
    </div>

    <transition name="slide-right">
      <div
        v-if="showSuccessPopup"
        class="flex items-center gap-2 popup-success bg-exd-dark-grey"
      >
        <div
          class="flex items-center justify-center rounded-full w-7 h-7 bg-exd-green text-exd-1320"
        >
          <img :src="check" alt="success" class="w-6 h-6" />
        </div>
        {{ $t('downloadImage') }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { resolveColors, hexToRgb, distance } from '~/utils/colorEffects'
import { generateCardParticles } from '~/utils/particleGenerator'
import duck from '~/assets/images/duck.svg'
import download from '~/assets/images/download.svg'
import facebook from '~/assets/images/facebook.svg'
import line from '~/assets/images/line.svg'
import x from '~/assets/images/x.svg'
import shareIcon from '~/assets/images/share.svg'
import check from '~/assets/images/check.svg'
import instagram from '~/assets/images/instagram.png'
import tiktok from '~/assets/images/tiktok.png'
import { useRoute } from 'nuxt/app'
import web1 from '~/assets/icons/web1.png'
import web2 from '~/assets/icons/web2.png'
import web3 from '~/assets/icons/web3.png'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import bannerImg from '~/assets/images/banner.png'
import bannerImg1 from '~/assets/images/banner1.png'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

definePageMeta({
  layout: 'with-bottom-bar',
  middleware: 'auth',
})

const route = useRoute()
const config = useRuntimeConfig()
const id = route.params.id
const requestURL = useRequestURL()
const url = requestURL.origin
const quote = computed(() => settings.value?.global?.ogp?.sns)
const historyDetailData = ref({})
const props = defineProps(['id'])
const isFetching = ref(true)
const LOCALE = useCookie('LOCALE')

const showSuccessPopup = ref(false)
const star1Name = ref('')
const star2Name = ref('')
const star3Name = ref('')
const star1 = ref(0)
const star2 = ref(0)
const star3 = ref(0)
const colorBg = ref('')
const rarityImg = ref('')

const showRewardAnimation = ref(0)
const effectType = ref('')
const effectColor = ref('gold')
const stars = ref([])

const activeColors = computed(() => resolveColors(effectColor.value))


watch(effectType, () => {
  stars.value = generateCardParticles(effectType.value, activeColors.value)
})

watch(effectColor, () => {
  stars.value = generateCardParticles(effectType.value, activeColors.value)
})

const settings = useState('settings')

const bannerList = ref([])

const displayBanners = computed(() => {
  const list = bannerList.value || []
  if (list.length === 2) {
    return [...list, ...list]
  }
  return list
})

const activeIndex = ref(0)
const swiperInstance = ref(null)

const onSwiper = (swiper) => {
  swiperInstance.value = swiper
}

const onSlideChange = (swiper) => {
  if (bannerList.value && bannerList.value.length > 0) {
    activeIndex.value = swiper.realIndex % bannerList.value.length
  }
}

const goToSlide = (index) => {
  if (swiperInstance.value) {
    swiperInstance.value.slideToLoop(index)
  }
}

const historyData = settings.value?.character_collection || {}

const socialMediaLinks = ref([])

const openLink = (url) => {
  if (!url) return
  const targetUrl = /^https?:\/\//i.test(url) ? url : `https://${url}`
  window.open(targetUrl, '_blank')
}

const loadGoogleMaps = () => {
  return new Promise((resolve, reject) => {
    if (window.google) {
      resolve()
      return
    }

    const existingScript = document.getElementById('google-maps')
    if (existingScript) {
      existingScript.remove()
    }

    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${config.public.GOOGLE_API}&libraries=places&language=${LOCALE.value}&region=ja`
    script.async = true
    script.id = 'google-maps'
    script.onload = resolve
    script.onerror = reject
    document.head.appendChild(script)
  })
}

const calculateStar = (characterStar) => {
  const starMapping = {
    1: 0,
    2: 0.5,
    3: 1,
    4: 1.5,
    5: 2,
    6: 2.5,
    7: 3,
    8: 3.5,
    9: 4,
    10: 4.5,
    11: 5,
  }

  return starMapping[characterStar] ?? 0
}

const fetchingHistoryData = async () => {
  try {
    isFetching.value = true
    const { data } = await useFetchApi('GET', 'history/' + id)
    historyDetailData.value = data

    // Set sparkling effect details
    showRewardAnimation.value = data.show_reward_animation ?? data.share?.show_reward_animation ?? 0
    let typeVal = data.effect_type || ''
    if (typeVal === 'fireworks') {
      typeVal = 'winter_stardust'
    } else if (typeVal === 'sparks') {
      typeVal = 'snow'
    }
    effectType.value = typeVal
    effectColor.value = data.effect_color || 'gold'
    stars.value = generateCardParticles(effectType.value, activeColors.value)

    star1.value = calculateStar(data.character_star1)
    star2.value = calculateStar(data.character_star2)
    star3.value = calculateStar(data.character_star3)

    star1Name.value = data.character_star_name1
    star2Name.value = data.character_star_name2
    star3Name.value = data.character_star_name3

    socialMediaLinks.value = [
      { url: data.character_web1_url, src: web1, alt: 'Web 1' },
      { url: data.character_web2_url, src: web2, alt: 'Web 2' },
      { url: data.character_web3_url, src: web3, alt: 'Web 3' },
      { url: data.character_line_url, src: line, alt: 'Line' },
      { url: data.character_x_url, src: x, alt: 'X (Twitter)' },
      { url: data.character_fb_url, src: facebook, alt: 'Facebook' },
      { url: data.character_ig_url, src: instagram, alt: 'Instagram' },
      { url: data.character_tt_url, src: tiktok, alt: 'TikTok' },
    ].filter((link) => link.url)

    bannerList.value = data.character_banners || []

    // Memuat peta jika ada koordinat
    if (data.lat && data.long) {
      initializeMap(data.lat, data.long)
    }

    handleRarity(data.character_rarity_image_in_gacha_history)
  } catch (error) {
    console.log(error)
  } finally {
    isFetching.value = false
  }
}

const initializeMap = async (lat, long) => {
  const mapOptions = {
    center: { lat: lat, lng: long },
    zoom: 17,
    disableDefaultUI: true, // Disables all default controls like zoom and map type
    draggable: false, // Disables dragging of the map
    scrollwheel: false, // Disables zooming with the mouse scroll
    disableDoubleClickZoom: true, // Disables zooming by double-clicking
    zoomControl: false, // Disables zoom control buttons
    mapTypeControl: false, // Disables map type control (e.g., satellite vs. roadmap)
    streetViewControl: false, // Disables street view control
    fullscreenControl: false, // Disables fullscreen control,
  }

  const mapElement = document.getElementById('map')
  const map = new google.maps.Map(mapElement, mapOptions)

  new google.maps.Marker({
    position: { lat: lat, lng: long },
    map: map,
  })
}

function stripHtml(html = '') {
  return html?.replace(/<\/?[^>]+(>|$)/g, '').trim()
}

const updateMetaHead = () => {
  const rawTitle =
    historyDetailData.value?.character_name ||
    settings.value?.global?.ogp?.title ||
    process.env.META_TITLE
  const rawDescription =
    stripHtml(historyDetailData.value?.character_description) ||
    stripHtml(settings.value?.global?.ogp?.description) ||
    process.env.META_DESCRIPTION

  const fullTitle =
    rawTitle && rawDescription
      ? `${rawTitle} - ${rawDescription}`
      : rawTitle || rawDescription || ''

  useSeoMeta({
    title: fullTitle,
    description: rawDescription,
    ogTitle: fullTitle,
    ogDescription: rawDescription,
    ogImage: settings.value?.global?.ogp?.image || process.env.META_IMAGE,
    ogUrl: url || process.env.META_URL,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: fullTitle,
    twitterDescription: rawDescription,
    twitterImage: settings.value?.global?.ogp?.image || process.env.META_IMAGE,
  })
}

const share = (type) => {
  const { url, quote } = generateUrlToShare()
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
    case 'general':
    default:
      shareGeneral()
      break
  }
}

const generateUrlToShare = () => {
  const formatQuote = stripHtml(
    quote.value || historyDetailData.value?.character_description || ''
  )

  try {
    const characterId =
      historyDetailData.value?.character_id ??
      historyDetailData.value?.id ??
      'unknown'
    const locationId =
      historyDetailData.value?.location_id ??
      historyDetailData.value?.spot_id ??
      historyDetailData.value?.store_id ??
      'unknown'

    let domain = typeof window !== 'undefined' ? window.location.origin : (url || '')
    domain = domain.replace(/\/+$/, '')

    const shareUrl = `${domain}/share/${characterId}/${locationId}`

    return {
      url: shareUrl,
      quote: formatQuote,
    }
  } catch (error) {
    console.error('[generateUrlToShare] Failed:', error)
    return {
      url: '',
      quote: formatQuote,
    }
  }
}

const shareGeneral = async () => {
  try {
    if (isFetching.value || !historyDetailData.value) {
      console.warn('[General Share] Data detail history masih dimuat')
      return
    }

    const { url, quote } = generateUrlToShare()

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Gacharary',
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

    if (!url) return console.warn('[General Share] No URL to share')

    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      url
    )}`

    window.open(shareUrl, '_blank', 'noopener,noreferrer')
  } catch (error) {
    console.error('[General Share] Error:', error)
  }
}

const openGoogleMaps = () => {
  const lat = historyDetailData.value.lat
  const long = historyDetailData.value.long
  if (lat && long) {
    const googleMapsUrl = `https://www.google.jp/maps?q=${lat},${long}`
    window.open(googleMapsUrl, '_blank')
  }
}

const downloadImage = async () => {
  try {
    const fileName = historyDetailData.value.character_name + '.png'
    const blob = await useFetchApi('GET', '/history/image/' + id)
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(link.href)

    showSuccessPopup.value = true

    setTimeout(() => {
      showSuccessPopup.value = false
    }, 2000)
  } catch (error) {
    console.error('Error downloading the image:', error)
  }
}

const handleRarity = (rarityChar) => {
  rarityImg.value = rarityChar
}

onBeforeMount(async () => {
  await loadGoogleMaps()
  fetchingHistoryData()
  updateMetaHead()
})

watch(LOCALE, async (val) => {
  const map = document.getElementById('map')

  if (map.parentNode) {
    map.parentNode.removeChild(map)
    const div = document.createElement('div')
    const parentMap = document.getElementById('parentMap')
    div.id = 'map'
    div.style = 'width: 100%; height: 100%'

    parentMap.appendChild(div)
  }

  delete window.google

  await loadGoogleMaps()
  let lat = historyDetailData.value.lat
  let long = historyDetailData.value.long

  if (lat != undefined && long != undefined) {
    initializeMap(lat, long)
  }
})
</script>

<style scoped>
.popup-success {
  position: absolute;
  top: 15px;
  right: 10px;
  padding: 5px 20px;
  border-radius: 5px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  animation: slide-in 0.5s forwards, slide-out 0.5s 1.5s forwards;
  z-index: 1000;
}

.speech-bubble {
  position: relative;
  background-color: #ffffff;
  border: 1px solid #555555;
  border-radius: 6px;
  padding: 2px 10px;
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

@keyframes slide-in {
  0% {
    opacity: 0;
    transform: translateX(100%);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slide-out {
  0% {
    opacity: 1;
    transform: translateX(0);
  }
  100% {
    opacity: 0;
    transform: translateX(100%);
  }
}


</style>

<style scoped>
:deep(.swiper) {
  width: 100%;
  height: auto;
}

:deep(.swiper-slide) {
  text-align: center;
  font-size: 18px;
  display: flex;
  justify-content: center;
  align-items: center;
}

:deep(.swiper-slide img) {
  display: block;
  width: 100%;
  object-fit: cover;
}
</style>
