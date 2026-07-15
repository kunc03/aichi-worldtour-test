<template>
  <div
    class="flex-1 min-w-0 h-full flex flex-col items-center justify-between pt-1.5 pb-1 sm:pt-1 sm:pb-0.5 cursor-pointer px-0.5"
    @click="handleClick"
  >
    <div class="flex-1 flex items-center justify-center">
      <img
        :src="icon"
        alt="icon"
        preload
        class="text-center w-[25px] h-[25px] sm:w-[33px] sm:h-[33px] object-contain"
      />
    </div>
    <div class="w-full h-5 sm:h-6 flex items-start justify-center overflow-hidden">
      <p class="text-exd-gray-scorpion text-[8px] sm:text-[10px] text-center w-full break-all line-clamp-2 leading-[1.1]">
        {{ label }}
      </p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  icon: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  onClick: {
    type: Function,
    default: null,
  },
})

const handleClick = (event) => {
  if (props.onClick) {
    props.onClick(event)
  }
}
</script>
