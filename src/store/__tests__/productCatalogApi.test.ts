import { parseProductCatalog } from '../productCatalogApi';
import { catalogFixture } from '../../test/testFixtures';

describe('parseProductCatalog', () => {
  it('resolves each product color id to its color details', () => {
    const products = parseProductCatalog(catalogFixture);

    expect(products[0].availableColors).toEqual([
      { id: 'red', label: 'Red', value: '#d51e32' },
      { id: 'black', label: 'Black', value: '#252525' },
    ]);
  });

  it('rejects product records that reference an unknown color', () => {
    const payload = {
      ...catalogFixture,
      products: [
        {
          ...catalogFixture.products[0],
          colorId: 'green',
          availableColors: ['green'],
        },
      ],
    };

    expect(() => parseProductCatalog(payload)).toThrow(
      'Product sample-shirt-red references an unknown color: green',
    );
  });

  it('rejects a style when an available color variant is missing', () => {
    const payload = {
      ...catalogFixture,
      products: [catalogFixture.products[0]],
    };

    expect(() => parseProductCatalog(payload)).toThrow(
      'Product sample-shirt is missing the black color variant.',
    );
  });
});
