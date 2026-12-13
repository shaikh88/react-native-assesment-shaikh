# Expo / React Native Developer Test

Expo / React Native implementation for the Chalhoub developer test, built with
TypeScript.

## Assessment progress

### Step 1: Product listings and detail screens

Implemented from the product image provided in the assessment's `layout/`
directory.

The product listings page shows products loaded from the remote catalog.
Selecting a product opens its detail page using React Navigation; the back button
and Android hardware back return to the listings. The detail page includes the store logo
and category navigation, product search, product artwork, title and AED price,
size and color options, add-to-bag action, product description, and recommended
products. The artwork can be opened in a full-screen view. Sizes and colors
update the selected product, selecting a recommendation updates the detail page,
and add-to-bag is enabled after a size is chosen.

Search displays an empty state when there are no matching recommendations.

### Step 2: Redux state management

The app uses Redux Toolkit and React Redux. The initial local catalog fixture
is retained in `product-list.json` as the Step 2 implementation record. The
current app loads its product records into Redux from the remote catalog
described below.

The cart slice stores product, selected color, size, and quantity. Adding the
same variant increments its quantity. A bag icon with the total item count is
available from the listings, details, and cart screens. The cart screen shows
the selected variants, quantities, line prices, and total; each cart line can
be removed.

Catalog and cart data are held in memory and reset when the app restarts. Search
text, selected size/color, and image expansion remain local screen state.
Navigation state remains in React Navigation.

### Step 3: Remote product catalog

Product data is hosted in the public
[product-catalog-data repository](https://github.com/shaikh88/product-catalog-data)
and fetched from
`https://raw.githubusercontent.com/shaikh88/product-catalog-data/main/catalog.json`.
The response supplies product names, prices, image URLs, sizes, color options,
and descriptions. PNG product images are also hosted in that repository and
loaded remotely by the reusable product image component.

### Environment setup

Before running the app, copy `.env.example` to `.env` (remove the `.example`
extension from the copied filename). On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

The file contains `EXPO_PUBLIC_PRODUCT_CATALOG_URL`. It is a public endpoint,
not a secret; no API keys or credentials are required. Expo bundles variables
prefixed with `EXPO_PUBLIC_` into the client app, so do not put private secrets
in this file. Restart the Expo server after changing environment values.

The products Redux slice tracks idle, loading, succeeded, and failed states.
The listings screen displays a loading indicator, surfaces request/validation
errors, and provides a retry action. Product details, recommendations, and cart
images use the fetched Redux catalog. This public static host is suitable for
the small assessment dataset; it is not intended as a production API with an
availability guarantee.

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
  components/   Logo, navigation, image, title, description, selectors, and actions
  constants/    Product types and category labels
  navigation/   Typed React Navigation native stack
  screens/      Product listings, product details, cart, and their views
  store/        Redux Toolkit store, remote catalog loader, cart slice, selectors,
                and typed hooks
```

Expo app icons and splash assets remain in the root `assets/` directory and are
referenced by `app.json`.
