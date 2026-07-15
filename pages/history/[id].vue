<template>
  <HeaderBar hasBack>
    <p
      style="text-shadow: 0 3px 3px rgba(0, 0, 0, 0.16)"
      class="text-exd-gray-scorpion font-bold text-exd-1824.52"
    >
      {{ historyData?.page_title }}
    </p>
  </HeaderBar>
  <div class="flex flex-col gap-3 px-8 pt-32 text-black">
    <div class="max-w-sm bg-white rounded-lg shadow relative">
      <div class="w-full relative">
        <!-- Shared SVG Gradient Definition -->
        <svg style="width:0; height:0; position:absolute;" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id="goldGradHistory" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#FFFFFF" />
              <stop offset="25%" :stop-color="activeColors.light" />
              <stop offset="70%" :stop-color="activeColors.primary" />
              <stop offset="100%" :stop-color="activeColors.secondary" />
            </radialGradient>
          </defs>
        </svg>

        <!-- Outside Sparkles (rendered outside overflow-hidden, floats around card) -->
        <ClientOnly v-if="showRewardAnimation && ['star', 'dust', 'stardust', 'winter_stardust', 'snow'].includes(effectType)">
          <div
            v-for="star in stars.filter(s => s.isOutside)"
            :key="'out-' + star.id"
            class="absolute pointer-events-none"
            :class="star.group === 'tiny' ? '' : 'animate-star-entrance'"
            :style="star.outerStyle"
          >
            <!-- Background Radial Glow behind each star -->
            <div class="absolute inset-[-40%] rounded-full filter blur-[2.5px] opacity-90 z-[-1]" :style="{ background: `radial-gradient(circle, ${star.glow || activeColors.glow} 0%, rgba(0,0,0,0) 70%)` }"></div>

            <div :style="star.innerStyle" :class="star.animationClass">
              <!-- Focus Star: Large Composite Shapes -->
              <template v-if="['star', 'dust'].includes(star.type)">
                <template v-if="star.group === 'large'">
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
                      <path d="M 50 0 C 50 30, 55 32, 68 32 C 55 32, 50 45, 100 50 C 50 55, 55 68, 68 68 C 55 68, 50 100, 50 100 C 50 70, 45 68, 32 68 C 45 68, 50 55, 0 50 C 50 45, 45 32, 32 32 C 45 32, 50 30, 50 0 Z" fill="url(#goldGradHistory)" />
                      <circle cx="50" cy="50" r="6" fill="#FFFFFF" filter="blur(0.6px)" />
                    </svg>
                  </template>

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
                      <path d="M50 0C50 48.2 48.2 49.2 0 50C48.2 50.8 50 51.8 50 100C50 51.8 51.8 50.8 100 50C51.8 49.2 50 48.2 50 0Z" fill="url(#goldGradHistory)" />
                      <circle cx="50" cy="50" r="6" fill="#FFFFFF" filter="blur(0.6px)" />
                    </svg>
                  </template>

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
                      <path d="M50 12C50 43.6 48.6 44.4 12 45C48.6 45.6 50 46.4 50 82C50 46.4 51.4 45.6 88 45C51.4 44.4 50 43.6 50 12Z" fill="url(#goldGradHistory)" />
                      <circle cx="50" cy="45" r="5" fill="#FFFFFF" filter="blur(0.5px)" />
                      <path d="M80 18C80 30 79.4 30.4 66 31C79.4 31.6 80 32 80 44C80 32 80.6 31.6 94 31C80.6 30.4 80 30 80 18Z" fill="url(#goldGradHistory)" opacity="0.8" />
                      <circle cx="80" cy="31" r="2" fill="#FFFFFF" filter="blur(0.2px)" />
                      <path d="M22 58C22 68 21.5 68.3 10 69C21.5 69.7 22 70 22 80C22 70 22.5 69.7 34 69C22.5 68.3 22 68 22 58Z" fill="url(#goldGradHistory)" opacity="0.8" />
                      <circle cx="22" cy="69" r="1.5" fill="#FFFFFF" filter="blur(0.2px)" />
                    </svg>
                  </template>
                </template>

                <template v-else-if="star.group === 'medium'">
                  <svg
                    v-if="star.shapeIndex === 0"
                    viewBox="0 0 100 100"
                    class="w-full h-full gold-star-sparkle filter blur-[0.8px]"
                  >
                    <path d="M50 0C50 46 46 49.2 0 50C46 50.8 50 54 50 100C50 54 54 50.8 100 50C54 49.2 50 46 50 0Z" fill="url(#goldGradHistory)" />
                    <circle cx="50" cy="50" r="5" fill="#FFFFFF" filter="blur(0.5px)" />
                  </svg>

                  <div
                    v-else-if="star.shapeIndex === 1"
                    class="w-full h-full rounded-full filter blur-[1.5px] opacity-75"
                    :style="{ background: `radial-gradient(circle, rgba(255,255,255,0.95) 0%, ${activeColors.glowHalf} 40%, rgba(0,0,0,0) 80%)` }"
                  ></div>

                  <svg
                    v-else
                    viewBox="0 0 100 100"
                    class="w-full h-full gold-star-sparkle filter blur-[0.8px]"
                  >
                    <path d="M 50 0 C 50 30, 55 32, 68 32 C 55 32, 50 45, 100 50 C 50 55, 55 68, 68 68 C 55 68, 50 100, 50 100 C 50 70, 45 68, 32 68 C 45 68, 50 55, 0 50 C 50 45, 45 32, 32 32 C 45 32, 50 30, 50 0 Z" fill="url(#goldGradHistory)" />
                    <circle cx="50" cy="50" r="5" fill="#FFFFFF" filter="blur(0.5px)" />
                  </svg>
                </template>

                <template v-else>
                  <svg
                    v-if="star.shapeIndex === 0"
                    viewBox="0 0 100 100"
                    class="w-full h-full gold-star-sparkle filter blur-[0.4px]"
                  >
                    <path d="M50 18C50 46.5 46.5 49.2 10 50C46.5 50.8 50 53.5 50 82C50 53.5 53.5 50.8 90 50C53.5 49.2 50 46.5 50 18Z" fill="url(#goldGradHistory)" />
                    <circle cx="50" cy="50" r="4" fill="#FFFFFF" filter="blur(0.4px)" />
                  </svg>

                  <div
                    v-else
                    class="w-full h-full rounded-full filter blur-[0.8px] opacity-65"
                    :style="{ background: `radial-gradient(circle, rgba(255,255,255,0.95) 0%, ${activeColors.glowHalf} 45%, rgba(0,0,0,0) 80%)` }"
                  ></div>
                </template>
              </template>

              <!-- Snow Particles -->
              <template v-if="star.type === 'snow'">
                <svg
                  v-if="star.shapeIndex === 0"
                  viewBox="0 0 24 24"
                  class="w-full h-full pointer-events-none snow-crystal-sparkle"
                  fill="none"
                  stroke="#FFFFFF"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z" fill="rgba(255, 255, 255, 0.25)" />
                </svg>

                <svg
                  v-else-if="star.shapeIndex === 1"
                  viewBox="0 0 24 24"
                  class="w-full h-full pointer-events-none snow-crystal-sparkle"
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

                <svg
                  v-else-if="star.shapeIndex === 2"
                  viewBox="0 0 24 24"
                  class="w-full h-full pointer-events-none snow-crystal-sparkle"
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

                <svg
                  v-else
                  viewBox="0 0 24 24"
                  class="w-full h-full pointer-events-none snow-crystal-sparkle"
                  fill="none"
                  stroke="#FFFFFF"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="12" cy="12" r="3" />
                  <line x1="12" y1="2" x2="9" y2="12" />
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

        <!-- Card Image Crop Container (overflow-hidden to clip inside sparkles) -->
        <div class="w-full overflow-hidden rounded-t-lg relative">
          <Skeleton v-if="isFetching" class="!w-full !h-full"></Skeleton>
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
              <ClientOnly v-if="showRewardAnimation && ['star', 'dust', 'stardust', 'winter_stardust', 'snow'].includes(effectType)">
                <div
                  v-for="star in stars.filter(s => !s.isOutside)"
                  :key="'in-' + star.id"
                  class="absolute pointer-events-none"
                  :class="star.group === 'tiny' ? '' : 'animate-star-entrance'"
                  :style="star.outerStyle"
                >
                  <!-- Background Radial Glow behind each star -->
                  <div class="absolute inset-[-40%] rounded-full filter blur-[2.5px] opacity-90 z-[-1]" :style="{ background: `radial-gradient(circle, ${star.glow || activeColors.glow} 0%, rgba(0,0,0,0) 70%)` }"></div>

                  <div :style="star.innerStyle" :class="star.animationClass">
                    <!-- Focus Star: Large Composite Shapes -->
                    <template v-if="['star', 'dust'].includes(star.type)">
                      <template v-if="star.group === 'large'">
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
                            <path d="M 50 0 C 50 30, 55 32, 68 32 C 55 32, 50 45, 100 50 C 50 55, 55 68, 68 68 C 55 68, 50 100, 50 100 C 50 70, 45 68, 32 68 C 45 68, 50 55, 0 50 C 50 45, 45 32, 32 32 C 45 32, 50 30, 50 0 Z" fill="url(#goldGradHistory)" />
                            <circle cx="50" cy="50" r="6" fill="#FFFFFF" filter="blur(0.6px)" />
                          </svg>
                        </template>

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
                            <path d="M50 0C50 48.2 48.2 49.2 0 50C48.2 50.8 50 51.8 50 100C50 51.8 51.8 50.8 100 50C51.8 49.2 50 48.2 50 0Z" fill="url(#goldGradHistory)" />
                            <circle cx="50" cy="50" r="6" fill="#FFFFFF" filter="blur(0.6px)" />
                          </svg>
                        </template>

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
                            <path d="M50 12C50 43.6 48.6 44.4 12 45C48.6 45.6 50 46.4 50 82C50 46.4 51.4 45.6 88 45C51.4 44.4 50 43.6 50 12Z" fill="url(#goldGradHistory)" />
                            <circle cx="50" cy="45" r="5" fill="#FFFFFF" filter="blur(0.5px)" />
                            <path d="M80 18C80 30 79.4 30.4 66 31C79.4 31.6 80 32 80 44C80 32 80.6 31.6 94 31C80.6 30.4 80 30 80 18Z" fill="url(#goldGradHistory)" opacity="0.8" />
                            <circle cx="80" cy="31" r="2" fill="#FFFFFF" filter="blur(0.2px)" />
                            <path d="M22 58C22 68 21.5 68.3 10 69C21.5 69.7 22 70 22 80C22 70 22.5 69.7 34 69C22.5 68.3 22 68 22 58Z" fill="url(#goldGradHistory)" opacity="0.8" />
                            <circle cx="22" cy="69" r="1.5" fill="#FFFFFF" filter="blur(0.2px)" />
                          </svg>
                        </template>
                      </template>

                      <template v-else-if="star.group === 'medium'">
                        <svg
                          v-if="star.shapeIndex === 0"
                          viewBox="0 0 100 100"
                          class="w-full h-full gold-star-sparkle filter blur-[0.8px]"
                        >
                          <path d="M50 0C50 46 46 49.2 0 50C46 50.8 50 54 50 100C50 54 54 50.8 100 50C54 49.2 50 46 50 0Z" fill="url(#goldGradHistory)" />
                          <circle cx="50" cy="50" r="5" fill="#FFFFFF" filter="blur(0.5px)" />
                        </svg>

                        <div
                          v-else-if="star.shapeIndex === 1"
                          class="w-full h-full rounded-full filter blur-[1.5px] opacity-75"
                          :style="{ background: `radial-gradient(circle, rgba(255,255,255,0.95) 0%, ${activeColors.glowHalf} 40%, rgba(0,0,0,0) 80%)` }"
                        ></div>

                        <svg
                          v-else
                          viewBox="0 0 100 100"
                          class="w-full h-full gold-star-sparkle filter blur-[0.8px]"
                        >
                          <path d="M 50 0 C 50 30, 55 32, 68 32 C 55 32, 50 45, 100 50 C 50 55, 55 68, 68 68 C 55 68, 50 100, 50 100 C 50 70, 45 68, 32 68 C 45 68, 50 55, 0 50 C 50 45, 45 32, 32 32 C 45 32, 50 30, 50 0 Z" fill="url(#goldGradHistory)" />
                          <circle cx="50" cy="50" r="5" fill="#FFFFFF" filter="blur(0.5px)" />
                        </svg>
                      </template>

                      <template v-else>
                        <svg
                          v-if="star.shapeIndex === 0"
                          viewBox="0 0 100 100"
                          class="w-full h-full gold-star-sparkle filter blur-[0.4px]"
                        >
                          <path d="M50 18C50 46.5 46.5 49.2 10 50C46.5 50.8 50 53.5 50 82C50 53.5 53.5 50.8 90 50C53.5 49.2 50 46.5 50 18Z" fill="url(#goldGradHistory)" />
                          <circle cx="50" cy="50" r="4" fill="#FFFFFF" filter="blur(0.4px)" />
                        </svg>

                        <div
                          v-else
                          class="w-full h-full rounded-full filter blur-[0.8px] opacity-65"
                          :style="{ background: `radial-gradient(circle, rgba(255,255,255,0.95) 0%, ${activeColors.glowHalf} 45%, rgba(0,0,0,0) 80%)` }"
                        ></div>
                      </template>
                    </template>

                    <!-- Snow Particles -->
                    <template v-if="star.type === 'snow'">
                      <svg
                        v-if="star.shapeIndex === 0"
                        viewBox="0 0 24 24"
                        class="w-full h-full pointer-events-none snow-crystal-sparkle"
                        fill="none"
                        stroke="#FFFFFF"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z" fill="rgba(255, 255, 255, 0.25)" />
                      </svg>

                      <svg
                        v-else-if="star.shapeIndex === 1"
                        viewBox="0 0 24 24"
                        class="w-full h-full pointer-events-none snow-crystal-sparkle"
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

                      <svg
                        v-else-if="star.shapeIndex === 2"
                        viewBox="0 0 24 24"
                        class="w-full h-full pointer-events-none snow-crystal-sparkle"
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

                      <svg
                        v-else
                        viewBox="0 0 24 24"
                        class="w-full h-full pointer-events-none snow-crystal-sparkle"
                        fill="none"
                        stroke="#FFFFFF"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <circle cx="12" cy="12" r="3" />
                        <line x1="12" y1="2" x2="9" y2="12" />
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
          </template>
        </div>
      </div>
      <div class="flex flex-col gap-2 p-5">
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
            v-if="bannerList.length > 1"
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
          class="cursor-pointer size-5"
          @click="share('line')"
          preload
        />
        <img
          :src="x"
          alt="x"
          class="cursor-pointer size-5"
          @click="share('x')"
          preload
        />
        <img
          :src="facebook"
          alt="facebook"
          class="cursor-pointer size-5"
          @click="share('facebook')"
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
</template>

<script setup>
import { resolveColors, hexToRgb, distance } from '~/utils/colorEffects'
import duck from '~/assets/images/duck.svg'
import download from '~/assets/images/download.svg'
import facebook from '~/assets/images/facebook.svg'
import check from '~/assets/images/check.svg'
import line from '~/assets/images/line.svg'
import x from '~/assets/images/x.svg'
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
  stars.value = generateStars()
})

watch(effectColor, () => {
  stars.value = generateStars()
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
      
      if (type === 'snow-fg') {
        x = Math.random() < 0.5 ? 22 + Math.random() * 16 : 62 + Math.random() * 16
        y = 15 + Math.random() * 70
        isOutside = false
      }
      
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
          zIndex = 4
          driftX = 0
          driftY = 0
          driftRotate = 0
          duration = 8.0 + ((id * 0.73) % 7.0)
          shapeIndex = id % 4
        } else if (type === 'snow-fg') {
          animationClass = 'animate-crystal-spin'
          zIndex = 16
          driftX = 0
          driftY = 0
          driftRotate = 0
          duration = 7.0 + ((id * 0.59) % 5.0)
          shapeIndex = id % 4
        } else if (effectType.value === 'winter_stardust') {
          if (type === 'dust') {
            const animDustOpts = ['animate-fore-sparkle', 'animate-twinkle-pulse']
            animationClass = animDustOpts[Math.floor(Math.random() * animDustOpts.length)]
            zIndex = 10
            driftX = (Math.random() - 0.5) * 18
            driftY = (Math.random() - 0.5) * 18
            driftRotate = 0
            shapeIndex = 0
            duration = 2.5 + Math.random() * 2.5
          } else {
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

        if (type !== 'snow' && type !== 'snow-fg' && isOutside === false) {
          zIndex = 16
        }
        
        if (['stardust', 'star', 'dust'].includes(effectType.value)) {
          const isMainDiagonal = (x <= 53 && y <= 53) || (x >= 47 && y >= 47)
          zIndex = isMainDiagonal ? 16 : 4
        }
        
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
    let baseSide = 0
    let localOffsetRatio = 0
    const sideRatio = index / count
    
    if (['stardust', 'star', 'dust'].includes(effectType.value)) {
      if (sideRatio < 0.35) {
        if (sideRatio < 0.175) {
          baseSide = 2
          localOffsetRatio = (sideRatio / 0.175) * 0.5
        } else {
          baseSide = 0
          localOffsetRatio = ((sideRatio - 0.175) / 0.175) * 0.5
        }
      } else if (sideRatio < 0.70) {
        if (sideRatio < 0.525) {
          baseSide = 3
          localOffsetRatio = 0.5 + ((sideRatio - 0.35) / 0.175) * 0.5
        } else {
          baseSide = 1
          localOffsetRatio = 0.5 + ((sideRatio - 0.525) / 0.175) * 0.5
        }
      } else if (sideRatio < 0.85) {
        if (sideRatio < 0.775) {
          baseSide = 0
          localOffsetRatio = 0.5 + ((sideRatio - 0.70) / 0.075) * 0.5
        } else {
          baseSide = 3
          localOffsetRatio = ((sideRatio - 0.775) / 0.075) * 0.5
        }
      } else {
        if (sideRatio < 0.925) {
          baseSide = 1
          localOffsetRatio = ((sideRatio - 0.85) / 0.075) * 0.5
        } else {
          baseSide = 2
          localOffsetRatio = 0.5 + ((sideRatio - 0.925) / 0.075) * 0.5
        }
      }
    } else {
      baseSide = Math.floor(sideRatio * 4)
      localOffsetRatio = (sideRatio * 4) - baseSide
    }
    
    const baseOffset = (localOffsetRatio - 0.5) * 2 * halfWidth
    
    const isOutside = Math.random() > maxInsideProb
    const offset = isOutside 
      ? 2 + Math.random() * 26
      : -Math.random() * 3
      
    let x = 50
    let y = 50
    
    if (baseSide === 0) {
      x = 50 + baseOffset
      y = 50 - halfWidth - offset
    } else if (baseSide === 1) {
      x = 50 + baseOffset
      y = 50 + halfWidth + offset
    } else if (baseSide === 2) {
      x = 50 - halfWidth - offset
      y = 50 + baseOffset
    } else {
      x = 50 + halfWidth + offset
      y = 50 + baseOffset
    }
    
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

  const sideCount = isSnow ? 0 : (isStardust ? 14 : 8)
  for (let i = 0; i < sideCount; i++) {
    tryAddStar('medium', 10 + Math.random() * 8, () => {
      const isLeft = Math.random() > 0.5
      const angle = isLeft 
        ? 135 + Math.random() * 90
        : -45 + Math.random() * 90
      
      const radius = 34 + Math.random() * 14
      const x = 50 + Math.cos(angle * Math.PI / 180) * radius
      const y = 50 + Math.sin(angle * Math.PI / 180) * radius
      const isOutside = true
      return { x, y, angle, isOutside }
    }, isStardust ? 3.5 : 6.0)
  }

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
  window.open(url, '_blank')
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
    stars.value = generateStars()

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
  const title = settings.value?.global?.ogp?.title || process.env.META_TITLE
  const description =
    stripHtml(settings.value?.global?.ogp?.description) ||
    process.env.META_DESCRIPTION
  const image = settings.value?.global?.ogp?.image || process.env.META_IMAGE

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogImage: image,
    ogUrl: url || process.env.META_URL,
    ogType: 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  })
}

const share = (type) => {
  switch (type) {
    case 'image':
      downloadImage()
      break
    case 'facebook':
      shareToFacebook()
      break
    case 'x':
      shareToX()
      break
    case 'line':
      shareToLine()
      break

    default:
      break
  }
}

const generateUrlToShare = () => {
  const formatQuote = stripHtml(quote.value)

  try {
    const characterId = historyDetailData.value?.character_id || 'unknown'
    const locationId = historyDetailData.value?.location_id || 'unknown'
    const baseUrl = url || window.location.origin

    const shareUrl = `${baseUrl}/share/${characterId}/${locationId}?t=${Date.now()}`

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

const shareToFacebook = () => {
  try {
    const { url } = generateUrlToShare()
    if (!url) return console.warn('No URL to share')

    const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      url
    )}`
    window.open(shareUrl, '_blank')
  } catch (error) {
    console.error('Error sharing to Facebook:', error)
  }
}

const shareToX = () => {
  try {
    const { quote, url } = generateUrlToShare()
    const message = `${quote}\n${url}`

    if (!message.trim()) return console.warn('No message to share')

    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      message
    )}`
    window.open(shareUrl, '_blank')
  } catch (error) {
    console.error('Error sharing to X:', error)
  }
}

const shareToLine = () => {
  try {
    const objectToShare = generateUrlToShare()
    const message = objectToShare?.quote ?? ''
    const url = objectToShare?.url ?? ''

    if (!message && !url) {
      console.warn('No message or URL to share')
      return
    }

    const combinedText = `${message}\n${url}`

    const shareUrl = `https://line.me/R/msg/text?${encodeURIComponent(
      combinedText
    )}`
    window.open(shareUrl, '_blank')
  } catch (error) {
    console.error('Error sharing to LINE:', error)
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


.gold-star-sparkle {
  filter: drop-shadow(0 0 3px #FFFFFF) drop-shadow(0 0 7px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 12px rgba(255, 255, 255, 0.6));
  overflow: visible !important;
}

.snow-crystal-sparkle {
  filter: drop-shadow(0 0 3px #FFFFFF) drop-shadow(0 0 7px rgba(255, 255, 255, 0.9)) drop-shadow(0 0 12px rgba(255, 255, 255, 0.6));
  overflow: visible !important;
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

/* Symmetrical spin for snow crystal shapes */
@keyframes crystalSpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.animate-crystal-spin {
  animation: crystalSpin 10s linear infinite;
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
