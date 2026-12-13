# Expo / React Native Developer Test

Product-detail screen implementation for the Chalhoub Expo / React Native
Developer Test, built with Expo and TypeScript.

## Assessment progress

### Step 1: Product detail screen

Implemented from the product screenshot provided for the assessment. The
repository's `layout/` directory was empty, so the supplied screenshot is the
visual reference.

The screen includes the store logo and category navigation, product search,
product artwork, title and AED price, size and color options, add-to-bag action,
product description, and recommended products. The artwork can be opened in a
full-screen view. Sizes and colors update the selected product, selecting a
recommended item updates the detail screen, and add-to-bag is enabled after a
size is chosen.

Product details are local placeholders for Step 1. Step 3 will replace them
with data loaded from the remote product API. Search displays an empty state
when there are no matching recommendations. Loading and network-error states
will be relevant once remote fetching is introduced.

## Requirements

- Node.js 22.13 or newer (required by the installed Expo / React Native SDK)
- npm
- Expo Go for running the app on a physical device (optional)

## Install

```sh
npm install
```

## Run

Start the Expo development server:

```sh
npm start
```

Use the Expo CLI prompts to open the app on iOS, Android, or web. Platform
shortcuts are also available:

```sh
npm run ios
npm run android
npm run web
```

## Validate

```sh
npx tsc --noEmit
npx expo export --platform web
npx expo export --platform android
```

The export commands validate platform bundles. Running on an Android emulator or
iOS simulator additionally requires the corresponding local SDK and simulator.

## Project structure

```text
App.tsx
src/
  assets/       Local product artwork
  components/   Reusable navigation, search, selectors, and product UI
  constants/    Local product and option placeholders
  screens/      Product detail screen
```

Expo app icons and splash assets remain in the root `assets/` directory and are
referenced by `app.json`.
