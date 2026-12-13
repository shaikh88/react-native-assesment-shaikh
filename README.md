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

The file contains `EXPO_PUBLIC_PRODUCT_CATALOG_URL` and
`EXPO_PUBLIC_ACCOUNT_API_URL`. Both point to public APIs; no API keys or
credentials are required. Expo bundles variables prefixed with `EXPO_PUBLIC_`
into the client app, so do not put private secrets in this file. Restart the
Expo server after changing environment values.

The products Redux slice tracks idle, loading, succeeded, and failed states.
The listings screen displays a loading indicator, surfaces request/validation
errors, and provides a retry action. Product details, recommendations, and cart
images use the fetched Redux catalog. This public static host is suitable for
the small assessment dataset; it is not intended as a production API with an
availability guarantee.

### Step 4: My Account

The shared store header has an account avatar beside the cart button. It shows a
generic icon until the profile image is fetched. Selecting it opens the My
Account screen, which fetches character 2 from the Rick and Morty API and
displays the profile image, name, status, species, gender, origin, and current
location. Once fetched, the profile image replaces the generic header icon. The
request uses Redux and shows loading, error, and retry states. No login or
registration flow is included; the API character represents the assumed logged-in user.

### Step 5: Unit and functional tests

The project uses Jest with the Expo preset and React Native Testing Library. Run
the tests with:

```sh
npm test
npm run test:watch
```

Unit tests cover product-catalog and account-response validation, including
invalid or incomplete API data, plus cart quantity, variant separation, and
removal behavior. Functional tests render the app with its real Redux reducers
and cover product selection and cart updates, catalog retry behavior, and
account loading/retry with the fetched profile image shown in the header.

Network responses are mocked using local fixtures, so tests do not depend on
the public catalog host or the Rick and Morty API. The suite is an automated
baseline for core flows; it does not replace manual checks on iOS, Android, and
web or device-level end-to-end testing.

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
  components/   Header avatars, logo, navigation, image, selectors, and actions
  constants/    Product, account, and category types
  navigation/   Typed React Navigation native stack
  screens/      Listings, details, cart, account, views, and functional tests
  store/        Redux Toolkit store, remote API slices, selectors, hooks, and unit tests
  test/         Deterministic API fixtures and fetch helpers
```

Expo app icons and splash assets remain in the root `assets/` directory and are
referenced by `app.json`.
