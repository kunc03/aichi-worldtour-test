<template>
  <ImageTextCard
    :on-click="() => handleGoToDetailHistory()"
    :image-card="characterImage"
    :has-rounded="true"
    :is-fetching="isFetching"
    :show-image="settings?.character_collection?.show_hide_character_collection?.show_character_image"
    :bg-color="bgColor"
  >
    <template v-slot:text v-if="!isFetching">
      <div class="flex flex-col justify-start w-full h-full gap-1 overflow-hidden">
        <div class="flex flex-1 gap-3" :class="showLocation ? 'items-center' : 'items-start flex-col'">
          <img v-if="showRarity" :src="raritySrc" alt="rarity icon" class="h-4 " />
          <p v-if="showTitle" class="pr-2 font-semibold text-exd-gray-44 text-[12px] sm:text-[15px] line-clamp-2">
            {{ data.title }}
          </p>
        </div>
        <div class="flex flex-1" :class="showLocation ? 'items-center gap-1' : 'items-start flex-col'">
          <img v-if="showLocation" :src="pinIcon" alt="pin icon" class="w-6 h-6" />
          <div class="flex flex-col gap-1">
            <p v-if="showLocation" class="pr-2 text-stone-500 text-[10px] sm:text-[13px] line-clamp-2">
              {{ data.location }}
            </p>
            <p class="flex gap-4 truncate text-stone-500 text-[10px] sm:text-[13px] line-clamp-2">
              <span v-if="showDate">{{ data.date }}</span> <span v-if="showPoint">{{ data.point }}z</span>
            </p>
          </div>
        </div>
      </div>
    </template>
  </ImageTextCard>
</template>

<script setup>
import { useRouter } from 'vue-router'
import noImage from '~/assets/images/no-image.svg'
import pinIcon from '~/assets/images/icon-pin.svg'
import moment from 'moment'

const props = defineProps({
  data: {
    type: Object,
    default: {},
  },
  id: {
    type: String,
    default: '',
  },
  isFetching: {
    type: Boolean,
    default: true,
  },
  showImage: {
    type: Boolean
  },
  showTitle: {
    type: Boolean
  },
  showDate: {
    type: Boolean
  },
  showLocation: {
    type: Boolean
  },
  showPoint: {
    type: Boolean
  },
  showRarity: {
    type: Boolean
  },
  bgColor: {
    type: String
  }
})

const characterImage = props.data.image || noImage

const router = useRouter()
const raritySrc = ref('')
const settings = useState('settings')

const handleGoToDetailHistory = () => router.push(`/history/${props.data.id}`)

const handleRarity = () => {
  raritySrc.value = props.data.rarity_image
}

const formatDate = (datetime) => {
  return moment(datetime).format('YYYY/MM/DD HH:mm:ss')
}

handleRarity()

onMounted(() => {
  useState('showImage', () => props.showImage)
})
</script>
