<template>
  <div
    v-if="isValidPath"
    class="relative flex flex-col w-full max-w-md max-h-full mx-auto overflow-hidden bg-white bg-center bg-cover min-h-dvh"
    :style="{
      background: background,
      backgroundSize: '100% 100%',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }"
  >
    <HeaderBar>
      <p
        style="text-shadow: 0 3px 3px rgba(0, 0, 0, 0.16)"
        class="text-exd-gray-scorpion font-bold text-exd-1824.52"
      >
        {{ shareDetailData?.character_name }}
      </p>
    </HeaderBar>

    <section
      class="min-h-dvh max-h-[calc(100dvh-30px)] overflow-y-auto overflow-x-hidden pb-6"
      v-if="shareDetailData == null"
    >
      <div
        class="flex flex-col bg-center text-black mt-[105px] px-8 gap-3 mb-20"
      >
        <div class="max-w-sm bg-white rounded-lg shadow">
          <div class="w-full overflow-hidden rounded-t-lg h-72 no-char-avail">
            <div class="flex flex-col gap-2 p-5 text-center">
              {{ t('no_available_data') }}
            </div>
            <SolidButton
              :label="$t('back_to_top')"
              :on-click="backToTop"
              has-bottom
              variant="red-coral"
            />
          </div>
        </div>
      </div>
    </section>
    <section class="h-[calc(100dvh-35px)] overflow-y-auto overflow-x-hidden py-6" v-else>
      <div
        class="flex flex-col bg-center text-black mt-[105px] px-8 gap-3 mb-10"
      >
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
            <div class="relative w-full overflow-hidden rounded-t-lg">
              <Skeleton v-if="isFetching && !shareDetailData" class="!w-full !h-full" />
              <template v-else>
                <div class="relative w-full h-full">
                  <CharacterCard
                    v-if="shareDetailData"
                    :image="shareDetailData.character_image"
                    :bgColor="settings?.character_collection?.step_2_image_background_color"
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
            <div class="inline-flex items-center justify-between w-full gap-5">
              <Skeleton v-if="isFetching && !shareDetailData" class="!h-3" width="15rem"></Skeleton>

              <p
                v-else-if="shareDetailData"
                class="w-full font-bold text-exd-1424 text-exd-gray-scorpion"
              >
                {{ shareDetailData.character_name }}
              </p>

              <Skeleton
                v-if="isFetching && !shareDetailData"
                class="!h-3 !bg-exd-gold !rounded-full"
                width="2rem "
              />
              <img
                v-else-if="rarityImg"
                :src="rarityImg"
                alt="rarity icon"
                class="w-10"
              />
            </div>

            <div
              v-if="isFetching && !shareDetailData"
              class="flex items-center gap-5 text-exd-1218"
            >
              <Skeleton
                class="border-[1px] border-exd-green text-exd-green rounded-[5px] px-2"
              />
              <Skeleton class="text-exd-gray-scorpion bg-exd-gray-scorpion" />
            </div>
            <div v-else-if="shareDetailData?.character_category" class="flex items-center gap-5 text-exd-1218">
              <p
                class="border-[1px] border-exd-green text-exd-green rounded-[5px] px-2"
              >
                {{ $t('category') }}
              </p>
              <p class="text-exd-gray-scorpion">
                {{ shareDetailData.character_category }}
              </p>
            </div>
            <Skeleton v-if="isFetching && !shareDetailData" class="!h-3" width="15rem"></Skeleton>
            <div
              v-else-if="shareDetailData?.character_description"
              class="font-medium text-exd-1218 text-exd-gray-scorpion text-word-wrap vhtml-desc"
              v-html="shareDetailData.character_description"
            ></div>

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

            <!-- Check if has location data -->
            <div v-if="shareDetailData?.is_valid_spot">
              <Skeleton v-if="isFetching && !shareDetailData" class="!w-full !h-72" />
              <HeadingSection
                v-else
                class="!mb-3"
                :is-fetching="isFetching"
                :title="shareDetailData?.character_store_name ?? ''"
                :body="shareDetailData?.character_store_description ?? ''"
              />

              <div
                v-if="socialMediaLinks.length"
                class="inline-flex md:gap-3 gap-[6px] w-full justify-center items-center mb-3 bg-exd-zinc-100 p-5 rounded-lg"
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

              <!-- <div class="w-full">
                <Skeleton v-if="isFetching && !shareDetailData" class="!w-full !h-72" />
                <div
                  v-else
                  class="relative"
                  id="parentMap"
                  style="width: 100%; height: 300px"
                >
                  <div
                    id="map"
                    tabindex="-1"
                    style="width: 100%; height: 100%"
                  />
                  <div class="absolute inset-0 z-10"></div>
                  <div
                    class="absolute inset-x-0 bottom-0 z-20 flex items-center h-8 bg-white"
                  >
                    <span
                      class="text-exd-green text-sm flex items-center cursor-pointer relative after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:border-b after:border-b-exd-green"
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
              </div> -->
            </div>
          </div>
        </div>
      </div>
      <div class="fixed bottom-0 z-50 w-full max-w-md px-8 mx-auto mb-6">
        <Button
          class="!py-4 !w-full !uppercase !font-bold !text-exd-1424 !rounded-full !flex !flex-row !justify-between !px-5"
          raised
          @click="
            () =>
              navigateTo(url, {
                external: true,
                open: {
                  target: '_blank',
                },
              })
          "
          :style="{
            backgroundColor: button.background,
            color: button.color,
          }"
        >
          <span class="text-center grow">{{ $t('shareClickHere') }}</span>
        </Button>
      </div>
    </section>
  </div>
</template>

<script setup>
import duck from '~/assets/images/duck.svg'
import download from '~/assets/images/download.svg'
import facebook from '~/assets/images/facebook.svg'
import check from '~/assets/images/check.svg'
import line from '~/assets/images/line.svg'
import x from '~/assets/images/x.svg'
import instagram from '~/assets/images/instagram.png'
import tiktok from '~/assets/images/tiktok.png'
import web1 from '~/assets/icons/web1.png'
import web2 from '~/assets/icons/web2.png'
import web3 from '~/assets/icons/web3.png'
import { useI18n } from 'vue-i18n'
import { resolveColors } from '~/utils/colorEffects'
import { generateCardParticles } from '~/utils/particleGenerator'

definePageMeta({
  layout: 'dynamic-seo-meta',
})

const { t } = useI18n()
const config = useRuntimeConfig()
const route = useRoute()
const charId = route.params.charId
const spotId = route.params.spotId
const title = config.public.META_TITLE
const description = config.public.META_DESCRIPTION
const image = config.public.META_IMAGE
const url = 'https://aichi-worldtour-lp.dela-kuji.jp'
const quote = config.public.META_QUOTE
const props = defineProps(['id'])
const isFetching = ref(true)
const shareDetailData = ref(null)
const rarityImg = ref('')
const star1Name = ref('')
const star2Name = ref('')
const star3Name = ref('')
const star1 = ref(0)
const star2 = ref(0)
const star3 = ref(0)
const socialMediaLinks = ref([])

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
const button = settings.value.buttons[0]

const resolveBackground = (bg) => {
  if (!bg) return ''
  return bg?.type === 'image' ? `url(${bg.value})` : bg.value
}

const background = computed(() => {
  const bg = settings.value?.character_collection?.background_image
  return resolveBackground(bg) || "url('/images/green_base.png')"
})

const favicon = computed(() => settings.value?.global?.ogp?.favicon)

const shareTitle = computed(() => {
  const name = shareDetailData.value?.character_name || settings.value?.global?.ogp?.title || title || ''
  const desc =
    stripHtml(shareDetailData.value?.character_description) ||
    stripHtml(settings.value?.global?.ogp?.description) ||
    description ||
    ''
  if (name && desc) {
    return `${name} - ${desc}`
  }
  return name || desc || title || ''
})

useHead({
  title: shareTitle,
  meta: [
    {
      name: 'description',
      content: computed(
        () =>
          stripHtml(shareDetailData.value?.character_description) ||
          stripHtml(settings.value?.global?.ogp?.description) ||
          description
      ),
    },
    { property: 'og:site_name', content: computed(() => config.public.APP_NAME || 'aichi-worldtour-lp.dela-kuji.jp') },
    { property: 'og:url', content: `${url}/share/${charId}/${spotId}` },
    { property: 'og:type', content: 'website' },
    {
      property: 'og:title',
      content: shareTitle,
    },
    {
      property: 'og:description',
      content: computed(
        () =>
          stripHtml(shareDetailData.value?.character_description) ||
          stripHtml(settings.value?.global?.ogp?.description) ||
          description
      ),
    },
    {
      property: 'og:image',
      content: computed(
        () => shareDetailData.value?.character_image || settings.value?.global?.ogp?.image || image
      ),
    },
    {
      property: 'og:image:secure_url',
      content: computed(
        () => shareDetailData.value?.character_image || settings.value?.global?.ogp?.image || image
      ),
    },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
    {
      name: 'twitter:title',
      content: shareTitle,
    },
    {
      name: 'twitter:description',
      content: computed(
        () =>
          stripHtml(shareDetailData.value?.character_description) ||
          stripHtml(settings.value?.global?.ogp?.description) ||
          description
      ),
    },
    {
      name: 'twitter:image',
      content: computed(
        () => shareDetailData.value?.character_image || settings.value?.global?.ogp?.image || image
      ),
    },
    {
      name: 'twitter:image:secure_url',
      content: computed(
        () => shareDetailData.value?.character_image || settings.value?.global?.ogp?.image || image
      ),
    },
    { name: 'twitter:image:width', content: '900' },
    { name: 'twitter:image:height', content: '900' },
  ],
  link: computed(() => {
    const fav = favicon.value
    if (!fav) return []
    return [{ rel: 'icon', type: 'image/png', href: fav }]
  }),
})

const LOCALE = useCookie('LOCALE')
const backToTop = () => {
  return navigateTo('/')
}

function stripHtml(html = '') {
  return html?.replace(/<\/?[^>]+(>|$)/g, '').trim()
}

const isValidPath = computed(() => {
  return route.path.startsWith('/share') && charId && spotId
})

const handleRarity = (rarityChar, rarityImgUrl) => {
  if (rarityImgUrl) {
    rarityImg.value = rarityImgUrl
    return
  }
  const rarity = rarityChar
  if (rarity === 'R') {
    rarityImg.value = '/images/r-bg.png'
  } else if (rarity === 'SR') {
    rarityImg.value = '/images/sr-bg.png'
  } else if (rarity === 'SSR') {
    rarityImg.value = '/images/ssr-bg.png'
  }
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

const openLink = (url) => {
  window.open(url, '_blank')
}

// Fetching share data synchronously for SSR support
try {
  let payload = {
    character_id: charId,
    location_id: spotId,
  }

  const { data, error } = await useAsyncData(`share-${charId}-${spotId}`, () =>
    useFetchApi('POST', 'share', { body: payload })
  )

  if (data.value) {
    const detail = data.value.data
    shareDetailData.value = detail
    handleRarity(
      detail.character_rarity,
      detail.character_rarity_image_in_gacha_history
    )

    // Set sparkling effect details
    showRewardAnimation.value = detail.show_reward_animation ?? detail.share?.show_reward_animation ?? 0
    let typeVal = detail.effect_type || ''
    if (typeVal === 'fireworks') {
      typeVal = 'winter_stardust'
    } else if (typeVal === 'sparks') {
      typeVal = 'snow'
    }
    effectType.value = typeVal
    effectColor.value = detail.effect_color || 'gold'
    stars.value = generateCardParticles(effectType.value, activeColors.value)

    star1.value = calculateStar(detail.character_star1)
    star2.value = calculateStar(detail.character_star2)
    star3.value = calculateStar(detail.character_star3)

    star1Name.value = detail.character_star_name1
    star2Name.value = detail.character_star_name2
    star3Name.value = detail.character_star_name3

    socialMediaLinks.value = [
      { url: data.value.data.character_web1_url, src: web1, alt: 'Web 1' },
      { url: data.value.data.character_web2_url, src: web2, alt: 'Web 2' },
      { url: data.value.data.character_web3_url, src: web3, alt: 'Web 3' },
      { url: data.value.data.character_line_url, src: line, alt: 'Line' },
      { url: data.value.data.character_x_url, src: x, alt: 'X (Twitter)' },
      {
        url: data.value.data.character_fb_url,
        src: facebook,
        alt: 'Facebook',
      },
      {
        url: data.value.data.character_ig_url,
        src: instagram,
        alt: 'Instagram',
      },
      { url: data.value.data.character_tt_url, src: tiktok, alt: 'TikTok' },
    ].filter((link) => link.url)
  }

  if (error.value) {
    console.log(error.value)
  }
} catch (error) {
  console.log(error)
} finally {
  isFetching.value = false
}

const handleKeydown = (event) => {
  if (event.key === 'Enter') {
    if (shareDetailData.value == null && isValidPath.value) {
      backToTop()
    }
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

onBeforeMount(async () => {
  await loadGoogleMaps()
  let lat = shareDetailData.value?.lat
  let long = shareDetailData.value?.long

  if (lat != undefined && long != undefined) {
    initializeMap(lat, long)
  }
})

const initializeMap = async (lat, long) => {
  try {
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

    await nextTick()

    const mapElement = document.getElementById('map')
    const map = new google.maps.Map(mapElement, mapOptions)

    new google.maps.Marker({
      position: { lat: lat, lng: long },
      map: map,
    })
  } catch (error) {
    console.log(error)
  }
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

const openGoogleMaps = () => {
  const lat = shareDetailData.value.lat
  const long = shareDetailData.value.long
  if (lat && long) {
    const googleMapsUrl = `https://www.google.jp/maps?q=${lat},${long}`
    window.open(googleMapsUrl, '_blank')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.no-char-avail {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
</style>
