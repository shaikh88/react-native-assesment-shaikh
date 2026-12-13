# Expo / React Native Developer Test

Product-detail screen implementation for the Chalhoub Expo / React Native
Developer Test, built with Expo and TypeScript.

## Assessment progress

### Step 1: Product listings and detail screens

Implemented from the product image provided in the assessment's `layout/`
directory.

The product listings page shows local product options. Selecting a product
opens its detail page using React Navigation; the back button and Android
hardware back return to the listings. The detail page includes the store logo
and category navigation, product search, product artwork, title and AED price,
size and color options, add-to-bag action, product description, and recommended
products. The artwork can be opened in a full-screen view. Sizes and colors
update the selected product, selecting a recommendation updates the detail page,
and add-to-bag is enabled after a size is chosen.

The product catalog currently comes from the root `product-list.json` through
Redux (Step 2). Step 3 will replace this local source with data from the remote
product API. Search displays an empty state when there are no matching
recommendations. Loading and network-error states will be relevant once remote
fetching is introduced.

### Step 2: Redux state management

The app uses Redux Toolkit and React Redux. `product-list.json` contains the
local product catalog, including artwork references, prices, color options,
sizes, and descriptions. The products slice imports this JSON into the Redux
store; the listings page, product details, and recommendations select products
from the store.

The cart slice stores product, selected color, size, and quantity. Adding the
same variant increments its quantity. A bag icon with the total item count is
available from the listings, details, and cart screens. The cart screen shows
the selected variants, quantities, line prices, and total; each cart line can
be removed.

Catalog and cart data are held in memory and reset when the app restarts. Search
text, selected size/color, and image expansion remain local screen state.
Navigation state remains in React Navigation. Step 3 can replace the JSON
catalog initializer with API data while keeping the Redux selectors and screens.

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
product-list.json
src/
  assets/       Local product artwork
  components/   Logo, navigation, image, title, description, selectors, and actions
  constants/    Local product and option placeholders
  navigation/   Typed React Navigation native stack
  screens/      Product listings, product details, cart, and their views
  store/        Redux Toolkit store, product/cart slices, selectors, and typed hooks
```

Expo app icons and splash assets remain in the root `assets/` directory and are
referenced by `app.json`.
