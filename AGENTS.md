# Jumuah App Engineering Guide

## Purpose

This is the repository-level source of truth for agents and developers. Read it before planning or changing code. Follow it unless the user gives a directly conflicting instruction.

The project has been refactored around component-driven development and strict separation of responsibilities. Preserve that architecture. Do not collapse focused modules back into large route, screen, component, store, or API files.

## Product knowledge

Jumuah App is an Expo and React Native application for Muslim communities in Lithuania. It provides:

- Daily prayer times calculated from coordinates or supplied by a preferred mosque.
- Adhan, Iqama, Jummah, countdown, high-latitude, and short-Asr-window handling.
- Per-prayer Adhan and reminder preferences.
- Mosque-specific community announcements and weekly classes with offline fallback.
- Halal & Services discovery: a Food tab (restaurants, fast food, groceries, halal supermarket sections) and an Others tab for Muslim-owned services, each with category chips.
- Mosque details: about, contacts, facilities, khutbah languages, opening hours, and donation details.
- Qibla direction using the device magnetometer.
- Gregorian and Hijri calendars with Islamic events.
- Local prayer tracking, Qada counters, statistics, and quiz scores.
- English, Russian, and Lithuanian translations.
- Push notifications and announcement navigation.
- A native prayer widget installed through an Expo config plugin.

Prayer tracking is local. Location is used for prayer calculations, Qibla, and nearby places. Preserve these privacy boundaries.

## Technology

- Expo SDK 54 and Expo Router 6.
- React 19 and React Native 0.81.
- Strict TypeScript.
- Zustand for state.
- Expo SQLite with Drizzle ORM for local relational data.
- Expo SecureStore for persisted settings.
- Axios for backend requests.
- i18next and react-i18next for translations.
- date-fns for date operations.
- Expo Notifications, Location, Sensors, Clipboard, and Splash Screen.
- React Native Reanimated.
- React Native Maps.

The entry point is index.ts. It defines background tasks at module scope and then imports expo-router/entry, so tasks exist when the OS starts the app headless.

## Commands and validation

Available commands:

- npm run start: starts the Expo development server for local development.
- npm run android: creates or launches the local Android development build with Expo Run.
- npm run ios: creates or launches the local iOS development build with Expo Run.
- npm run web: starts the Expo web development server.
- npm run build:apk: starts an EAS Android build with the preview profile. Use this when a testable Android APK or internal-distribution artifact is needed.
- npm run deploy:android: starts an EAS Android build with the production profile. This creates the production Android artifact but does not submit it to Google Play.
- npm run deploy:android:tv: starts an EAS Android build with the tv-production profile. It sets EXPO_TV=1 so the bundle requires android.software.leanback, which Google Play's dedicated Android TV track demands. Phones cannot install this bundle; it is for the TV track only.
- npm run build:ios: starts an EAS iOS build with the production profile. This requires valid Apple credentials and produces the production iOS artifact.
- npm run submit:android: submits the latest completed Android build through EAS Submit. This is an external release action and must only run with explicit user approval.
- npm run build:list:android: lists the five most recent Android EAS builds and is safe for checking build status or locating an artifact.

Build numbers increase automatically. eas.json sets appVersionSource to remote and every build profile (development, preview, production, tv-production) sets autoIncrement, so each EAS build, cloud or local, takes the next Android versionCode and iOS buildNumber from Expo's servers. Do not set versionCode or buildNumber in app.json. Use eas build:version:get to read the current values and eas build:version:set only to correct the counter after a code was used outside EAS. Phone and TV Android builds share one counter.

The EAS scripts invoke the latest EAS CLI through npx and use the profiles defined in eas.json. They require network access, an authenticated Expo account, and valid project credentials. Builds can consume remote build quota, and submission changes external release state. Do not start a remote build or submission merely as a validation step. Confirm the intended platform, profile, application identifiers, credentials, and user authorization first.

There is currently no lint or automated test script. Every change must at least run:

- npx tsc --noEmit
- git diff --check

Run a platform build or manually test when work affects routing, native integration, permissions, notifications, SQLite, sensors, animation, or platform configuration.

## Import aliases

Prefer aliases across architectural boundaries:

- @/* points to the repository root.
- @src/* points to src/*.
- @constants/* points to constants/*.
- @components/* points to components/*.
- Babel also defines @app/* for app/*.

Use relative imports inside one feature folder.

## Repository map

- app/: Expo Router route files and route-local features.
- components/: reusable cross-screen UI.
- constants/: global colors, fonts, and prayer definitions.
- plugins/: Expo config plugins and native widget templates.
- src/api/: Axios client, endpoint domains, and caches.
- src/db/: SQLite initialization, Drizzle schema, and local-data helpers.
- src/hooks/: truly shared React hooks.
- src/i18n/: language definitions and locale JSON.
- src/layouts/: root and tab layout implementations.
- src/notifications/: scheduling and push registration.
- src/prayer/: prayer, mosque, Hijri, and Qibla domain logic.
- src/screens/: feature-oriented screen implementations.
- src/stores/: Zustand stores split by responsibility.
- src/widgets/: JavaScript-to-native widget bridge.

## Routing rules

Expo Router owns navigation through app/.

Route files should be minimal adapters when an implementation lives elsewhere. A normal route adapter is a one-line default re-export from src/screens or src/layouts.

Tab routes:

- app/(tabs)/index.tsx: prayer home.
- app/(tabs)/map/index.tsx: Halal & Services.
- app/(tabs)/community.tsx: community feed.
- app/(tabs)/quiz.tsx: quiz.
- app/(tabs)/settings.tsx: settings.

Other routes include onboarding, Qibla, calendar, tracker, Qada, statistics, quiz results, announcement details, item details, and tv.

app/_layout.tsx must retain Expo Router's ErrorBoundary and literal unstable_settings export. Root behavior belongs in src/layouts/RootLayout/.

app/(tabs)/_layout.tsx adapts src/layouts/TabLayout/. Tabs.Screen nodes must remain direct navigator children because React Navigation can reject custom wrapper elements.

Before changing a route, check router.push, router.replace, notification navigation, and typed-route references.

## Component-driven structure

A substantial screen or shared component should use:

    ComponentName/
    ├── index.tsx
    ├── ComponentName.styles.ts
    ├── ComponentName.types.ts
    ├── ComponentName.constants.ts
    ├── ComponentName.utils.ts
    ├── components/
    │   ├── ChildComponent.tsx
    │   └── ChildComponent.styles.ts
    └── hooks/
        ├── ComponentName.hooks.ts
        └── useFocusedBehavior.ts

Only create files with real responsibilities. A feature does not need every optional file.

### index.tsx

- Contains composition and JSX.
- Calls a composition hook when behavior is required.
- Does not fetch, persist, subscribe, calculate domain values, or define large callbacks.
- Contains no StyleSheet.create and no inline style objects.

### Hooks

- Own React state, effects, subscriptions, callbacks, navigation, and data fetching.
- Split independent lifecycle concerns into focused hooks.
- Return render-ready view models.
- Preserve dependency arrays and cleanup.
- Never return JSX.

### Utilities

- Are pure and deterministic.
- Have no React dependency.
- Do not read stores, databases, SecureStore, sensors, notifications, or network state.
- Receive required values as parameters.

### Types

- Hold feature-local interfaces, unions, and view models.
- Reuse types from their owning domain.
- Do not redefine prayer names, coordinates, prayer times, languages, or notification toggles.

### Constants

- Hold stable definitions, lookup maps, durations, sizes, and ordered configuration.
- Do not hide changing state in constants.

### Styles

- All React Native styles live in .styles.ts files.
- Use StyleSheet.create only.
- Never use inline style objects in JSX.
- Use focused StyleSheet-based factories or bounded precomputed maps for dynamic styles.
- Keep child styles adjacent to the child.

### Child components

- Extract visually distinct sections under components/.
- Give each child one obvious responsibility.
- Pass render-ready values and callbacks.
- Do not pass a whole store when a small prop contract is enough.

## Code rules

- Keep source files around or below 100 lines.
- Split by responsibility, never arbitrary line ranges.
- Keep business logic out of JSX components.
- Keep styles out of component files.
- Apply strict DRY and move shared logic to its domain owner.
- Preserve module paths with index barrels when converting a file into a folder.
- Preserve public named and default exports during structural work.
- Do not introduce any to bypass typing.
- Use import type for type-only imports.
- No source-code comments.
- No TODOs, placeholders, mocked production behavior, or partial implementations.
- Prefer explicit names over abbreviations.
- Do not rewrite behavior during a structural refactor.

## Screen ownership

src/screens currently contains:

- PrayerScreen: mosque/local prayer data, countdown, logs, warnings, widget sync, and quick actions.
- CommunityScreen: mosque-scoped announcements and location resolution.
- AnnouncementDetailScreen: announcement loading and presentation.
- ItemDetailScreen: mosque details (about, contacts, facilities, opening hours, donation) and business details (gallery, categories, service area, opening hours, contacts, promo code). The Prayer home mosque row opens the mosque detail.
- SettingsScreen: language, theme, mosque, notification, permission, reset, and logout settings.
- StatsScreen: statistics, heatmap, weekly chart, and summary cards.
- TrackerScreen: 30-day history and Qada synchronization.
- QadaScreen: missed-prayer counters.
- QiblaScreen: bearing, magnetometer, and compass animation.
- CalendarScreen: Gregorian/Hijri cells and Islamic events.
- TvPrayerScreen: the Android TV mosque display: prayer times, Adhan and Iqama alerts, Iqama countdown, announcement cycle, and the remote-driven settings menu.

Onboarding and the Halal map are route-local feature folders. They still follow the same components/, hooks/, styles, types, constants, and utilities pattern.

## State management

### Settings store

src/stores/settingsStore/ owns persisted settings:

- Language.
- User coordinates.
- Preferred mosque.
- Preferred Halal city.
- Onboarding completion.
- Per-prayer Adhan and reminder toggles.
- Al-Kahf reminder.
- Theme preference: system, light, or dark.
- TV announcements on or off and seconds per announcement (10 to 300 in steps of 5, default 20).
- Hydration state.

SecureStore writes occur before Zustand updates. Preserve that ordering. Storage keys are centralized. Hydration validates language and applies defaults.

Do not access SecureStore from UI code. Add persistence through the store's storage, parsing, action, and type layers.

### Prayer store

src/stores/prayerStore/ preserves a transient public prayer-state API. It shares notification contracts and immutable toggle behavior with settings. It currently has no repository consumers. Do not delete it without explicit authorization and public-API review.

Use selectors when only part of a store is needed.

## Prayer domain

Prayer names and default Vilnius coordinates are owned by constants/prayerMethods.ts. Never duplicate them.

src/prayer/calculator/ owns calculatePrayerTimes and PrayerTimes. It contains:

- Julian-day and solar-position math.
- Local timezone adjustment.
- Fajr and Isha angles.
- Sunrise and sunset altitude.
- Standard Asr shadow factor.
- Timetable safety minutes.
- High-latitude fallback.
- Asr-window metadata.
- Ceiling to the next minute.

This is sensitive domain code. Do not reorder formulas, change constants, alter rounding, replace local Date behavior, or simplify fallbacks without explicit requirements and regression fixtures.

src/prayer/mosqueTimes.ts applies timetable overrides, Iqama offsets, and active Jummah schedules. A Jummah schedule may cover every Friday or an inclusive date range.

src/prayer/hijri.ts owns Hijri conversion and Islamic-event predicates. src/prayer/qibla.ts owns bearing and compass-direction calculations.

## Prayer home data flow

    settingsStore
        → preferred mosque and coordinates
        → useMosquePrayerData
        → mosque timetable when available
        → local calculator fallback
        → prayer, Iqama, and Jummah times
        → active and next prayer
        → countdown, warnings, and widget sync
        → PrayerList, PrayerCard, and JummahCard

Prayer logs are stored in SQLite. Marking a prayer missed can affect Qada. Preserve synchronization among prayer logs, tracker history, and Qada counters.

Future prayer logs are invalid. Tracker loading removes future rows and locks future prayers. Historical days are read-only; only today is editable.

## Database

src/db/index.ts opens jumuah.db synchronously and creates tables at module load. Root bootstrap imports it.

Tables:

- prayer_logs
- qada_counters
- quiz_scores
- cached_locations
- cached_announcements
- tv_snapshots

Keep src/db/schema.ts aligned with SQL initialization and migrations. A schema change must update both layers, preserve existing data, and be tested on fresh installs and upgrades.

Do not casually rename the database, tables, columns, or stored prayer values.

## API and caches

src/api/client.ts owns the Axios client. Its base URL is EXPO_PUBLIC_API_URL or http://localhost:4000/api. A request interceptor adds the current app language unless the request already sets lang.

src/api/locations/ owns location types and endpoints. The location bundle uses a versioned cache (version 6), loads mosques, every business (/locations/halal with section=all), and business categories in parallel, writes the combined bundle, and supports forced refresh. A failed category request yields an empty list, and the screen then derives categories from the businesses. The Halal & Services screen filters the bundle on the device by section, category, city (including serviceCities and serviceAllLithuania), search, and the Food-only cuisine and price filters, and keeps the server's admin order. Business coordinates are optional; mobile services have none, so distance and directions are shown only when coordinates exist. Opening-hours, contact, and business helpers live in src/api/locations/.

Mosque timetable rows may omit isha. A missing or invalid time keeps the calculator's value, including the high-latitude fallback.

src/api/announcements/ owns feed and detail requests. Feed cache scope is mosqueId:language.

Announcement behavior:

- Use valid fresh cache unless forced.
- Replace cache after a successful request.
- Use stale cache after network failure.
- Throw Error('network') if neither source exists.

Announcements carry an optional kind. kind class is a weekly class with classSchedule, classStatus, pausedUntil, cancelledDates, and the server-computed nextSession, which the app never recalculates. announcementClass.utils.ts formats the schedule, status, and cancellation lines used by the phone card, the detail screen, and the TV slide. excerpt, category, and detailTags are optional display fields. The detail endpoint returns 404 for hidden or ended items, and the detail screen then shows a no-longer-available state instead of a cached copy.

Location and announcement caches use SQLite with a 24-hour TTL.

Do not change fromCache semantics, scope, payload shape or order, cache versions, TTL, endpoints, parameter names, or error values during unrelated work.

## Internationalization

Languages are English, Russian, and Lithuanian. English is fallback.

- Translate user-facing text unless an existing fixed label is intentional.
- Add new keys to every locale in one change.
- Preserve interpolation variables.
- Prefer complete translated phrases over concatenated fragments.
- Use AppLanguage and isAppLanguage.
- Dates and times generally use device locale formatting.

## Notifications

Root bootstrap installs the foreground handler. Root hooks manage hydration, push registration, AppState foreground sync, last notification response, and live responses.

src/notifications/scheduler/ schedules Adhan, ten-minute reminders, and weekly Al-Kahf reminders for up to fourteen days ahead, resolving each day from the mosque timetable or the local calculator. iOS keeps at most 64 pending local notifications, so the plan is trimmed to that budget. The root hook useNotificationScheduleSync reschedules after hydration, on foreground, and when language, coordinates, mosque, or toggles change, and an expo-background-task worker tops up the queue when the app is not opened. All rescheduling runs through one serialized queue.

Announcement navigation requires data.type equal to announcement and a string data.id. src/notifications/announcementPush/ parses kind, reason, and mosqueIds; the detail opens with a mosqueId from data.mosqueIds, preferring the preferred mosque. A class-ended push opens the Community tab and shows the push title and body instead of the detail. Coordinate payload changes across scheduling, registration, backend assumptions, and root navigation.

## Qibla

The Qibla flow:

- Calculates the great-circle bearing from coordinates to the Kaaba, relative to true north.
- On Android, derives the heading in JavaScript from the accelerometer and magnetometer at a 100 ms interval. It builds the east, north, and up axes from the two vectors and measures the heading of the device top when the phone is flat or the device back when it is upright, so the compass stays correct at any tilt. The heading is smoothed along the shortest rotation. When location permission is granted, expo-location's heading events supply the magnetic declination and calibration accuracy; the fused Android azimuth itself is never displayed because it is only valid with the phone flat.
- On iOS, uses the OS-fused heading from expo-location when location permission is granted. It is tilt-compensated and reports true heading with magnetic declination applied, plus a calibration accuracy level.
- On iOS without location permission, falls back to the raw magnetometer with a 100 ms update interval. The fallback heading is magnetic north only and is derived from the documented sensor axes, X to the right and Y toward the top of the screen.
- Shows a calibration warning when the reported accuracy is low.
- Animates compass and needle with the existing timing along the shortest rotation so crossing north never spins the long way.
- Removes every subscription on cleanup, including when the screen unmounts before the sensor check resolves.

Preserve the true-north bearing, the per-platform source order, the axis math, timing, and cleanup.

## Native prayer widget

Widget integration spans:

- plugins/withPrayerWidget.js
- plugins/prayerWidget/
- plugins/prayerWidget/templates/
- src/widgets/prayerWidget.ts
- usePrayerWidgetSync
- Expo configuration and native identifiers

Plugin templates are source; generated native files are derived unless the repository explicitly maintains both.

The Android widget shows the launcher icon and mosque name, a sunrise chip and a numeric Hijri date chip, a translated "next prayer in" headline, a live Chronometer countdown, and the next prayer time in a pill. The JavaScript snapshot carries the mosque name, sunrise instant, Hijri date string, and a schedule whose entries include a translated headline, so the provider advances to the next prayer without the app running. The widget uses the dark palette only.

Widget updates are best effort and must not crash the app. Progress remains clamped to zero through one. Missing native modules must be safe.

Do not change bundle IDs, Android package names, app groups, Java package paths, plugin registration, or widget resource names during unrelated work.

## Android TV

The same Android build runs on Android TV with stock React Native; the react-native-tvos fork is not used. Play's dedicated Android TV track needs a TV-only bundle, built with npm run deploy:android:tv, where EXPO_TV=1 makes leanback required. The phone bundle keeps leanback optional. Both profiles share EAS's remote version code counter, so their version codes never collide. plugins/withAndroidTv.js marks leanback, touchscreen, location, and sensor features optional, adds the leanback launcher category, and installs assets/images/tv-banner.png as the launcher banner.

src/device/television.ts exposes isTelevision. On TV, root hydration routes to /tv instead of onboarding or tabs, and notification scheduling, the background refresh task, and push registration are skipped.

TvPrayerScreen is the mosque Smart TV display. It renders on a fixed 1920 × 1080 stage scaled to the screen, so design pixel values are used as-is. Its behaviour is pure and tested in isolation:

- TvPrayerScreen.alerts.ts derives the Adhan alert (5 s), Iqama countdown, and Iqama alert (5 s) from the wall clock. The most recent Adhan owns the screen. An Adhan alert and its sound only occur when the display was running before the Adhan; a display switched on mid-countdown goes straight to the countdown. Sunrise never alerts, and Jummah times replace Dhuhr on Fridays.
- After the Iqama alert, the same clock-derived state continues into Prayer in progress (8 minutes, 12 for Isha) and two rounds of six Adhkar screens with a 5-second break between them (TvPrayerScreen.adhkar.ts and TvPrayerScreen.adhkarTimeline.ts). Jumu'ah takes its Iqama from jummahSchedule.iqamaTimes, paired by index, and then follows the same countdown, Iqama alert, and Adhkar flow. Events without an Iqama time have no Adhkar. A display switched on mid-way joins at the correct screen. The Arabic text in TvPrayerScreen.adhkar.ts is liturgical content and must not be edited without review.
- TvPrayerScreen.cycle.ts runs the announcement cycle: 5 minutes of prayer times, then each announcement once for the configured seconds. The prayer timer pauses while the menu is open, and any alert resets the cycle.
- The display is offline-first. src/api/tvOffline/ stores mosques, announcements, and the mosque timetable in the tv_snapshots table, one row per key, written with a single upsert. Mosques and announcements are saved in every app language. The timetable request covers yesterday through 366 days ahead. The screen always renders from the saved rows, which never expire, with the calculator as fallback for days without a saved timetable.
- One sync runs at start, on mosque change, hourly, every minute after a failure, and from Sync now in the settings menu. A failed response, an empty mosque list, or an empty timetable never replaces saved data; an empty announcement feed does. The menu shows the last full sync and the last saved timetable day, in the warning colour when fewer than 30 days remain, and the header shows the offline indicator after a failed or partial sync.
- Each sync compares the device clock with the API's Date header and saves the server time. The header shows a clock warning when they differ by more than two minutes, or when the clock is earlier than the last saved server time or EARLIEST_VALID_TIME. Returning to the app clears the measurement and syncs again. The app cannot set the clock.
- announcementVisibility.utils.ts applies the server's visibility rules on the device so announcements expire while offline. A class whose saved next session or pause date has passed shows only its schedule; nextSession is never recalculated.
- A slide uses category, excerpt, and detailTags when present, falling back to Class, Event, or Announcement, the stripped description, and derived schedule, date, and location chips. The header warns when the device timezone differs from the mosque timezone.
- The settings menu persists language, mosque, theme, tvAnnouncementsEnabled, and tvAnnouncementSeconds through the settings store. Every control is a focusable Pressable with a visible focus ring, Back closes the menu, and controls behind the menu are not focusable.
- Alert sounds are bundled WAV files played with expo-audio. The expo-audio plugin is configured without microphone access and the media-playback foreground-service permission is blocked.

Samsung TVs run Tizen, which React Native does not target. A Samsung version requires a web build packaged as a Tizen web app and is not part of the current build.

## Styling

Global colors live in constants/Colors.ts and fonts in constants/fonts.ts.

The app has a dark theme and a light theme. constants/Colors.ts exports DarkColors, LightColors, the ThemeColors contract, and ThemePalettes. The settings store persists the theme preference (system, light, or dark; default dark). src/theme/ resolves the preference against the OS color scheme and owns createThemedStyles. src/hooks/useTheme.ts exposes useThemeName, useThemeColors, and useThemedStyles. Root hooks mirror the preference into React Native Appearance so native surfaces follow it, and RootStatusBar picks the status-bar style.

- Style files export `themedStyles = createThemedStyles((colors) => ({ ... }))`, which precomputes one StyleSheet per theme at module load. Components call `useThemedStyles(themedStyles)` inside the function body.
- Style factories that need colors take `colors: ThemeColors` as their first parameter. Components pass the result of `useThemeColors()`.
- Icon, tint, placeholder, and other prop colors come from `useThemeColors()` in the component. Never import a palette directly into UI code.
- Use onAccent for text or icons drawn on an accent fill, accentTint and accentRing for translucent accent washes, textMuted for faint text, and switchThumb for Switch thumbs. prayerName, prayerTime, iqamaTime, iconOn, iconOnSoft, iconMuted, and tabPill exist because the light design uses near-black text and muted icons where the dark design uses green; they resolve to the original dark values in the dark palette. warning colours paused or on-hold states and the TV timezone warning. selectedFill is the tinted background of a selected option, and inverseAlertBackground, inverseAlertText, and inverseAlertAccent draw the TV Iqama alert in the opposite theme's colours. Both palettes must define every ThemeColors key.
- Reuse tokens instead of equivalent hardcoded values.
- Preserve the dark visual language as the dark theme and keep the light theme on the same token contract.
- Preserve safe areas.
- Keep established icon meanings.
- Preserve hitSlop and touch targets.
- Structural work must preserve layout, spacing, color, typography, animation, and accessibility.

## Refactoring workflow

For structural refactors:

1. Inspect the full target and every consumer.
2. Identify exports, callbacks, side effects, persistence, subscriptions, cleanup, and timing.
3. Present a file-by-file plan when using the phased workflow.
4. Change one target module or feature at a time.
5. Preserve route and import paths with barrels.
6. Move behavior without rewriting it.
7. Run TypeScript and diff checks.
8. Let the user test platform behavior.
9. Commit only after explicit confirmation.

Do not combine cleanup, feature changes, bug fixes, renaming, and structural refactoring in one phase.

## Git discipline

- Treat existing modifications as user-owned.
- Never stage unrelated files.
- Inspect git status --short before validation and commit.
- Stage explicit paths; never use git add . in a focused task.
- Use one focused commit per approved target.
- Do not commit before explicit user confirmation in phased work.
- Do not reset, discard, overwrite, or reformat unrelated work.

The worktree may contain active Expo configuration or prayer-widget edits. Preserve them unless explicitly scoped.

## Validation checklist

Before handoff:

- Confirm only intended files changed.
- Run npx tsc --noEmit.
- Run git diff --check.
- Confirm files remain near or below 100 lines.
- Search changed code for inline styles, comments, TODOs, placeholders, and accidental any.
- Confirm public imports resolve.
- Confirm effects retain dependencies and cleanup.
- Confirm persistence ordering.
- Confirm translations exist in every locale.
- Confirm route names and navigator-child rules.
- Test sensors, notifications, SQLite, native modules, and animations proportionately.

## Adding features

For a new screen:

1. Add a minimal Expo Router adapter.
2. Create src/screens/FeatureNameScreen/ unless intentionally route-local.
3. Put composition in index.tsx.
4. Put visual sections in components/ with adjacent styles.
5. Put React behavior in hooks/.
6. Put pure logic in .utils.ts.
7. Put contracts in .types.ts.
8. Put stable definitions in .constants.ts.
9. Put shared domain logic in its proper src owner.
10. Add user-facing strings to all locales.

For a shared component, use the same folder architecture under components/ and keep a small public prop API.

For an API domain, use a folder barrel, domain types, constants, endpoint modules, and cache helpers.

For persisted state, keep serialization and storage outside UI.

## Non-negotiable rules

- Production-grade code only.
- No placeholders or partial behavior.
- No source comments or TODOs.
- No inline React Native styles.
- No business logic in JSX components.
- No duplicated shared logic or domain types.
- No source files above approximately 100 lines without a strong reason.
- No unrelated changes in focused work.
- No destructive Git operations.
- No commit without explicit approval during phased work.
- Preserve behavior unless a feature or fix is explicitly requested.
