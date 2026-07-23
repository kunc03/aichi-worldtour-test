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
    <div class="flex flex-col gap-2 px-8 pt-20 pb-0 bg-center">
      <div
        class="inline-flex items-end justify-between w-full"
        :style="{ color: settings?.global?.text_colors?.tertiary }"
      >
        <p class="font-bold text-exd-1424">{{ $t('characterCatalog') }}</p>
        <p class="font-bold leading-tight text-exd-1424">
          <span class="text-exd-2238">{{
            String(character_count).padStart(3, '0')
          }}</span
          >/{{ String(master_count).padStart(3, '0') }}
        </p>
      </div>

      <template v-if="isFetching">
        <PagesHistoryCard v-for="n in 3" :key="n" :is-fetching="true" />
      </template>
      <template v-else>
        <PagesHistoryCard
          v-for="(history, index) in histories"
          :key="history.id || index"
          :data="history"
          :is-fetching="isFetching"
          :showImage="historyData?.show_hide_character_collection?.show_character_image"
          :showTitle="historyData?.show_hide_character_collection?.show_character_title"
          :showDate="historyData?.show_hide_character_collection?.show_character_date"
          :showLocation="historyData?.show_hide_character_collection?.show_location"
          :showPoint="historyData?.show_hide_character_collection?.show_point"
          :showRarity="historyData?.show_hide_character_collection?.show_character_rarity"
          :bgColor="historyData?.image_background_color"
        />
      </template>

      <div
        v-if="lastPage > 1"
        class="relative flex items-center justify-between px-5 py-3 bg-white shadow-lg rounded-xl pagination-bar"
      >
        <button
          class="pagination-btn"
          :disabled="page <= 1"
          aria-label="Previous page"
          @click="handlePrevPage"
        >
          <IconsArrow class="w-4 h-4" color="#ffffff" />
        </button>

        <div class="flex items-center gap-2">
          <span class="text-xs font-semibold text-exd-gray-scorpion pagination-info">
            <span class="pagination-current">{{ page }}</span>
            <span class="pagination-sep">/</span>
            <span class="pagination-total">{{ lastPage }}</span>
          </span>
          <div class="flex gap-1.5">
            <span
              v-for="dot in lastPage"
              :key="dot"
              class="pagination-dot"
              :class="{ active: dot === page }"
            />
          </div>
        </div>

        <button
          class="pagination-btn"
          :disabled="page >= lastPage"
          aria-label="Next page"
          @click="handleNextPage"
        >
          <IconsArrow class="w-4 h-4 rotate-180" color="#ffffff" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  middleware: 'auth',
  layout: 'with-bottom-bar',
})

const histories = ref([])
const character_count = ref(0)
const master_count = ref(0)
const isFetching = ref(false)
const isPaginationLoading = ref(false)
const settings = useState('settings')

const historyData = settings.value?.character_collection || {}

const page = ref(1)
const perPage = ref(10)
const lastPage = ref(1)
const total = ref(0)

const historyFrom = computed(() => {
  if (!total.value) return 0
  return (page.value - 1) * perPage.value + 1
})

const historyTo = computed(() => {
  if (!total.value) return 0
  return Math.min(page.value * perPage.value, total.value)
})

const fetchingHistoryData = async (p = page.value, isInitial = false) => {
  try {
    if (isInitial) {
      isFetching.value = true
    } else {
      isPaginationLoading.value = true
    }

    const data = await useFetchApi('GET', 'history', {
      params: { page: p, per_page: perPage.value },
    })

    histories.value = data.data
    page.value = data?.meta?.current_page ?? p
    lastPage.value = data?.meta?.last_page ?? 1
    total.value = data?.meta?.total ?? 0

    character_count.value = data.character_count
    master_count.value = data.master_count
  } catch (error) {
    console.log(error)
  } finally {
    isFetching.value = false
    isPaginationLoading.value = false
  }
}

const showScrollTop = ref(false)

const scrollToTop = () => {
  const scrollContainer = document.querySelector('section.overflow-y-auto')
  if (scrollContainer) {
    scrollContainer.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }
}

const handleScroll = () => {
  const scrollContainer = document.querySelector('section.overflow-y-auto')
  if (scrollContainer) {
    showScrollTop.value = scrollContainer.scrollTop > 200
  }
}

const handlePrevPage = async () => {
  if (page.value <= 1) return
  page.value -= 1
  // scrollToTop()
  await fetchingHistoryData(page.value)
}

const handleNextPage = async () => {
  if (page.value >= lastPage.value) return
  page.value += 1
  // scrollToTop()
  await fetchingHistoryData(page.value)
}

onMounted(() => {
  fetchingHistoryData(1, true)
  const scrollContainer = document.querySelector('section.overflow-y-auto')
  if (scrollContainer) {
    scrollContainer.addEventListener('scroll', handleScroll)
  }
})

onBeforeUnmount(() => {
  const scrollContainer = document.querySelector('section.overflow-y-auto')
  if (scrollContainer) {
    scrollContainer.removeEventListener('scroll', handleScroll)
  }
})
</script>

<style scoped>
/* ── Pagination bar ── */

/* ── Buttons ── */
.pagination-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 0.625rem;
  background-color: hsla(var(--gray-44));
  color: #fff;
  transition: transform 0.15s ease, background-color 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
  border: none;
  outline: none;
}
.pagination-btn:hover:not(:disabled) {
  background-color: hsla(0, 0%, 38%);
  transform: scale(1.08);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
.pagination-btn:active:not(:disabled) {
  transform: scale(0.92);
}
.pagination-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* ── Page info ── */
.pagination-info {
  display: flex;
  align-items: baseline;
  gap: 2px;
  font-variant-numeric: tabular-nums;
}
.pagination-current {
  font-size: 1.125rem;
  font-weight: 700;
  color: hsla(0, 0%, 38%);
  min-width: 1.5rem;
  text-align: center;
}
.pagination-sep {
  font-size: 0.75rem;
  color: hsla(0, 0%, 60%);
  margin: 0 1px;
}
.pagination-total {
  font-size: 0.75rem;
  font-weight: 600;
  color: hsla(0, 0%, 60%);
}

/* ── Dots ── */
.pagination-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background-color: #d1d5db;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  cursor: default;
}
.pagination-dot.active {
  width: 18px;
  background-color: hsla(0, 0%, 38%);
  border-radius: 999px;
}
</style>
