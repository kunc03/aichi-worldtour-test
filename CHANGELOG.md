# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.5.2] - 2026-07-25

### Performance
- Optimized splash screen cache loading and `useFetchApi` 401 response handling to reduce initial load delay and prevent redundant error triggers.

### Fixed
- Improved Facebook share functionality on history detail page with iOS native share sheet integration (`navigator.share`) and Android direct window navigation (#27).
- Prevented unauthorized 401 redirect during user login process (`ModalAfterSpin.vue`, `useFetchApi.ts`).
- Saved `SPIN_TYPE` state into `sessionStorage` during splash screen, login, and registration flows to prevent state loss across user navigation.
- Corrected `eligibilityMessageType3` localized wording across all 6 supported locales (`en`, `id`, `ja`, `ko`, `zh-CN`, `zh-TW`).
- Enhanced Open Graph metadata (`og:site_name`), title, description, and dynamic favicon caching (`share/[charId]/[spotId].vue`).

## [1.5.1] - 2026-07-25

### Fixed
- Improved Facebook share URL generation with `APP_URL` config support, proper protocol handling, and reliable fallback IDs (#26).
- Updated Open Graph image dimensions (1200x630) and default share URL link on the character share page (#26).
- Adjusted `CardSparkles` particle distribution and edge positioning to avoid overlaying character images and text descriptions.
- Fixed loading indicator text and button label displays on prize detail and prize-by-level pages.

## [1.5.0] - 2026-07-24

### Added
- Added Service Worker image caching script and runtime plugin to optimize image loading performance (#22).
- Added `CardSparkles` particle effect and optimized particle spread layout around the card frame on the character share page (#25).

### Changed
- Equalized text color and font styling for disabled address input fields (Prefecture and City/Ward/Town) to match standard input styling (#23, #24).
- Updated header title on prize step 1 checkout page to dynamically use settings page title (#24).

### Fixed
- Synced background image, Open Graph metadata, favicon, and prop types on character share page with the history detail page (#25).
- Adjusted top spacing and layout alignment for character name, introduction button, and header elements on the spin page (#25).
- Removed redundant top margin offset on the spin page container (#25).
- Adjusted bottom positioning for solid action buttons on prize checkout screens.

## [1.4.0] - 2026-07-24

### Added
- Added Zenny exchange history support and `prize_type` prop in prize history cards.
- Added rank tier sorting (S, A, B, C) for the prize list page.
- Added localized translations for Zenny and prize redemption across all 6 supported locales.

### Changed
- Updated prize detail button labels and improved modal redemption redirection logic.
- Refined user profile stats badge text alignment and history card font sizing.

### Fixed
- Handled nickname duplicate validation errors and filtered null/empty fields during profile updates.
- Fixed error message display in redeem dialog when redemption validation fails.
- Fixed background image scaling and layout fit on splash screen, dashboard, and spin pages to prevent bottom/top clipping.
- Fixed initial prize loading state on reload and removed `notImage` asset fallbacks.
- Handled dynamic back navigation to return to the previous prize list page.

## [1.3.1] - 2026-07-16

### Changed
- Adjusted the splash screen layout to display the background image at full width and enabled vertical scrolling to view the Tap Screen area underneath.

### Fixed
- Reverted gacha pre-fetching flow and fixed `spin_type` 2 cache clearing.
- Removed `crossorigin` attribute and implemented smooth tilt interpolation on the character spin page.

### Style
- Aligned First and Last Name input fields side-by-side, formatted subtitle text, and fixed inline flow of required badges on the checkout page.

## [1.3.0] - 2026-07-15

### Added
- Added dynamic EXP Rewards card display and optimized mobile grid layouts on the dashboard page (#14).
- Added `exp-prize.png` icon asset to support dynamic EXP rewards card display (#14).

### Changed
- Refactored sharing pages to support Server-Side Rendering (SSR) and dynamic Open Graph (OG) tags for Facebook share compatibility (#14).
- Updated Facebook sharing target URLs in gacha history and modal components to use the SSR share path (#14).

### Fixed
- Fixed SSR crash in `useFetchApi` by preventing server-side access to `localStorage` (#14).
- Fixed page layout overflow issues by hiding horizontal scrolling on base/scroll container layouts (#14).
- Fixed circle alignment and layout balance on the point spin page when `pointName` is empty (#15).

## [1.2.0] - 2026-07-15

### Added
- Added dual-layer glowing sparkle and snow particles effects for character rewards (#13).
- Added support for custom header backgrounds and logos (including dynamic logo width options) on the spin page (#11).
- Added `prize-by-level/[id].vue` as a separate detail page to allow dedicated routing for prizes by level (#10).
- Added localized translations for prize not-found alerts and back buttons in all 6 locales (#10).
- Added `basePath` property to `PagesPrizeCard` component to allow routing customization (#10).

### Changed
- Configured complete pages to hide the back button and use replace navigation to improve user flow UX (#12).
- Synced the particle generator configuration and count settings directly with the spin page (#13).

### Fixed
- Fixed aspect ratio and scaling of the tap splash screen background image on zoom interactions (#12).
- Fixed notification UX flickering issues on the spin page and applied the same fix to the character page (#11).
- Fixed error handling by displaying a warning dialog instead of an empty screen when the prize API returns false status or null data (#10).

### Refactored
- Extracted sparkles templates and animations to a standalone `CardSparkles` component (#13).
- Extracted star generation logic (`generateStars`) to a utility file `utils/particleGenerator.ts` (#13).

## [1.1.0] - 2026-07-14

### Added
- Implemented character reward animation effects including dust, star, stardust, sparks, image saturation, and winter_stardust combo (#6).
- Added top banner section to the point spin page (#7).
- Displayed player stats (Name, Level, EXP, Zeny, and Member ID) on the profile page (#8).
- Added app version display below the banner on the dashboard page (#9).
- Added slide-in and slide-out keyframe animations (#7).

### Changed
- Refactored dashboard version display to dynamically load from runtimeConfig rather than static import (#9).
- Renamed fireworks animation effect to `winter_stardust` to combine star, dust, and snow effects (#6).
- Re-structured conditional display to hide detail info on the profile page if EXP is not present (#8).

### Fixed
- Fixed splash screen background image sizing to prevent cropping.
- Fixed priority chain preloading logic for gacha spin animations.
- Fixed layout issues on the dashboard page and bottom navigation bar (#9).
- Fixed image display check condition to ensure images render correctly.

## [1.0.0] - 2026-07-02

### Added
- Sliced and integrated Swiper banner and detail collection endpoints (#4).
- Added level parameters support to the spin, dashboard, and level prize/rewards pages (#3).
- Added localized translations for "EXP Rewards" cards (#3).
- Implemented dynamic dashboard grids and the prize-by-level list page (#1).
- Added dedicated email entry page flow.
- Configured `.github/release.yml` for automated GitHub Release Notes generation.

### Changed
- Refactored the gacha redirection flow to be character-first (#1).
- Migrated global states and redirection parameters to Pinia stores (#1).
- Updated API endpoint configurations and meta URLs in `.env.example`.

### Fixed
- Adjusted Swiper carousel height to auto and resolved layout spacing for pagination dots (#4).
- Resized the header logo to fit smaller screens and fixed spin layout (#2).
- Resolved double-spin event triggers (#1).
- Corrected spin loading animation durations (#1).
- Implemented character avatar image fallbacks when assets are missing (#1).
- Added reset logic after page bounce-scroll on iOS webviews (#1).
- Resolved video autoplay issues in in-app/external browsers (#1).
- Adjusted point indicator layout, dynamic font sizes, and 2-digit points display (#1).

### Removed
- Cleaned up unused image and video assets to optimize bundle size (#1).
- Added pull request templates (`.github/pull_request_template.md`) to standardise code reviews (#2).
