<template>
  <div class="flex flex-col w-full">
    <div class="flex items-center justify-between max-w-full gap-2">
      <!-- Label wrapper diberi flex-1 & min-w-0 agar fleksibel & bisa mengecil jika terdesak -->
      <label
        v-if="label !== ''"
        :for="`label-${label}`"
        :class="[
          'inline-flex flex-wrap items-center gap-1.5 min-w-0 flex-1 py-0 text-exd-gray-scorpion text-exd-1424',
          bold && 'font-bold'
        ]"
      >
        <!-- Span teks label diberi truncate/break agar tidak overflow -->
        <span>
          {{ label }}
        
          <span
            v-if="required"
            class="inline-flex items-center text-exd-0910 px-1 py-[2px] rounded-sm shrink-0 whitespace-nowrap"
            :style="{ backgroundColor: bgColor, color: 'var(--primary)' }"
          >
            {{ $t('required') }}
          </span>
        </span>
      </label>

      <!-- Inform diberi shrink-0 (agar selalu muat penuh) atau max-w untuk membatasi porsinya -->
      <span
        v-if="inform !== ''"
        class="text-right text-exd-1220 text-exd-gray-scorpion shrink-0 max-w-[50%] truncate"
      >
        {{ $t(inform) }}
      </span>
    </div>
    <div
      :class="[
        'inline-flex rounded-xl bg-gray-100 text-exd-gray-scorpion px-4 h-10 items-center',
        w230Px ? `!w-[230px]` : 'w-full',
        error !== '' ? '!border-2 !border-exd-red-vermilion' : '',
        border ? 'border border-gray-300 ' : '',
      ]"
    >
      <span v-if="prefix !== ''" class="mr-2 font-bold text-exd-1424">{{
        prefix
      }}</span>
      <InputText
        :type="type"
        :id="`id-${model}-${label}--${prefix}-${suffix}`"
        :value="modelValue"
        v-only-numeric="onlyNumeric"
        @keydown="preventInvalidInput"
        @input="updateValue($event.target.value)"
        @blur="validate"
        @paste="handlePaste"
        :invalid="error !== '' ? true : false || !isValid"
        :aria-describedby="`${model}-${label}--${prefix}-${suffix}-help`"
        :placeholder="placeholder"
        :disabled="disabled"
        :autocomplete="autocomplete"
        :class="[
          'grow w-full bg-gray-100 focus:!border-none focus:!outline-none selection:!rounded-none rounded-none selection:!bg-gray-300 !border-none font-normal text-exd-gray-scorpion',
        ]"
      />

      <span v-if="suffix !== ''" class="ml-2 font-bold text-exd-1424">{{
        suffix
      }}</span>
    </div>
    <small
      v-if="hasHelper"
      :id="`${model}-${label}--${prefix}-${suffix}-help`"
      class="!text-exd-gray-scorpion"
      >{{ helperText }}</small
    >
    <small
      v-if="error !== ''"
      :id="`${model}-${label}--${prefix}-${suffix}-error`"
      :class="['p-error font-normal leading-tight']"
      style="font-size: 10px;"
    >
      {{ error }}
    </small>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import InputText from 'primevue/inputtext'

const props = defineProps({
  prefix: {
    type: String,
    default: '',
  },
  suffix: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    default: 'text',
  },
  error: {
    type: String,
    default: '',
  },
  hasHelper: {
    type: Boolean,
    default: false,
  },
  helperText: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  model: {
    type: [String, Number],
    default: '',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  onlyNumeric: {
    type: Boolean,
    default: false,
  },
  onlyZipCode: {
    type: Boolean,
    default: false,
  },
  required: {
    type: Boolean,
    default: false,
  },
  isPassword: {
    type: Boolean,
    default: false,
  },
  isConfPassword: {
    type: Boolean,
    default: false,
  },
  minLength: {
    type: Number,
    default: 0,
  },
  isEmailError: {
    type: Boolean,
    default: false,
  },
  isNickName: {
    type: Boolean,
    default: false,
  },
  inform: {
    type: String,
    default: '',
  },
  messages: {
    type: String,
    default: '',
  },
  bold: {
    type: Boolean,
    default: false,
  },
  w230Px: {
    type: Boolean,
    default: false,
  },
  validateOnSubmit: Boolean,
  maxLength: {
    type: Number,
    default: 0,
  },
  border: {
    type: Boolean,
    default: false,
  },
  bgColor: {
    type: String,
    default: 'gray',
  },
  textColor: {
    type: String,
    default: 'white',
  },
  autocomplete: {
    type: String,
    default: 'off',
  }
})

const { t } = useI18n()

const emit = defineEmits(['update:model', 'validate'])

const isValid = ref(true)

const modelValue = computed({
  get: () => props.model,
  set: (value) => emit('update:model', value),
})

const handlePaste = (event) => {
  if (props.onlyZipCode) {
    event.preventDefault() // Prevent the default paste action
    let pastedData = (event.clipboardData || window.clipboardData).getData(
      'text'
    )

    // Only allow numeric characters
    pastedData = pastedData.replace(/\D/g, '')

    // Format the pasted value with the zip code mask
    const formattedValue = formatZipCode(pastedData)
    modelValue.value = formattedValue
    saveValue.value = formattedValue.replace(/-/g, '') // Save only numeric part
    validate()
    emit('validate', formattedValue)
  }
}

const preventInvalidInput = (event) => {
  if (props.onlyZipCode) {
    const allowedKeys = [
      'Backspace',
      'Delete',
      'ArrowLeft',
      'ArrowRight',
      'Tab',
      'Enter',
    ]
    const isNumber = /^[0-9]$/.test(event.key)
    const isHyphen = event.key === '-'
    const isCtrlA = (event.ctrlKey || event.metaKey) && event.key === 'a' // Allow Ctrl+A or Cmd+A for select-all
    const isCtrlV = (event.ctrlKey || event.metaKey) && event.key === 'v' // Allow Ctrl+V or Cmd+V for paste

    if (
      !isNumber &&
      !isHyphen &&
      !allowedKeys.includes(event.key) &&
      !isCtrlA &&
      !isCtrlV
    ) {
      event.preventDefault() // Prevent invalid keypress
    }

    // Prevent typing if length is 8 (7 digits + 1 hyphen) and it's not a control key
    if (event.target.value.length >= 8 && !allowedKeys.includes(event.key)) {
      event.preventDefault()
    }
  }

  if (props.type === 'number' && props.maxLength) {
    const allowedKeys = [
      'Backspace',
      'Delete',
      'ArrowLeft',
      'ArrowRight',
      'Tab',
      'Enter',
    ]
    const isNumber = /^[0-9]$/.test(event.key)
    const isHyphen = event.key === '-'
    const isCtrlA = (event.ctrlKey || event.metaKey) && event.key === 'a' // Allow Ctrl+A or Cmd+A for select-all
    const isCtrlV = (event.ctrlKey || event.metaKey) && event.key === 'v' // Allow Ctrl+V or Cmd+V for paste

    if (
      !isNumber &&
      !isHyphen &&
      !allowedKeys.includes(event.key) &&
      !isCtrlA &&
      !isCtrlV
    ) {
      event.preventDefault() // Prevent invalid keypress
    }

    if (
      event.target.value.length >= props.maxLength &&
      !allowedKeys.includes(event.key)
    ) {
      event.preventDefault()
    }
  }
}

const formatZipCode = (value) => {
  value = value.replace(/\D/g, '')

  if (value.length > 3) {
    value = value.slice(0, 3) + '-' + value.slice(3, 7)
  }

  return value.slice(0, 8)
}

const updateValue = (value) => {
  if (props.onlyZipCode) {
    // Apply masking format for zip code
    value = formatZipCode(value)
  }
  modelValue.value = value
  validate()
  emit('validate', value)
}

const validate = () => {
  emit('validate', modelValue.value)
}

watch(
  () => props.validateOnSubmit,
  (newValue) => {
    if (newValue) {
      validate()
    }
  }
)
</script>

<style scoped>
::v-deep(.p-inputtext) {
  box-shadow: none !important;
}
::v-deep(.p-inputtext:disabled) {
  opacity: 1 !important;
  color: hsla(var(--gray-scorpion)) !important;
  -webkit-text-fill-color: hsla(var(--gray-scorpion)) !important;
}
</style>
