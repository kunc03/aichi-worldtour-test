# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
