import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { RootNavigator } from '../../navigation/RootNavigator';
import accountReducer from '../../store/accountSlice';
import cartReducer from '../../store/cartSlice';
import productsReducer from '../../store/productsSlice';
import {
  accountFixture,
  catalogFixture,
  installFetchMock,
  jsonResponse,
  TEST_ACCOUNT_URL,
  TEST_CATALOG_URL,
} from '../../test/testFixtures';

function createStore() {
  return configureStore({
    reducer: {
      account: accountReducer,
      cart: cartReducer,
      products: productsReducer,
    },
  });
}

async function renderApp() {
  const store = createStore();
  await render(
    <Provider store={store}>
      <RootNavigator />
    </Provider>,
  );
}

describe('app functional flows', () => {
  it('selects a size and color, adds the variant to the cart, and removes it', async () => {
    const requestedUrls: string[] = [];
    installFetchMock(async (url) => {
      requestedUrls.push(url);
      if (url === TEST_CATALOG_URL) {
        return jsonResponse(catalogFixture);
      }
      throw new Error(`Unexpected request: ${url}`);
    });

    await renderApp();
    await fireEvent.press(
      await screen.findByRole('button', {
        name: 'View Sample Shirt Red, AED 250',
      }),
    );

    const addButton = await screen.findByRole('button', { name: 'ADD TO BAG' });
    expect(addButton.props.accessibilityState?.disabled).toBe(true);

    await fireEvent.press(screen.getByRole('radio', { name: 'Black color' }));
    expect(await screen.findByText('Sample Shirt Black')).toBeTruthy();
    await fireEvent.press(screen.getByRole('radio', { name: 'Size M' }));
    expect(
      await screen.findByRole('radio', { name: 'Size M', checked: true }),
    ).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'ADD TO BAG' }));
    await fireEvent.press(
      await screen.findByRole('button', { name: 'ADDED TO BAG (1)' }),
    );
    expect(
      await screen.findByRole('button', { name: 'Shopping bag, 2 items' }),
    ).toBeTruthy();

    await fireEvent.press(
      screen.getByRole('button', { name: 'Shopping bag, 2 items' }),
    );
    expect(await screen.findByText('YOUR BAG')).toBeTruthy();
    expect(screen.getByText('Size: M')).toBeTruthy();
    expect(screen.getByText('Qty: 2')).toBeTruthy();
    expect(screen.getAllByText('AED 500')).toHaveLength(2);

    await fireEvent.press(
      screen.getByRole('button', {
        name: 'Remove Sample Shirt Black, size M',
      }),
    );
    expect(await screen.findByText('Your bag is empty.')).toBeTruthy();
    expect(requestedUrls).toContain(TEST_CATALOG_URL);
  });

  it('retries a failed catalog request and displays products after success', async () => {
    let catalogRequests = 0;
    installFetchMock(async (url) => {
      if (url === TEST_CATALOG_URL) {
        catalogRequests += 1;
        return catalogRequests === 1
          ? jsonResponse({ error: 'Unavailable' }, 503)
          : jsonResponse(catalogFixture);
      }
      throw new Error(`Unexpected request: ${url}`);
    });

    await renderApp();
    expect(
      await screen.findByText('Product catalog request failed with status 503'),
    ).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'TRY AGAIN' }));
    expect(
      await screen.findByRole('button', {
        name: 'View Sample Shirt Red, AED 250',
      }),
    ).toBeTruthy();
    expect(catalogRequests).toBe(2);
  });

  it("retries account loading and replaces the header icon with Morty's image", async () => {
    let accountRequests = 0;
    const requestedUrls: string[] = [];
    installFetchMock(async (url) => {
      requestedUrls.push(url);
      if (url === TEST_CATALOG_URL) {
        return jsonResponse(catalogFixture);
      }
      if (url === TEST_ACCOUNT_URL) {
        accountRequests += 1;
        return accountRequests === 1
          ? jsonResponse({ error: 'Unavailable' }, 503)
          : jsonResponse(accountFixture);
      }
      throw new Error(`Unexpected request: ${url}`);
    });

    await renderApp();
    await fireEvent.press(await screen.findByRole('button', { name: 'My account' }));
    expect(
      await screen.findByText('Account request failed with status 503'),
    ).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'TRY AGAIN' }));
    expect(await screen.findByText('Morty Smith')).toBeTruthy();
    expect(screen.getByText('Citadel of Ricks')).toBeTruthy();
    expect(screen.getByLabelText('Morty Smith profile photo')).toBeTruthy();
    expect(screen.getByTestId('account-avatar-image').props.source).toEqual({
      uri: accountFixture.image,
    });
    expect(accountRequests).toBe(2);
    expect(requestedUrls).toContain(TEST_ACCOUNT_URL);
  });
});
