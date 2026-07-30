<template>
  <div
    v-show="!playVideo"
    class="relative flex flex-col items-center !bg-no-repeat justify-center !bg-center !bg-cover grow"
    :style="{
      background:
        gacha?.spin_gacha_2_screen?.after_gacha_2_screen?.background?.type === 'image'
          ? `url(${gacha?.spin_gacha_2_screen?.after_gacha_2_screen?.background?.value})`
          : gacha?.spin_gacha_2_screen?.after_gacha_2_screen?.background?.value,
    }"
    @touchmove="(e) => e.preventDefault()"
  >
    <Button
      v-if="!hideCharacterInfo"
      @click="handleBtnIntroduce"
      :class="[!introduceBgColor ? 'bg-rainbow' : '']"
      :style="{ background: introduceBgColor || undefined }"
      class="!absolute text-white font-bold flex justify-center sm:bottom-[15%] bottom-[14.5%] items-center rounded-full px-4 py-3 h-[14.222vw] w-[41.522vw] max-w-[191px] max-h-[65px] text-[3vw] sm:text-[16px] !z-[100]"
    >
      {{ $t('characterIntroduction') }}
      <img
        :src="opIntro ? minusIcon : plusIcon"
        alt="plus icon"
        width="15%"
        height="15%"
      />
    </Button>

    <SparkleStart v-if="!worldTour" className="top-3 z-30" />

    <div
      v-if="hasNotif"
      :class="{ notif: true, hide: isHiding }"
      class="flex items-center justify-center"
    >
      <img
        v-if="gacha?.spin_gacha_2_screen?.after_gacha_2_screen?.popup_icon"
        :src="gacha?.spin_gacha_2_screen?.after_gacha_2_screen?.popup_icon"
        alt="icon gift"
        class="w-8 h-8"
      />
      <p
        class="font-bold text-[12px] text-white"
        style="-webkit-text-fill-color: #ffffff"
      >
        {{
          gacha?.spin_gacha_2_screen?.after_gacha_2_screen?.popup_text
        }}
      </p>
    </div>

    <img
      v-if="worldTour"
      src="/assets/images/vs.png"
      alt="gacha2"
      class="absolute top-[-15px] left-1/2 transform -translate-x-1/2 w-[65vw] max-w-[280px] h-auto object-contain z-20"
      loading="eager"
      decoding="async"
      fetchpriority="high"
    />
    <img
      v-if="worldTour"
      :src="gacha?.spin_gacha_2_screen?.after_gacha_2_screen?.get_character_title_image"
      alt="gacha2"
      class="absolute sm:top-[12.5%] top-[12%] left-1/2 transform -translate-x-1/2 w-[80vw] max-w-[350px] h-auto object-contain z-20"
      loading="eager"
      decoding="async"
      fetchpriority="high"
    />

    <img
      v-if="!worldTour"
      :src="settings?.global?.gacha_machine_image"
      alt="gacha2"
      class="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] max-w-none h-auto max-h-[96svh] object-contain"
      loading="eager"
      decoding="async"
      fetchpriority="high"
    />
    
    <img
      v-if="!worldTour && showRewardAnimation"
      src="/images/sparkling.png"
      alt="sparkling"
      class="absolute z-10 object-cover w-full h-full transform -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 animate-sparkling"
      loading="eager"
      decoding="async"
      fetchpriority="high"
    />

    <div class="absolute inset-0 z-20 flex justify-center">
      <div 
        v-if="worldTour" 
        class="relative top-[45.5%] -translate-y-[50%] bg-no-repeat bg-center bg-contain w-[70vw] h-[70vw] max-w-[315px] max-h-[315px] flex items-center justify-center select-none"
        :class="showRewardAnimation ? 'cursor-pointer' : 'cursor-default pointer-events-none'"
        :style="circleStyle"
        @mousemove="handleMouseMove"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
        @touchstart="handleTouchStart"
        @touchmove="handleTouchMove"
        @touchend="handleTouchEnd"
        @touchcancel="handleTouchEnd"
      >

        <!-- Glowing Gold Rays Backdrop (rotates slowly behind character) -->
        <div v-if="showRewardAnimation && ['star', 'dust', 'stardust', 'winter_stardust'].includes(effectType)" class="absolute inset-2 z-[5] pointer-events-none circle-mask opacity-60 animate-rays-rotate light-rays" :style="rayStyle"></div>



        <!-- Character Container (keeps overlays inside the square character shape) -->
        <div v-if="characterImageUrl" class="relative w-[85%] h-[85%] z-[15] pointer-events-none flex items-center justify-center transition-all duration-300" :class="isHovered ? 'scale-[1.03] drop-shadow-[0_0_15px_rgba(255,215,0,0.45)]' : ''">
          <!-- Masked Wrapper to prevent sub-pixel alignment issues at the edges -->
          <div class="relative w-full h-full" :style="{ maskImage: `url(${maskImageUrl})`, webkitMaskImage: `url(${maskImageUrl})`, maskSize: 'contain', webkitMaskSize: 'contain', maskRepeat: 'no-repeat', webkitMaskRepeat: 'no-repeat', maskPosition: 'center', webkitMaskPosition: 'center' }">
            <img :src="characterImageUrl" alt="character" class="w-full h-full object-contain" />

            <!-- Hover Sprinkles / Glitter Dust (only active when hovered - rendered behind overlays to catch rainbow lights) -->
            <template v-if="isHovered">
              <div
                v-for="n in 28"
                :key="n"
                class="absolute pointer-events-none animate-hover-glitter z-10"
                :style="[getHoverGlitterStyle(n), getDynamicGlitterStyle(n)]"
              ></div>
            </template>

            <!-- Holographic Foil Overlay (glitter + shifting rainbow) -->
            <div
              v-if="isHovered"
              class="absolute inset-0 z-20 pointer-events-none animate-shimmer"
              :style="[holoStyle, { maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 85%)', webkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 85%)' }]"
            ></div>

            <!-- Glare/Shine Sweep Overlay -->
            <div
              v-if="isHovered"
              class="absolute inset-0 z-30 pointer-events-none mix-blend-overlay"
              :style="[shineStyle, { maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 85%)', webkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 85%)' }]"
            ></div>
          </div>
        </div>

        <!-- Star Sparkles around character inside the circle -->
        <ClientOnly v-if="showRewardAnimation && ['star', 'dust', 'stardust', 'winter_stardust', 'snow'].includes(effectType)">
          <!-- Shared SVG Gradient Definition -->
          <svg style="width:0; height:0; position:absolute;" aria-hidden="true" focusable="false">
            <defs>
              <radialGradient id="goldGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#FFFFFF" />
                <stop offset="25%" :stop-color="activeColors.light" />
                <stop offset="70%" :stop-color="activeColors.primary" />
                <stop offset="100%" :stop-color="activeColors.secondary" />
              </radialGradient>
            </defs>
          </svg>

          <div
            v-for="star in stars"
            :key="star.id"
            class="absolute pointer-events-none"
            :class="star.group === 'tiny' ? '' : 'animate-star-entrance'"
            :style="star.outerStyle"
          >
            <!-- Background Radial Glow behind each star -->
            <div class="absolute inset-[-40%] rounded-full filter blur-[2.5px] opacity-40 z-[-1]" :style="{ background: `radial-gradient(circle, ${star.glow || activeColors.glow} 0%, rgba(0,0,0,0) 70%)` }"></div>

            <div :style="star.innerStyle" :class="star.animationClass">
              <!-- Focus Star: Large Composite Shapes -->
              <template v-if="['star', 'dust'].includes(star.type)">
                <template v-if="star.group === 'large'">
                  <!-- Shape 0: Curved 8-Point Star or Bokeh Bubble -->
                  <template v-if="star.shapeIndex === 0">
                    <div
                      v-if="star.type === 'dust'"
                      class="w-full h-full rounded-full filter blur-[2px] opacity-80"
                      :style="{ background: `radial-gradient(circle, rgba(255,255,255,1) 0%, ${star.glow || activeColors.glowHalf} 45%, rgba(0,0,0,0) 80%)` }"
                    ></div>
                    <svg
                      v-else
                      viewBox="0 0 100 100"
                      class="w-full h-full gold-star-sparkle"
                    >
                      <path d="M 50 0 C 50 30, 55 32, 68 32 C 55 32, 50 45, 100 50 C 50 55, 55 68, 68 68 C 55 68, 50 70, 50 100 C 50 70, 45 68, 32 68 C 45 68, 50 55, 0 50 C 50 45, 45 32, 32 32 C 45 32, 50 30, 50 0 Z" fill="url(#goldGrad)" />
                      <circle cx="50" cy="50" r="6" fill="#FFFFFF" filter="blur(0.6px)" />
                    </svg>
                  </template>

                  <!-- Shape 1: Long-tailed 4-Point Sparkle with glowing white core or Bokeh Bubble -->
                  <template v-else-if="star.shapeIndex === 1">
                    <div
                      v-if="star.type === 'dust'"
                      class="w-full h-full rounded-full filter blur-[2px] opacity-80"
                      :style="{ background: `radial-gradient(circle, rgba(255,255,255,1) 0%, ${activeColors.glowHalf} 45%, rgba(0,0,0,0) 80%)` }"
                    ></div>
                    <svg
                      v-else
                      viewBox="0 0 100 100"
                      class="w-full h-full gold-star-sparkle"
                    >
                      <path d="M50 0C50 48.2 48.2 49.2 0 50C48.2 50.8 50 51.8 50 100C50 51.8 51.8 50.8 100 50C51.8 49.2 50 48.2 50 0Z" fill="url(#goldGrad)" />
                      <circle cx="50" cy="50" r="6" fill="#FFFFFF" filter="blur(0.6px)" />
                    </svg>
                  </template>

                  <!-- Shape 2: Kombinasi Bintang (large center star + smaller side stars) or Bokeh Bubble -->
                  <template v-else>
                    <div
                      v-if="star.type === 'dust'"
                      class="w-full h-full rounded-full filter blur-[2px] opacity-80"
                      :style="{ background: `radial-gradient(circle, rgba(255,255,255,1) 0%, ${activeColors.glowHalf} 45%, rgba(0,0,0,0) 80%)` }"
                    ></div>
                    <svg
                      v-else
                      viewBox="0 0 100 100"
                      class="w-full h-full gold-star-sparkle"
                    >
                      <path d="M50 12C50 43.6 48.6 44.4 12 45C48.6 45.6 50 46.4 50 82C50 46.4 51.4 45.6 88 45C51.4 44.4 50 43.6 50 12Z" fill="url(#goldGrad)" />
                      <circle cx="50" cy="45" r="5" fill="#FFFFFF" filter="blur(0.5px)" />
                      <path d="M80 18C80 30 79.4 30.4 66 31C79.4 31.6 80 32 80 44C80 32 80.6 31.6 94 31C80.6 30.4 80 30 80 18Z" fill="url(#goldGrad)" opacity="0.8" />
                      <circle cx="80" cy="31" r="2" fill="#FFFFFF" filter="blur(0.2px)" />
                      <path d="M22 58C22 68 21.5 68.3 10 69C21.5 69.7 22 70 22 80C22 70 22.5 69.7 34 69C22.5 68.3 22 68 22 58Z" fill="url(#goldGrad)" opacity="0.8" />
                      <circle cx="22" cy="69" r="1.5" fill="#FFFFFF" filter="blur(0.2px)" />
                    </svg>
                  </template>
                </template>

                <!-- Medium Area Star: Concave, Soft Bokeh, or 8-Point -->
                <template v-else-if="star.group === 'medium'">
                  <!-- Shape 0: Classic 4-Point Concave with white core -->
                  <svg
                    v-if="star.shapeIndex === 0"
                    viewBox="0 0 100 100"
                    class="w-full h-full gold-star-sparkle filter blur-[0.8px]"
                  >
                    <path d="M50 0C50 46 46 49.2 0 50C46 50.8 50 54 50 100C50 54 54 50.8 100 50C54 49.2 50 46 50 0Z" fill="url(#goldGrad)" />
                    <circle cx="50" cy="50" r="5" fill="#FFFFFF" filter="blur(0.5px)" />
                  </svg>

                  <!-- Shape 1: Soft Bokeh Circle Bubble -->
                  <div
                    v-else-if="star.shapeIndex === 1"
                    class="w-full h-full rounded-full filter blur-[1.5px] opacity-75"
                    :style="{ background: `radial-gradient(circle, rgba(255,255,255,0.95) 0%, ${activeColors.glowHalf} 40%, rgba(0,0,0,0) 80%)` }"
                  ></div>

                  <!-- Shape 2: Curved 8-Point Star with white core -->
                  <svg
                    v-else
                    viewBox="0 0 100 100"
                    class="w-full h-full gold-star-sparkle filter blur-[0.8px]"
                  >
                    <path d="M 50 0 C 50 30, 55 32, 68 32 C 55 32, 50 45, 100 50 C 50 55, 55 68, 68 68 C 55 68, 50 70, 50 100 C 50 70, 45 68, 32 68 C 45 68, 50 55, 0 50 C 50 45, 45 32, 32 32 C 45 32, 50 30, 50 0 Z" fill="url(#goldGrad)" />
                    <circle cx="50" cy="50" r="5" fill="#FFFFFF" filter="blur(0.5px)" />
                  </svg>
                </template>

                <!-- Tiny Dust Star: Simple Glint or Tiny Bokeh Bubble -->
                <template v-else>
                  <!-- Shape 0: Simple Small Glint with white core -->
                  <svg
                    v-if="star.shapeIndex === 0"
                    viewBox="0 0 100 100"
                    class="w-full h-full gold-star-sparkle filter blur-[0.4px]"
                  >
                    <path d="M50 18C50 46.5 46.5 49.2 10 50C46.5 50.8 50 53.5 50 82C50 53.5 53.5 50.8 90 50C53.5 49.2 50 46.5 50 18Z" fill="url(#goldGrad)" />
                    <circle cx="50" cy="50" r="4" fill="#FFFFFF" filter="blur(0.4px)" />
                  </svg>

                  <!-- Shape 1: Tiny Soft Bokeh Bubble -->
                  <div
                    v-else
                    class="w-full h-full rounded-full filter blur-[0.8px] opacity-65"
                    :style="{ background: `radial-gradient(circle, rgba(255,255,255,0.95) 0%, ${activeColors.glowHalf} 45%, rgba(0,0,0,0) 80%)` }"
                  ></div>
                </template>
              </template>



              <!-- Snow Particles (Varied Symmetrical Crystals) -->
              <template v-if="star.type === 'snow'">
                <!-- Shape 0: Simple 4-pointed diamond sparkle crystal -->
                <svg
                  v-if="star.shapeIndex === 0"
                  viewBox="0 0 24 24"
                  class="w-full h-full pointer-events-none"
                  fill="none"
                  stroke="#FFFFFF"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z" fill="rgba(255, 255, 255, 0.25)" />
                </svg>

                <!-- Shape 1: Complex 8-pointed snowflake crystal -->
                <svg
                  v-else-if="star.shapeIndex === 1"
                  viewBox="0 0 24 24"
                  class="w-full h-full pointer-events-none"
                  fill="none"
                  stroke="#FFFFFF"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <line x1="12" y1="2" x2="12" y2="22"></line>
                  <line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line>
                  <line x1="4.93" y1="19.07" x2="19.07" y2="4.93"></line>
                  <polyline points="20 8 16 12 20 16"></polyline>
                  <polyline points="4 16 8 12 4 8"></polyline>
                  <polyline points="16 20 12 16 8 20"></polyline>
                  <polyline points="8 4 12 8 16 4"></polyline>
                </svg>

                <!-- Shape 2: Delicate 6-pointed wind crystal -->
                <svg
                  v-else-if="star.shapeIndex === 2"
                  viewBox="0 0 24 24"
                  class="w-full h-full pointer-events-none"
                  fill="none"
                  stroke="#FFFFFF"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="12" y1="2" x2="12" y2="22"></line>
                  <line x1="3.34" y1="7" x2="20.66" y2="17"></line>
                  <line x1="3.34" y1="17" x2="20.66" y2="7"></line>
                  <path d="M9 5l3-3 3 3" />
                  <path d="M9 19l3 3 3-3" />
                  <path d="M19 8.5l1.66 3.5-3.66.5" />
                  <path d="M5 8.5L3.34 12l3.66.5" />
                  <path d="M19 15.5l1.66-3.5-3.66-.5" />
                  <path d="M5 15.5L3.34 12l3.66-.5" />
                </svg>

                <!-- Shape 3: Geometric ice flower crystal -->
                <svg
                  v-else
                  viewBox="0 0 24 24"
                  class="w-full h-full pointer-events-none"
                  fill="none"
                  stroke="#FFFFFF"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="12" cy="12" r="3" />
                  <line x1="12" y1="2" x2="12" y2="9" />
                  <line x1="12" y1="15" x2="12" y2="22" />
                  <line x1="2" y1="12" x2="9" y2="12" />
                  <line x1="15" y1="12" x2="22" y2="12" />
                  <path d="M10 6l2-2 2 2" />
                  <path d="M10 18l2 2 2-2" />
                  <path d="M6 10l-2 2 2 2" />
                  <path d="M18 10l2 2-2 2" />
                </svg>
              </template>

            </div>
          </div>
        </ClientOnly>
      </div>
      <CircleSpinCharacter
        v-if="!worldTour"
        class="relative top-[45.5%] -translate-y-[50%]"
        :imageSrc="characterImageUrl"
        :raritySrc="raritySrc"
        :hideCharacterInfo="hideCharacterInfo"
        :charTitleImage="
          gacha?.spin_gacha_2_screen?.after_gacha_2_screen?.get_character_title_image
        "
        width="100%"
        height="100%"
      />

      <div
        v-if="
          settings?.flow?.screens?.spin_gacha_2_screen?.show_character_title && charName
        "
        class="absolute flex justify-center h-auto px-4 py-3 bg-white rounded-lg text-exd-gray-scorpion"
        :class="
          hideCharacterInfo
            ? 'sm:bottom-[17.5%] bottom-[17%]'
            : 'sm:bottom-[26.5%] bottom-[25.5%]'
        "
      >
        <p class="text-[15px] max-w-[300px] text-center">{{ charName }}</p>
      </div>
    </div>

    <div class="absolute bottom-0 w-full">
      <SolidButton
        :on-click="handleButton"
        :label="gacha?.spin_gacha_2_screen?.after_gacha_2_screen?.button_text"
        :bgColor="
          gacha?.spin_gacha_2_screen?.after_gacha_2_screen?.button_and_text_color
            ?.background
        "
        :textColor="
          gacha?.spin_gacha_2_screen?.after_gacha_2_screen?.button_and_text_color?.color
        "
        :disabled="disabledButton"
        has-bottom
      />
    </div>
  </div>

  <!-- :is-redirect="isRedirect" -->
  <ModalAfterSpin
    v-if="gacha?.after_gacha_screen?.option !== '3'"
    v-model:visible="hasModal"
    :is-redirect="false"
    :popup-button="popupButton"
    :popup-link="popupLink"
    :popup-description="popupDescription"
    :popup-image="popupImage"
    :point-category-is-fail="pointCategoryIsFail"
    @closeModalLogin="handleCloseModalLogin"
    @openModalLogin="handleOpenModalLogin"
  />

  <ModalLogin v-model="modalLogin" />

  <Dialog
    v-model:visible="isNotAllowed"
    modal
    class="!bg-white !w-11/12 !max-w-sm border border-exd-gray-44"
    :style="{
      background: settings?.global?.modal?.background_color,
    }"
  >
    <template #container>
      <img
        src="/images/close.svg"
        alt="close"
        width="30"
        height="30"
        preload
        class="absolute z-50 cursor-pointer right-1 top-1"
        @click="handleClose"
      />
      <div
        class="flex flex-col items-center justify-center w-full gap-4 px-6 py-6"
      >
        <IconsWarning
          class="w-10 h-10"
          :style="{ color: settings?.global?.icon_color?.background }"
        />
        <div class="w-10/12 text-center">
          <p
            class="font-bold text-exd-1424"
            :style="{
              color: settings?.global?.modal?.text_color,
            }"
          >
            {{ errorMessages }}
          </p>
        </div>
        <SolidButton label="ガチャTOP" :on-click="() => goTo('/dashboard')" />
      </div>
    </template>
  </Dialog>

  <Transition name="fade-slide" mode="out-in">
    <div
      v-if="opIntro"
      class="with-scroll fixed z-40 transform -translate-x-1/2 -translate-y-[78%] rounded-lg shadow w-[88.889vw] sm:w-[350px] bg-white/90 sm:bottom-[19.5%] bottom-[19%] left-1/2"
    >
      <div
        class="flex flex-col gap-2 p-5 max-h-[250px] overflow-y-auto scrollbar-thin scrollbar-thumb-exd-gray-scorpion scrollbar-track-transparent"
      >
        <div
          class="inline-flex justify-between w-full gap-5"
          v-if="!hideCharacterDetails"
        >
          <p class="w-full font-bold text-exd-1424 text-exd-gray-scorpion">
            {{ charName }}
          </p>
        </div>
        <div
          v-if="charCategory && !hideCharacterDetails"
          class="flex items-center gap-5 text-exd-1218"
        >
          <p
            class="border-[1px] min-w-[68px] border-exd-green text-exd-green rounded-[5px] px-2"
          >
            {{ $t('category') }}
          </p>
          <p class="text-exd-gray-scorpion">
            {{ charCategory }}
          </p>
        </div>

        <p
          class="font-medium text-exd-1424 text-exd-gray-scorpion text-word-wrap vhtml-desc"
          v-html="charDesc"
          v-if="!hideCharacterDetails"
        ></p>

        <div
          class="flex flex-col gap-2 py-4 text-exd-gray-scorpion text-exd-1424"
          v-if="!hideCharacterDetails"
        >
          <div class="max-w-full">
            <p v-if="star1" class="flex flex-row justify-between w-full">
              {{ star1Name }}
              <StarRating :value="star1" :show-value="false" />
            </p>
            <p v-if="star2" class="flex flex-row justify-between w-full">
              {{ star2Name }}<StarRating :value="star2" :show-value="false" />
            </p>
            <p v-if="star3" class="flex justify-between w-full">
              {{ star3Name }}
              <StarRating :value="star3" :show-value="false" />
            </p>
          </div>
        </div>

        <div v-if="!hideStoreDetails">
          <p class="w-full font-bold text-exd-1424 text-exd-gray-scorpion">
            {{ storeName }}
          </p>
          <p
            class="font-medium text-exd-1424 text-exd-gray-scorpion text-word-wrap vhtml-desc"
            v-html="storeDescription"
          ></p>
        </div>
      </div>
      <div
        class="absolute bottom-[-7px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-white/85"
      ></div>
    </div>
  </Transition>

  <AutoplayVideo
    v-if="playVideo"
    :trigger-play="playVideo"
    :src="gacha?.spin_gacha_2_screen?.gacha_2_video"
    :muted="isInstagram"
    @ended="handleGoToPoint"
  />
</template>

<script setup>
import { storeToRefs } from 'pinia'
import useGachaStore from '~/composables/useGachaStore'
import useRegister from '~/composables/useRegister'
import iconGift from '/icons/icon-gift.svg'
import { useI18n } from 'vue-i18n'
import charImg from '~/public/images/character.png'
import plusIcon from '~/assets/icons/plus.png'
import minusIcon from '~/assets/icons/minus.png'
import StarRating from '~/components/StarRating.vue'
import moment from 'moment'
import defaultEffectImg from '~/assets/images/effect.png'
import { resolveColors, hexToRgb, distance } from '~/utils/colorEffects'

definePageMeta({
  middleware: 'valid-password',
  layout: 'gacha-machine',
})

const route = useRoute()
const effectType = ref('') // 'stardust' (both), 'star' (only stars), 'dust' (only bokeh bubbles), 'winter_stardust' (Winter Stardust: star + dust + snow combined), 'snow' (only snow), or '' (none)
const effectColor = ref('') // 'gold', 'silver', 'red', 'blue', 'green', 'purple', or any hex code e.g. '#FF00FF'
const GACHA_TYPE = useState('GACHA_TYPE', () => null)
const gachaType = computed(() => {
  if (route.query?.gachaType === 'external' || GACHA_TYPE.value === 'external_prize') {
    return 'external'
  }
  return route.path.startsWith('/spin/prize/') ? 'external' : 'internal'
})
const settings = useState('settings')
const gachaSettings = computed(() =>
  gachaType.value === 'external' ? settings.value?.external_gacha : settings.value?.gacha
)
const gacha = computed(() => gachaSettings.value)

const introduceBgColor = computed(() => {
  const cmsColor = settings.value?.flow?.screens?.spin_gacha_2_screen?.display_character_introduction?.button_and_text_color?.background ||
    gacha.value?.spin_gacha_2_screen?.after_gacha_2_screen?.display_character_introduction?.button_and_text_color?.background ||
    settings.value?.flow?.screens?.spin_gacha_2_screen?.display_character_introduction?.background ||
    gacha.value?.spin_gacha_2_screen?.after_gacha_2_screen?.display_character_introduction?.background
  
  return cmsColor || customIntroBgColor.value || ''
})

const { setSourceFrom } = useRegister()

const opIntro = ref(false)

const hasModal = ref(false)
const errorMessages = ref('')
const modalLogin = ref(false)
const isNotAllowed = ref(false)
const isVisible = ref(false)
const isHiding = ref(false)

const hasNotif = computed(() => {
  return !!(gacha.value?.spin_gacha_2_screen?.after_gacha_2_screen?.popup_icon ||
    gacha.value?.spin_gacha_2_screen?.after_gacha_2_screen?.popup_text)
})

// Refs resolved in onMounted: useState → sessionStorage → local default
const showRewardAnimation = ref(0)
const effectImg = ref(defaultEffectImg)
const effectSaturation = ref(1.8)
const effectImgRef = ref(null)
const effectImageReady = ref(false)

const stars = ref([])


const activeColors = computed(() => resolveColors(effectColor.value))

const rayStyle = computed(() => {
  const rgb = hexToRgb(activeColors.value.primary)
  return {
    background: `repeating-conic-gradient(from 0deg, rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0) 0deg, rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.12) 12deg, rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0) 24deg)`
  }
})

watch(effectType, () => {
  stars.value = generateStars()
})

watch(effectColor, () => {
  stars.value = generateStars()
})

const tiltX = ref(0)
const tiltY = ref(0)
const isHovered = ref(false)
const mouseX = ref(50)
const mouseY = ref(50)
const scale = ref(1)

// Target variables for smooth interpolation (lerping)
let targetTiltX = 0
let targetTiltY = 0
let targetMouseX = 50
let targetMouseY = 50
let targetScale = 1
let isLoopActive = false
let animationFrameId = null

const startLoop = () => {
  if (isLoopActive) return
  isLoopActive = true
  requestAnimationFrame(tick)
}

const tick = () => {
  // Use a factor of 0.08 for smooth physical damping
  const factor = 0.08
  
  mouseX.value += (targetMouseX - mouseX.value) * factor
  mouseY.value += (targetMouseY - mouseY.value) * factor
  tiltX.value += (targetTiltX - tiltX.value) * factor
  tiltY.value += (targetTiltY - tiltY.value) * factor
  scale.value += (targetScale - scale.value) * factor
  
  const diffMouseX = Math.abs(targetMouseX - mouseX.value)
  const diffMouseY = Math.abs(targetMouseY - mouseY.value)
  const diffTiltX = Math.abs(targetTiltX - tiltX.value)
  const diffTiltY = Math.abs(targetTiltY - tiltY.value)
  const diffScale = Math.abs(targetScale - scale.value)
  
  if (diffMouseX < 0.01 && diffMouseY < 0.01 && diffTiltX < 0.01 && diffTiltY < 0.01 && diffScale < 0.001) {
    mouseX.value = targetMouseX
    mouseY.value = targetMouseY
    tiltX.value = targetTiltX
    tiltY.value = targetTiltY
    scale.value = targetScale
    isLoopActive = false
    animationFrameId = null
  } else {
    animationFrameId = requestAnimationFrame(tick)
  }
}

const handleMouseMove = (e) => {
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  
  targetMouseX = (x / rect.width) * 100
  targetMouseY = (y / rect.height) * 100
  
  const maxTilt = 15
  const centerX = rect.width / 2
  const centerY = rect.height / 2
  
  targetTiltY = ((x - centerX) / centerX) * maxTilt
  targetTiltX = -((y - centerY) / centerY) * maxTilt
  
  startLoop()
}

const handleMouseEnter = () => {
  isHovered.value = true
  targetScale = 1.05
  startLoop()
}

const handleMouseLeave = () => {
  isHovered.value = false
  targetMouseX = 50
  targetMouseY = 50
  targetTiltX = 0
  targetTiltY = 0
  targetScale = 1
  startLoop()
}

const handleTouchMove = (e) => {
  if (e.touches.length === 0) return
  const touch = e.touches[0]
  const el = e.currentTarget
  const rect = el.getBoundingClientRect()
  const x = touch.clientX - rect.left
  const y = touch.clientY - rect.top
  
  const constrainedX = Math.max(0, Math.min(x, rect.width))
  const constrainedY = Math.max(0, Math.min(y, rect.height))
  
  targetMouseX = (constrainedX / rect.width) * 100
  targetMouseY = (constrainedY / rect.height) * 100
  
  const maxTilt = 15
  const centerX = rect.width / 2
  const centerY = rect.height / 2
  
  targetTiltY = ((constrainedX - centerX) / centerX) * maxTilt
  targetTiltX = -((constrainedY - centerY) / centerY) * maxTilt
  
  startLoop()
}

const handleTouchStart = () => {
  isHovered.value = true
  targetScale = 1.05
  startLoop()
}

const handleTouchEnd = () => {
  isHovered.value = false
  targetMouseX = 50
  targetMouseY = 50
  targetTiltX = 0
  targetTiltY = 0
  targetScale = 1
  startLoop()
}

onBeforeUnmount(() => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
  }
})

const maskImageUrl = computed(() => {
  if (!characterImageUrl.value) return ''
  return characterImageUrl.value.includes('?') 
    ? `${characterImageUrl.value}&mask=1` 
    : `${characterImageUrl.value}?mask=1`
})

const getHoverGlitterCoords = (index) => {
  const randX = (Math.sin(index * 123.45) * 0.5 + 0.5) * 80 + 10 // 10% to 90%
  const randY = (Math.cos(index * 987.65) * 0.5 + 0.5) * 80 + 10 // 10% to 90%
  return { x: randX, y: randY }
}

const getHoverGlitterStyle = (index) => {
  const coords = getHoverGlitterCoords(index)
  const size = (Math.sin(index * 456.78) * 0.5 + 0.5) * 2.5 + 1.5 // 1.5px to 4.0px
  
  const delay = (Math.sin(index * 789.12) * 0.5 + 0.5) * 2 // 0s to 2s
  const duration = (Math.cos(index * 321.09) * 0.5 + 0.5) * 4 + 4 // 4s to 8s (slow rotation)
  
  let isStarShape = false
  if (effectType.value === 'star') {
    isStarShape = (index % 4 !== 0) // 75% stars
  } else if (effectType.value === 'dust') {
    isStarShape = false
  } else if (effectType.value === 'stardust' || effectType.value === 'winter_stardust') {
    isStarShape = (index % 2 === 0) // 50% stars, 50% round dots
  }
  
  const baseStyle = {
    left: `${coords.x}%`,
    top: `${coords.y}%`,
    width: `${size}px`,
    height: `${size}px`,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
    position: 'absolute',
    pointerEvents: 'none',
  }
  
  if (isStarShape) {
    return {
      ...baseStyle,
      width: `${size * 2.5}px`,
      height: `${size * 2.5}px`,
      transform: 'translate(-50%, -50%)',
      background: 'radial-gradient(circle, #FFFFFF 20%, rgba(255, 255, 255, 0.45) 60%, transparent 80%)',
      clipPath: 'polygon(50% 0%, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0% 50%, 40% 40%)',
    }
  } else {
    return {
      ...baseStyle,
      transform: 'translate(-50%, -50%)',
      borderRadius: '50%',
      background: 'radial-gradient(circle, #FFFFFF 30%, rgba(255, 255, 255, 0.35) 70%, transparent 100%)',
    }
  }
}

const getDynamicGlitterStyle = (index) => {
  const coords = getHoverGlitterCoords(index)
  
  // Calculate distance between particle coords and mouse coordinates in percentage
  const dx = coords.x - mouseX.value
  const dy = coords.y - mouseY.value
  const dist = Math.sqrt(dx * dx + dy * dy) // distance in percentage units (0 to 100)
  
  // Spotlight radius: 25% of the container size
  const maxDistance = 25
  
  let opacity = 0
  if (dist < maxDistance) {
    // Smooth transition from 100% opacity to 0% at the edge of the spotlight
    opacity = 0.85 * (1 - dist / maxDistance)
  }
  
  return {
    opacity: opacity,
    transition: 'opacity 0.2s ease-out'
  }
}

const circleStyle = computed(() => {
  return {
    transform: `translateY(-50%) perspective(1000px) rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg) scale(${scale.value})`,
    transition: 'none',
    transformStyle: 'preserve-3d'
  }
})

const holoStyle = computed(() => {
  if (!isHovered.value) return {}
  const rx = mouseX.value
  const ry = mouseY.value
  return {
    backgroundImage: `url('/images/sparkling.png'), linear-gradient(115deg, transparent ${rx - 50}%, rgba(255, 100, 100, 0.25) ${rx - 25}%, rgba(100, 255, 100, 0.25) ${rx}%, rgba(100, 100, 255, 0.25) ${rx + 25}%, transparent ${rx + 50}%)`,
    backgroundSize: 'cover, 200% 200%',
    backgroundPosition: `center, ${rx}% ${ry}%`,
    mixBlendMode: 'color-dodge',
    opacity: 0.7
  }
})

const shineStyle = computed(() => {
  if (!isHovered.value) return {}
  const rx = mouseX.value
  return {
    background: `linear-gradient(105deg, rgba(255,255,255,0) ${rx - 50}%, rgba(255,255,255,0.35) ${rx}%, rgba(255,255,255,0) ${rx + 50}%)`,
    opacity: 0.8
  }
})

const generateStars = () => {
  const list = []
  let id = 0
  const maxAttempts = 120

  const tryAddStar = (group, size, getCoords, minDist, forcedType = null) => {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      let type = forcedType
      if (!type) {
        if (effectType.value === 'snow') {
          type = 'snow'
        } else if (effectType.value === 'winter_stardust') {
          type = Math.random() < 0.33 ? 'snow' : (Math.random() > 0.5 ? 'dust' : 'star')
        } else if (effectType.value === 'dust') {
          type = 'dust'
        } else if (effectType.value === 'star') {
          type = 'star'
        } else {
          type = Math.random() > 0.5 ? 'dust' : 'star'
        }
      }

      let { x, y, angle, isOutside } = getCoords()
      
      // Override start coordinates for snow (random screen-wide spawn)
      if (type === 'snow-fg') {
        // Foreground snow particles spawn on the middle sides of the character (22% to 38%, or 62% to 78%)
        x = Math.random() < 0.5 ? 22 + Math.random() * 16 : 62 + Math.random() * 16
        y = 15 + Math.random() * 70
        isOutside = false
      }
      
      // Check distance to all already placed stars to avoid clumping (skip for sparks, snow, and snow-fg)
      let collision = false
      if (type !== 'snow' && type !== 'snow-fg') {
        for (const existing of list) {
          if (existing.type !== 'snow' && distance(x, y, existing.x, existing.y) < minDist) {
            collision = true
            break
          }
        }
      }
      
      if (!collision) {
        let duration = 0.8 + Math.random() * 1.2
        const delay = Math.random() * 1.5
        const rotation = Math.random() * 360
        
        let animationClass = 'animate-dust-float'
        let zIndex = 7
        let driftX = (Math.random() - 0.5) * 20
        let driftY = -(30 + Math.random() * 20)
        let driftRotate = 0
        
        let shapeIndex = 0
        let starColor = null
        let starGlow = null
        
        if (type === 'snow') {
          animationClass = 'animate-crystal-spin'
          zIndex = 4 // Render behind the character container (z-[15])
          driftX = 0
          driftY = 0
          driftRotate = 0
          // Slow spin cycle: 8.0s to 15.0s per rotation
          duration = 8.0 + ((id * 0.73) % 7.0)
          // 4 shapes: 0, 1, 2, or 3
          shapeIndex = id % 4
        } else if (type === 'snow-fg') {
          animationClass = 'animate-crystal-spin'
          zIndex = 16 // Render in front of the character container (z-[15])
          driftX = 0
          driftY = 0
          driftRotate = 0
          // Slightly faster/different cycle for foreground variety: 7.0s to 12.0s
          duration = 7.0 + ((id * 0.59) % 5.0)
          shapeIndex = id % 4
        } else if (effectType.value === 'winter_stardust') {
          // Winter Stardust mode: random mix of star sparkles and bokeh dust
          if (type === 'dust') {
            // --- Bokeh dust bubble ---
            const animDustOpts = ['animate-fore-sparkle', 'animate-twinkle-pulse']
            animationClass = animDustOpts[Math.floor(Math.random() * animDustOpts.length)]
            zIndex = 10
            driftX = (Math.random() - 0.5) * 18
            driftY = (Math.random() - 0.5) * 18
            driftRotate = 0
            shapeIndex = 0
            duration = 2.5 + Math.random() * 2.5
          } else {
            // --- Sparkle star ---
            const animStarOpts = ['animate-fore-sparkle', 'animate-twinkle-pulse', 'animate-fast-shimmer']
            animationClass = animStarOpts[Math.floor(Math.random() * animStarOpts.length)]
            zIndex = 12
            driftX = (Math.random() - 0.5) * 14
            driftY = (Math.random() - 0.5) * 14
            const rotateDir = Math.random() > 0.5 ? 1 : -1
            driftRotate = rotateDir * (10 + Math.random() * 20)
            shapeIndex = Math.floor(Math.random() * 2)
            duration = 1.8 + Math.random() * 2.2
          }
        } else if (group === 'large') {
          const animOptions = ['animate-fore-sparkle', 'animate-twinkle-pulse', 'animate-fast-shimmer']
          animationClass = animOptions[Math.floor(Math.random() * animOptions.length)]
          zIndex = 12
          driftX = (Math.random() - 0.5) * 12
          driftY = (Math.random() - 0.5) * 12
          const rotateDir = Math.random() > 0.5 ? 1 : -1
          driftRotate = rotateDir * (15 + Math.random() * 15)
          shapeIndex = Math.floor(Math.random() * 3)
          
          if (effectType.value === 'dust') {
            type = 'dust'
          } else if (effectType.value === 'star') {
            type = 'star'
          } else {
            type = Math.random() > 0.5 ? 'dust' : 'star'
          }
        } else if (group === 'medium') {
          const animOptions = ['animate-back-sparkle', 'animate-twinkle-pulse', 'animate-fast-shimmer', 'animate-slow-grow-fade']
          animationClass = animOptions[Math.floor(Math.random() * animOptions.length)]
          zIndex = 4
          driftX = (Math.random() - 0.5) * 6
          driftY = (Math.random() - 0.5) * 6
          
          if (effectType.value === 'star') {
            shapeIndex = Math.random() > 0.5 ? 0 : 2
            type = 'star'
          } else if (effectType.value === 'dust') {
            shapeIndex = 1
            type = 'dust'
          } else {
            type = Math.random() < 0.65 ? 'dust' : 'star'
            if (type === 'dust') {
              shapeIndex = 1
            } else {
              shapeIndex = Math.random() > 0.5 ? 0 : 2
            }
          }
        } else {
          animationClass = 'animate-dust-float'
          zIndex = 7
          driftX = (Math.random() - 0.5) * 8
          driftY = -(45 + Math.random() * 25)
          
          if (effectType.value === 'star') {
            shapeIndex = 0
            type = 'star'
          } else if (effectType.value === 'dust') {
            shapeIndex = 1
            type = 'dust'
          } else {
            type = Math.random() < 0.70 ? 'dust' : 'star'
            shapeIndex = type === 'dust' ? 1 : 0
          }
        }

        // Render on top of character card (z-15) if spawned inside card radius (skip for snow/snow-fg to keep character clear)
        if (type !== 'snow' && type !== 'snow-fg' && isOutside === false) {
          zIndex = 16
        }
        
        // For stardust/star/dust effects, force main diagonal (top-left & bottom-right) to be in foreground, and opposite diagonal to be in background
        if (['stardust', 'star', 'dust'].includes(effectType.value)) {
          const isMainDiagonal = (x <= 53 && y <= 53) || (x >= 47 && y >= 47)
          zIndex = isMainDiagonal ? 16 : 4
        }
        
        // Vary sizes between 0.4x and 1.2x (size range: 9px to 40px)
        const isSnowFlake = effectType.value === 'snow'
        const sizeMultiplier = isSnowFlake ? (0.4 + ((id * 0.17) % 0.8)) : 1
        const outerStyle = {
          left: `${x}%`,
          top: `${y}%`,
          width: `${size * sizeMultiplier}px`,
          height: `${size * sizeMultiplier}px`,
          transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
          zIndex,
          '--dest-x': `${x - 50}%`,
          '--dest-y': `${y - 50}%`,
          '--entrance-delay': `${Math.random() * 0.45}s`
        }

        const innerStyle = {
          width: '100%',
          height: '100%',
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
          '--drift-x': `${driftX}px`,
          '--drift-y': `${driftY}px`,
          '--drift-rotate': `${driftRotate ? `${driftRotate}deg` : '0deg'}`,
          '--drift-sign': driftX > 0 ? 1 : -1
        }

        // winter_stardust mode uses the same drift vars as stardust — no extra block needed
        
        list.push({
          id: id++,
          group,
          x,
          y,
          shapeIndex,
          type: type === 'snow-fg' ? 'snow' : type,
          animationClass,
          color: starColor,
          glow: starGlow,
          outerStyle,
          innerStyle
        })
        return true
      }
    }
    return false
  }

  const isWinterStardust = effectType.value === 'winter_stardust'
  const isSnow = effectType.value === 'snow'
  
  const getStratifiedSquareCoords = (index, count, halfWidth, maxInsideProb = 0.05) => {
    // Distribute stars along the 4 edges of the square
    let baseSide = 0
    let localOffsetRatio = 0 // ranges from 0 to 1 for that specific edge
    const sideRatio = index / count
    
    // For stardust/star/dust effects, skew placement: 70% main diagonal (TL/BR), 30% opposite diagonal (TR/BL)
    if (['stardust', 'star', 'dust'].includes(effectType.value)) {
      if (sideRatio < 0.35) { // 35% Top-Left diagonal
        if (sideRatio < 0.175) {
          baseSide = 2 // Left edge (top half)
          localOffsetRatio = (sideRatio / 0.175) * 0.5
        } else {
          baseSide = 0 // Top edge (left half)
          localOffsetRatio = ((sideRatio - 0.175) / 0.175) * 0.5
        }
      } else if (sideRatio < 0.70) { // 35% Bottom-Right diagonal
        if (sideRatio < 0.525) {
          baseSide = 3 // Right edge (bottom half)
          localOffsetRatio = 0.5 + ((sideRatio - 0.35) / 0.175) * 0.5
        } else {
          baseSide = 1 // Bottom edge (right half)
          localOffsetRatio = 0.5 + ((sideRatio - 0.525) / 0.175) * 0.5
        }
      } else if (sideRatio < 0.85) { // 15% Top-Right diagonal (thinner)
        if (sideRatio < 0.775) {
          baseSide = 0 // Top edge (right half)
          localOffsetRatio = 0.5 + ((sideRatio - 0.70) / 0.075) * 0.5
        } else {
          baseSide = 3 // Right edge (top half)
          localOffsetRatio = ((sideRatio - 0.775) / 0.075) * 0.5
        }
      } else { // 15% Bottom-Left diagonal (thinner)
        if (sideRatio < 0.925) {
          baseSide = 1 // Bottom edge (left half)
          localOffsetRatio = ((sideRatio - 0.85) / 0.075) * 0.5
        } else {
          baseSide = 2 // Left edge (bottom half)
          localOffsetRatio = 0.5 + ((sideRatio - 0.925) / 0.075) * 0.5
        }
      }
    } else {
      // Even 25% distribution on each edge
      baseSide = Math.floor(sideRatio * 4)
      localOffsetRatio = (sideRatio * 4) - baseSide
    }
    
    const baseOffset = (localOffsetRatio - 0.5) * 2 * halfWidth
    
    // 5% chance to spawn slightly inside the card border, 95% outside
    const isOutside = Math.random() > maxInsideProb
    const offset = isOutside 
      ? 2 + Math.random() * 26  // 2% to 28% outside the border (wider spread)
      : -Math.random() * 3  // up to -3% inside the border (only at the edges, never center)
      
    let x = 50
    let y = 50
    
    if (baseSide === 0) { // Top edge
      x = 50 + baseOffset
      y = 50 - halfWidth - offset
    } else if (baseSide === 1) { // Bottom edge
      x = 50 + baseOffset
      y = 50 + halfWidth + offset
    } else if (baseSide === 2) { // Left edge
      x = 50 - halfWidth - offset
      y = 50 + baseOffset
    } else { // Right edge
      x = 50 + halfWidth + offset
      y = 50 + baseOffset
    }
    
    // Add wider random jitter along the edge to look organic and less aligned
    const jitter = (Math.random() - 0.5) * 22
    if (baseSide === 0 || baseSide === 1) {
      x += jitter
    } else {
      y += jitter
    }
    
    const angle = Math.atan2(y - 50, x - 50) * 180 / Math.PI
    return { x, y, angle, isOutside }
  }

  const isStardust = ['stardust', 'star', 'dust'].includes(effectType.value)

  // 2. Large Stars (Size 22px-34px, halfWidth 31%, min distance 9.5%)
  const largeCount = isWinterStardust ? 12 : (isSnow ? 30 : (isStardust ? 24 : 10))
  const largeDist = isWinterStardust ? 7.5 : (isStardust ? 5.5 : 9.5)
  for (let i = 0; i < largeCount; i++) {
    tryAddStar('large', 22 + Math.random() * 12, () => {
      if (isSnow) {
        return getStratifiedSquareCoords(i, largeCount, 33, 0.18)
      }
      return getStratifiedSquareCoords(i, largeCount, 31, 0.05)
    }, largeDist)
  }

  // 3. Medium Stars (Size 12px-22px, halfWidth 32%, min distance 7%)
  const mediumCount = isWinterStardust ? 25 : (isSnow ? 55 : (isStardust ? 48 : 20))
  const mediumDist = isWinterStardust ? 5.5 : (isStardust ? 4.0 : 7)
  for (let i = 0; i < mediumCount; i++) {
    tryAddStar('medium', 12 + Math.random() * 10, () => {
      if (isSnow) {
        return getStratifiedSquareCoords(i, mediumCount, 33, 0.18)
      }
      return getStratifiedSquareCoords(i, mediumCount, 32, 0.05)
    }, mediumDist)
  }

  // 4. Tiny Dust Particles (Size 4px-10px, halfWidth 33%, min distance 4.5%)
  const tinyCount = isWinterStardust ? 45 : (isSnow ? 75 : (isStardust ? 65 : 35))
  const tinyDist = isWinterStardust ? 3.5 : (isStardust ? 2.2 : 4.5)
  for (let i = 0; i < tinyCount; i++) {
    tryAddStar('tiny', 4 + Math.random() * 6, () => {
      if (isSnow) {
        return getStratifiedSquareCoords(i, tinyCount, 33, 0.18)
      }
      return getStratifiedSquareCoords(i, tinyCount, 33, 0.05)
    }, tinyDist)
  }

  // 5. Extra random corners/side sparkles (focus on filling card corners/sides organically)
  const sideCount = isSnow ? 0 : (isStardust ? 14 : 8)
  for (let i = 0; i < sideCount; i++) {
    tryAddStar('medium', 10 + Math.random() * 8, () => {
      const isLeft = Math.random() > 0.5
      const angle = isLeft 
        ? 135 + Math.random() * 90  // Left side/corners (135 to 225 deg)
        : -45 + Math.random() * 90  // Right side/corners (-45 to 45 deg)
      
      const radius = 34 + Math.random() * 14
      const x = 50 + Math.cos(angle * Math.PI / 180) * radius
      const y = 50 + Math.sin(angle * Math.PI / 180) * radius
      const isOutside = true
      return { x, y, angle, isOutside }
    }, isStardust ? 3.5 : 6.0)
  }

  // 6. Foreground Snow Particles (overlapping on top of character, but away from center)
  if (isSnow || isWinterStardust) {
    const fgCount = isWinterStardust ? 2 : 5
    for (let i = 0; i < fgCount; i++) {
      tryAddStar('large', 20 + Math.random() * 10, () => ({ x: 50, y: 50, angle: 0, isOutside: false }), 0, 'snow-fg')
    }
    for (let i = 0; i < fgCount; i++) {
      tryAddStar('medium', 10 + Math.random() * 8, () => ({ x: 50, y: 50, angle: 0, isOutside: false }), 0, 'snow-fg')
    }
    for (let i = 0; i < fgCount; i++) {
      tryAddStar('tiny', 4 + Math.random() * 5, () => ({ x: 50, y: 50, angle: 0, isOutside: false }), 0, 'snow-fg')
    }
  }

  return list
}

const USER = useCookie('USER')
const TOKEN = useCookie('TOKEN')

const gachaStore = useGachaStore()
const {
  worldTour,
  customIntroBgColor,
  pointImageUrl,
  categoryImageUrl,
  pointName,
  hideCharacter,
  hideStoreDetail,
  isRedirect,
  popupLink,
  popupDescription,
  popupImage,
  pointCategoryIsFail,
  popupButton,

  characterImageUrl,
  charName,
  charDesc,
  raritySrc,
  charCategory,
  star1,
  star1Name,
  star2,
  star2Name,
  star3,
  star3Name,
  storeName,
  storeDescription,

  hideCharacterInfo,
  hideCharacterDetails,
  hideStoreDetails,
} = storeToRefs(gachaStore)

const disabledButton = ref(false)
const hasClicked = ref(false)

const playVideo = ref(false)
const isInstagram = ref(false)

const spinSlug = computed(() => {
  let slugRaw = route.params?.randomCode || route.params?.slug
  if (Array.isArray(slugRaw)) {
    slugRaw = slugRaw[0]
  }
  return slugRaw
})
const spinInterval = useState('spin_interval')

const handleClose = () => (isNotAllowed.value = false)
const handleShowDialog = () => (hasModal.value = true)
const handleCloseDialog = () => (hasModal.value = false)
const { encryptData, decryptData } = useEncryption()
const { t } = useI18n()

const handleCloseModalLogin = () => (modalLogin.value = false)
const handleOpenModalLogin = () => (modalLogin.value = true)

const handleButton = async () => {
  const showVideo =
    settings.value?.flow?.screens?.spin_gacha_2_screen?.show_spin_gacha_2_video
  const showPointScreen =
    settings.value?.flow?.screens?.spin_gacha_1_screen?.show_point_screen

  if (!hasClicked.value) {
    handleBtnIntroduce()
    return
  }

  if (showVideo && showPointScreen) {
    playVideo.value = true
    return
  }

  await handleGoToPoint()
}

const handleGoToPoint = async () => {
  const showPointScreen =
    settings.value?.flow?.screens?.spin_gacha_1_screen?.show_point_screen

  if (showPointScreen) {
    if (gachaType.value === 'external') {
      await navigateTo({
        path: `/spin/prize/point/${spinSlug.value}`,
        query: { ...route.query },
      })
    } else {
      await navigateTo(`/spin/point/${spinSlug.value}`)
    }
  } else {
    const afterGacha = gacha.value?.after_gacha_screen

    if (!TOKEN.value && !USER.value) {
      if (afterGacha?.option === '3') {
        modalLogin.value = true
      } else {
        handleShowDialog()
      }
    } else {
      await navigateTo('/dashboard')
    }
  }
}

const goTo = async (url) => {
  await navigateTo(url)
}

const handleBtnIntroduce = () => {
  hasClicked.value = true
  opIntro.value = !opIntro.value
}


const handleKeydown = (event) => {
  if (hasModal.value || modalLogin.value) return
  if (event.key === 'Enter') {
    handleButton()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)

  if (!import.meta.client) return

  // Resolve effect settings with priority:
  //   1. useState (set by spin page middleware on normal navigation flow)
  //   2. sessionStorage (persisted for refresh on character page)
  //   3. local default asset / 1.8 saturation
  const imgFromState = useState('effect_img').value
  const satFromState = useState('effect_saturation').value
  const showAnimFromState = useState('show_reward_animation').value
  const typeFromState = useState('effect_type').value
  const colorFromState = useState('effect_color').value

  showRewardAnimation.value =
    showAnimFromState ?? Number(sessionStorage.getItem('SHOW_REWARD_ANIMATION') || '0')

  let typeVal = typeFromState !== undefined && typeFromState !== null ? typeFromState : sessionStorage.getItem('EFFECT_TYPE')
  if (typeVal === 'fireworks') {
    typeVal = 'winter_stardust'
  }
  if (typeVal !== null) {
    effectType.value = typeVal === 'sparks' ? 'snow' : typeVal
  }

  const colorVal = colorFromState !== undefined && colorFromState !== null ? colorFromState : sessionStorage.getItem('EFFECT_COLOR')
  if (colorVal !== null) {
    effectColor.value = colorVal
  }

  // Generate stars once values are fully resolved
  stars.value = generateStars()

  effectImg.value =
    imgFromState ||
    sessionStorage.getItem('EFFECT_IMG') ||
    defaultEffectImg

  // API sends percentage (e.g. 180 = 180%), convert to CSS multiplier (÷ 100)
  // CSS saturate(1) = normal, saturate(1.8) = 180% vibrant
  const satVal = satFromState || Number(sessionStorage.getItem('EFFECT_SATURATION'))
  if (satVal) effectSaturation.value = satVal / 100

  // Decode after src is resolved in next tick to avoid "patah-patah" glitch
  nextTick(() => {
    if (effectImgRef.value) {
      effectImgRef.value
        .decode()
        .catch(() => {})
        .finally(() => {
          effectImageReady.value = true
        })
    } else {
      effectImageReady.value = true
    }
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})

onMounted(async () => {
  await gachaStore.loadGachaData(spinSlug.value, gachaType.value === 'external', route.query)

  if (!settings.value?.flow?.screens?.show_user_tap_screen) {
    disabledButton.value = true
  }

  if (import.meta.client) {
    isInstagram.value = /Instagram/i.test(navigator.userAgent || '')
  }
})
</script>

<style scoped>
::v-deep(.p-dialog-header) {
  display: none;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-100%);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideOut {
  from {
    opacity: 1;
    transform: translateY(0);
  }
  to {
    opacity: 0;
    transform: translateY(-100%);
  }
}

.notif {
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 5px 30px;
  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
  top: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.638);

  animation: slideIn 0.3s ease-out forwards;
}

.notif.hide {
  animation: slideOut 0.3s ease-in forwards;
}

@keyframes sparkle {
  0%,
  100% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
}

.animate-sparkling {
  opacity: 0.4;
  transform-box: fill-box;
  transform-origin: center center;
  animation: sparkle 1s infinite cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes shimmerEffect {
  0%, 100% {
    opacity: 0.45;
  }
  50% {
    opacity: 1;
  }
}

.animate-shimmer {
  animation: shimmerEffect 2.5s ease-in-out infinite;
}
.bg-rainbow {
  background: transparent
    linear-gradient(
      113deg,
      #f8e500 0%,
      #56f800 18%,
      #00e2eb 40%,
      #3984ea 67%,
      #db35db 84%,
      #aa00b1 100%
    )
    0% 0% no-repeat padding-box;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
  opacity: 1;
  transform: translate(-50%, -78%) scale(1);
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translate(-50%, -60%) scale(0.95);
}

.with-scroll {
  scrollbar-width: thin;
  scrollbar-color: #9a9a9a transparent; /* thumb dan track */
}

.energy-particle-container {
  position: absolute;
}

.animate-twinkle {
  animation: twinkle 2s ease-in-out infinite;
}

@keyframes twinkle {
  0%, 100% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
}

/* The black organic ink splash background */
.ink-splash-bg {
  position: absolute;
  inset: -45%; /* slightly larger than the container to create clear border contrast */
  background-color: #000000;
  opacity: 0.95;
  filter: drop-shadow(0 1px 2px rgba(0,0,0,0.85));
}

/* 4-pointed spiky background */
.ink-splash-4 {
  clip-path: polygon(50% 0%, 56% 44%, 100% 50%, 56% 56%, 50% 100%, 44% 56%, 0% 50%, 44% 44%);
}

/* 8-pointed spiky background */
.ink-splash-8 {
  clip-path: polygon(
    50% 0%, 55% 38%, 
    85% 15%, 62% 45%, 
    100% 50%, 62% 55%, 
    85% 85%, 55% 62%, 
    50% 100%, 45% 62%, 
    15% 85%, 38% 55%, 
    0% 50%, 38% 45%, 
    15% 15%, 45% 38%
  );
}

/* Glowing Blue Energy Orb Core (4-pointed star) */
.energy-orb-core-4 {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, #ffffff 0%, rgba(200, 240, 255, 0.95) 25%, rgba(41, 128, 185, 0.8) 60%, rgba(41, 128, 185, 0) 90%);
  clip-path: polygon(50% 0%, 57% 43%, 100% 50%, 57% 57%, 50% 100%, 43% 57%, 0% 50%, 43% 43%);
  filter: drop-shadow(0 0 3px rgba(52, 152, 219, 0.95)) drop-shadow(0 0 6px rgba(41, 128, 185, 0.6));
}

/* Glowing Blue Energy Orb Core (8-pointed star) */
.energy-orb-core-8 {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, #ffffff 0%, rgba(200, 240, 255, 0.95) 25%, rgba(41, 128, 185, 0.8) 60%, rgba(41, 128, 185, 0) 90%);
  clip-path: polygon(
    50% 0%, 55% 38%, 
    85% 15%, 62% 45%, 
    100% 50%, 62% 55%, 
    85% 85%, 55% 62%, 
    50% 100%, 45% 62%, 
    15% 85%, 38% 55%, 
    0% 50%, 38% 45%, 
    15% 15%, 45% 38%
  );
  filter: drop-shadow(0 0 2px rgba(52, 152, 219, 0.95)) drop-shadow(0 0 5px rgba(41, 128, 185, 0.6));
}

/* Fainter tiny cross spark */
.energy-orb-core-tiny {
  position: absolute;
  inset: 15%;
  background-color: #ffffff;
  clip-path: polygon(50% 0%, 56% 44%, 100% 50%, 56% 56%, 50% 100%, 44% 56%, 0% 50%, 44% 44%);
  filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.95)) drop-shadow(0 0 4px rgba(52, 152, 219, 0.6));
}

@keyframes spin-slow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin-slow {
  animation: spin-slow 8s linear infinite;
}

@keyframes pulse-slow {
  0%, 100% {
    transform: scale(0.85);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.1);
    opacity: 1;
  }
}

.animate-pulse-slow {
  animation: pulse-slow 3s ease-in-out infinite;
}

@keyframes goldSparkle {
  0%, 100% {
    opacity: 0;
    transform: scale(0.6) translate(0, 0) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.1) translate(var(--drift-x, 4px), var(--drift-y, -6px)) rotate(var(--drift-rotate, 15deg));
  }
}

.animate-gold-sparkle {
  animation: goldSparkle 2.5s ease-in-out infinite;
}

.gold-star-sparkle {
  filter: drop-shadow(0 0 2px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 5px rgba(255, 165, 0, 0.4));
}

@keyframes rotateRays {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-rays-rotate {
  animation: rotateRays 40s linear infinite;
}

.light-rays {
  background: repeating-conic-gradient(
    from 0deg,
    rgba(255, 215, 0, 0) 0deg,
    rgba(255, 215, 0, 0.12) 12deg,
    rgba(255, 215, 0, 0) 24deg
  );
}


/* Foreground Sparkles: Twinkle + Fast drift */
@keyframes foreSparkle {
  0%, 100% {
    opacity: 0;
    transform: scale(0.6) translate(0, 0) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.15) translate(var(--drift-x, -4px), var(--drift-y, 4px)) rotate(var(--drift-rotate, 15deg));
  }
}
.animate-fore-sparkle {
  animation: foreSparkle 1.8s ease-in-out infinite;
}

/* Background Sparkles: Twinkle + Slow drift + Blur */
@keyframes backSparkle {
  0%, 100% {
    opacity: 0;
    transform: scale(0.8) translate(0, 0);
  }
  50% {
    opacity: 0.6;
    transform: scale(1) translate(var(--drift-x, -2px), var(--drift-y, -2px));
  }
}
.animate-back-sparkle {
  animation: backSparkle 3.5s ease-in-out infinite;
}

/* Tiny Dust Particles: Slow floating upwards + Twinkle */
@keyframes floatDust {
  0% {
    opacity: 0;
    transform: translate(0, 0) scale(0.7);
  }
  30%, 70% {
    opacity: 0.55;
  }
  100% {
    opacity: 0;
    transform: translate(var(--drift-x, 10px), var(--drift-y, -40px)) scale(1.1);
  }
}
.animate-dust-float {
  animation: floatDust 4.5s ease-in-out infinite;
}

/* Staggered Flying-Burst Entrance Animation from behind Circle Center */
@keyframes starEntrance {
  0% {
    transform: translate(-50%, -50%) translate(calc(-1 * var(--dest-x)), calc(-1 * var(--dest-y))) scale(0);
    opacity: 0;
  }
  30% {
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) translate(0, 0) scale(1);
    opacity: 1;
  }
}

.animate-star-entrance {
  animation: starEntrance 1.4s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: var(--entrance-delay, 0s);
}

/* Twinkle & Pulse (Scale + Opacity) */
@keyframes twinklePulse {
  0%, 100% {
    opacity: 0.1;
    transform: scale(0.5) translate(0, 0) rotate(0deg);
  }
  50% {
    opacity: 1;
    transform: scale(1.2) translate(var(--drift-x, -3px), var(--drift-y, 3px)) rotate(var(--drift-rotate, 10deg));
  }
}
.animate-twinkle-pulse {
  animation: twinklePulse 2s ease-in-out infinite;
}

/* Fast Shimmer (Rapid blinking + subtle scale) */
@keyframes fastShimmer {
  0%, 100% {
    opacity: 0.2;
    transform: scale(0.8) translate(0, 0);
  }
  50% {
    opacity: 1;
    transform: scale(1.05) translate(var(--drift-x, 2px), var(--drift-y, -2px));
  }
}
.animate-fast-shimmer {
  animation: fastShimmer 1.1s ease-in-out infinite;
}

/* Slow Grow & Fade (Slow scale pulse + slow opacity) */
@keyframes slowGrowFade {
  0%, 100% {
    opacity: 0;
    transform: scale(0.4) translate(0, 0);
  }
  40%, 60% {
    opacity: 0.85;
  }
  50% {
    transform: scale(1.15) translate(var(--drift-x, -2px), var(--drift-y, 2px));
  }
}
.animate-slow-grow-fade {
  animation: slowGrowFade 3.2s ease-in-out infinite;
}

/* Waving Aurora Mesh Gradient Effect */
.aurora-container {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: radial-gradient(circle at bottom, rgba(10, 5, 30, 0.8) 0%, rgba(5, 2, 15, 0.95) 100%);
  filter: blur(12px);
  opacity: 0.85;
}

.aurora-curtain {
  position: absolute;
  bottom: -20px;
  width: 35%;
  height: 120%;
  filter: blur(10px);
  transform-origin: bottom center;
  mix-blend-mode: screen;
}

.curtain-1 {
  left: 5%;
  background: linear-gradient(to top, rgba(16, 185, 129, 0) 0%, rgba(16, 185, 129, 0.55) 40%, rgba(0, 243, 255, 0.3) 75%, rgba(255, 255, 255, 0) 100%);
  transform: skewX(-12deg);
  animation: swayCurtain1 10s ease-in-out infinite alternate;
}

.curtain-2 {
  left: 30%;
  background: linear-gradient(to top, rgba(168, 85, 247, 0) 0%, rgba(168, 85, 247, 0.5) 45%, rgba(59, 130, 246, 0.3) 80%, rgba(255, 255, 255, 0) 100%);
  transform: skewX(-15deg);
  animation: swayCurtain2 12s ease-in-out infinite alternate;
}

.curtain-3 {
  left: 55%;
  background: linear-gradient(to top, rgba(16, 185, 129, 0) 0%, rgba(16, 185, 129, 0.55) 40%, rgba(168, 85, 247, 0.3) 75%, rgba(255, 255, 255, 0) 100%);
  transform: skewX(-10deg);
  animation: swayCurtain3 9s ease-in-out infinite alternate;
}

.curtain-4 {
  left: 75%;
  background: linear-gradient(to top, rgba(0, 243, 255, 0) 0%, rgba(0, 243, 255, 0.45) 50%, rgba(59, 130, 246, 0.3) 80%, rgba(255, 255, 255, 0) 100%);
  transform: skewX(-18deg);
  animation: swayCurtain4 14s ease-in-out infinite alternate;
}

@keyframes swayCurtain1 {
  0% {
    transform: skewX(-12deg) scaleX(1);
    opacity: 0.65;
  }
  100% {
    transform: skewX(-4deg) scaleX(1.2);
    opacity: 0.95;
  }
}

@keyframes swayCurtain2 {
  0% {
    transform: skewX(-15deg) scaleX(1.1);
    opacity: 0.55;
  }
  100% {
    transform: skewX(-8deg) scaleX(0.9);
    opacity: 0.85;
  }
}

@keyframes swayCurtain3 {
  0% {
    transform: skewX(-10deg) scaleX(0.9);
    opacity: 0.75;
  }
  100% {
    transform: skewX(-16deg) scaleX(1.15);
    opacity: 0.95;
  }
}

@keyframes swayCurtain4 {
  0% {
    transform: skewX(-18deg) scaleX(1);
    opacity: 0.45;
  }
  100% {
    transform: skewX(-10deg) scaleX(1.3);
    opacity: 0.85;
  }
}

/* Flying Sparks (Thin Motion-Blurred Embers - Straight Line) */
@keyframes flySpark {
  0% {
    opacity: 0;
    transform: translate(0, 0) rotate(var(--drift-rotate, 0deg)) scaleY(0.3) scaleX(0.5);
  }
  15% {
    opacity: 1;
    transform: translate(calc(var(--drift-x) * 0.15), calc(var(--drift-y) * 0.15)) rotate(var(--drift-rotate, 0deg)) scaleY(1.2) scaleX(1);
  }
  100% {
    opacity: 0;
    transform: translate(var(--drift-x), var(--drift-y)) rotate(var(--drift-rotate, 0deg)) scaleY(0.2) scaleX(0.2);
  }
}

.animate-spark-fly {
  animation-name: flySpark;
  animation-timing-function: cubic-bezier(0.1, 0.8, 0.3, 1);
  animation-iteration-count: infinite;
}

/* Symmetrical Crystal Rotation and Glint Animation (Independent Inner Layer) */
@keyframes crystalSpinAndGlint {
  0% {
    transform: scale(0.9) rotate(0deg);
    filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.45));
    stroke: #FFFFFF;
    opacity: 0.5;
  }
  22% {
    filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.45));
    stroke: #FFFFFF;
    transform: scale(0.9) rotate(79.2deg);
    opacity: 0.5;
  }
  /* Specular Glint 1 at 90 degrees */
  25% {
    filter: drop-shadow(0 0 6px #FFFFFF) drop-shadow(0 0 15px #FFFFFF) drop-shadow(0 0 22px #FFFFFF);
    stroke: #E0F7FA;
    transform: scale(1.45) rotate(90deg);
    opacity: 0.95;
  }
  28% {
    filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.45));
    stroke: #FFFFFF;
    transform: scale(0.9) rotate(100.8deg);
    opacity: 0.5;
  }
  72% {
    filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.45));
    stroke: #FFFFFF;
    transform: scale(0.9) rotate(259.2deg);
    opacity: 0.5;
  }
  /* Specular Glint 2 at 270 degrees */
  75% {
    filter: drop-shadow(0 0 6px #FFFFFF) drop-shadow(0 0 15px #FFFFFF) drop-shadow(0 0 22px #FFFFFF);
    stroke: #E0F7FA;
    transform: scale(1.45) rotate(270deg);
    opacity: 0.95;
  }
  78% {
    filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.45));
    stroke: #FFFFFF;
    transform: scale(0.9) rotate(280.8deg);
    opacity: 0.5;
  }
  100% {
    transform: scale(0.9) rotate(360deg);
    filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.45));
    stroke: #FFFFFF;
    opacity: 0.5;
  }
}

.animate-crystal-spin {
  animation-name: crystalSpinAndGlint;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

/* Intense welding arc flash glow & flicker */
@keyframes weldingFlash {
  0%, 100% {
    opacity: 0.8;
    transform: scale(1);
    filter: blur(15px) drop-shadow(0 0 15px var(--glow-color, #FFF));
  }
  20% {
    opacity: 0.45;
    transform: scale(0.92);
    filter: blur(12px) drop-shadow(0 0 10px var(--glow-color, #FFF));
  }
  30% {
    opacity: 1;
    transform: scale(1.08);
    filter: blur(18px) drop-shadow(0 0 25px #FFF);
  }
  45% {
    opacity: 0.65;
    transform: scale(0.96);
  }
  60% {
    opacity: 0.95;
    transform: scale(1.04);
  }
  75% {
    opacity: 0.5;
    transform: scale(0.9);
  }
  85% {
    opacity: 1;
    transform: scale(1.1);
  }
}

/* Portal Swirling Cosmic Vortex Styles */
.portal-container {
  position: absolute;
  inset: 0;
  overflow: hidden;
  filter: blur(8px);
}
.portal-spiral {
  position: absolute;
  inset: -15%;
  background: conic-gradient(from 0deg, rgba(168, 85, 247, 0.35) 0%, rgba(59, 130, 246, 0.35) 25%, rgba(236, 72, 153, 0.35) 50%, rgba(168, 85, 247, 0.35) 100%);
  filter: blur(14px);
  animation: rotateRays 14s linear infinite;
}
.portal-glow {
  position: absolute;
  inset: 20%;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(0, 0, 0, 0) 70%);
  filter: blur(10px);
}

@keyframes portalOrbit {
  0% {
    transform: rotate(var(--portal-start-angle, 0deg)) translate(var(--portal-radius, 40%)) rotate(calc(-1 * var(--portal-start-angle, 0deg))) scale(0.35);
    opacity: 0;
  }
  15%, 85% {
    opacity: 0.9;
  }
  100% {
    transform: rotate(calc(var(--portal-start-angle, 0deg) + 360deg)) translate(var(--portal-radius, 40%)) rotate(calc(-1 * (var(--portal-start-angle, 0deg) + 360deg))) scale(1.05);
    opacity: 0;
  }
}
.animate-portal-orbit {
  animation: portalOrbit var(--portal-dur, 6s) linear infinite;
}


/* Underwater Floating Pearls with Wobble sway */
@keyframes pearlFloat {
  0% {
    transform: translate(0, 40px) scale(0.35);
    opacity: 0;
  }
  15% {
    opacity: 0.85;
  }
  25% {
    transform: translate(var(--bubble-wobble-x, 8px), calc(var(--drift-y) * 0.25)) scale(0.85);
  }
  50% {
    transform: translate(calc(var(--bubble-wobble-x, 8px) * -1.1), calc(var(--drift-y) * 0.5)) scale(1.05);
  }
  75% {
    transform: translate(calc(var(--bubble-wobble-x, 8px) * 0.8), calc(var(--drift-y) * 0.75)) scale(0.95);
  }
  90% {
    opacity: 0.85;
  }
  100% {
    transform: translate(0, var(--drift-y)) scale(1.25);
    opacity: 0;
  }
}
.animate-pearl-float {
  animation: pearlFloat var(--bubble-dur, 4.5s) ease-in-out infinite;
}

/* Lightning Arc Crackles */
.lightning-branch {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transform: rotate(var(--lightning-rot, 0deg));
  animation: lightningFlash 3s ease-in-out infinite;
  animation-delay: var(--lightning-delay, 0s);
}

@keyframes lightningFlash {
  0%, 88%, 91%, 95%, 98%, 100% {
    opacity: 0;
    transform: scale(0.95) rotate(var(--lightning-rot, 0deg));
  }
  89%, 93%, 97% {
    opacity: 0.85;
    transform: scale(1.03) rotate(var(--lightning-rot, 0deg));
  }
}

/* Hover Glitter / Dust Particles (twinkles in place to form texture) */
@keyframes hoverGlitter {
  0% {
    transform: translate(-50%, -50%) scale(1.0) rotate(0deg);
    filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.45));
  }
  100% {
    transform: translate(-50%, -50%) scale(1.0) rotate(360deg);
    filter: drop-shadow(0 0 2px rgba(255, 255, 255, 0.45));
  }
}

.animate-hover-glitter {
  animation-name: hoverGlitter;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}
</style>
