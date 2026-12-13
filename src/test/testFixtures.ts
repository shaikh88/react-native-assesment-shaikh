export const TEST_CATALOG_URL = 'https://test.invalid/catalog.json';
export const TEST_ACCOUNT_URL = 'https://test.invalid/character/2';

export const catalogFixture = {
  colors: [
    { id: 'red', label: 'Red', value: '#d51e32' },
    { id: 'black', label: 'Black', value: '#252525' },
  ],
  products: [
    {
      id: 'sample-shirt-red',
      styleId: 'sample-shirt',
      title: 'Sample Shirt',
      price: 250,
      imageUrl: 'https://images.example.test/sample-red.png',
      colorId: 'red',
      availableSizes: ['S', 'M'],
      availableColors: ['red', 'black'],
      description: ['A sample shirt.'],
    },
    {
      id: 'sample-shirt-black',
      styleId: 'sample-shirt',
      title: 'Sample Shirt',
      price: 250,
      imageUrl: 'https://images.example.test/sample-black.png',
      colorId: 'black',
      availableSizes: ['S', 'M'],
      availableColors: ['red', 'black'],
      description: ['A sample shirt.'],
    },
  ],
};

export const accountFixture = {
  id: 2,
  name: 'Morty Smith',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'unknown', url: '' },
  location: {
    name: 'Citadel of Ricks',
    url: 'https://rickandmortyapi.com/api/location/3',
  },
  image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
};

export function jsonResponse(payload: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => payload,
  } as Response;
}

export function installFetchMock(
  handler: (url: string) => Promise<Response>,
): void {
  const mockedFetch: typeof fetch = (input) => handler(String(input));
  global.fetch = mockedFetch;
}
