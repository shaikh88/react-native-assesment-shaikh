import type { Product, ProductColor } from '../constants/productCatalog';

type ProductRecord = Omit<Product, 'availableColors'> & {
  availableColors: string[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function parseColor(value: unknown): ProductColor {
  if (
    !isRecord(value) ||
    typeof value.id !== 'string' ||
    typeof value.label !== 'string' ||
    typeof value.value !== 'string'
  ) {
    throw new Error('Product catalog contains an invalid color.');
  }

  return { id: value.id, label: value.label, value: value.value };
}

function parseProductRecord(value: unknown): ProductRecord {
  if (
    !isRecord(value) ||
    typeof value.id !== 'string' ||
    typeof value.styleId !== 'string' ||
    typeof value.title !== 'string' ||
    typeof value.price !== 'number' ||
    !Number.isFinite(value.price) ||
    value.price < 0 ||
    typeof value.imageUrl !== 'string' ||
    !value.imageUrl.startsWith('https://') ||
    typeof value.colorId !== 'string' ||
    !isStringArray(value.availableSizes) ||
    !isStringArray(value.availableColors) ||
    !isStringArray(value.description)
  ) {
    throw new Error('Product catalog contains an invalid product.');
  }

  return {
    id: value.id,
    styleId: value.styleId,
    title: value.title,
    price: value.price,
    imageUrl: value.imageUrl,
    colorId: value.colorId,
    availableSizes: value.availableSizes,
    availableColors: value.availableColors,
    description: value.description,
  };
}

export function parseProductCatalog(payload: unknown): Product[] {
  if (!isRecord(payload) || !Array.isArray(payload.colors) || !Array.isArray(payload.products)) {
    throw new Error('Product catalog response must contain colors and products.');
  }

  const colors = payload.colors.map(parseColor);
  const colorsById = new Map<string, ProductColor>();
  for (const color of colors) {
    if (colorsById.has(color.id)) {
      throw new Error(`Product catalog contains a duplicate color: ${color.id}`);
    }
    colorsById.set(color.id, color);
  }

  const records = payload.products.map(parseProductRecord);
  if (records.length === 0) {
    throw new Error('Product catalog does not contain any products.');
  }

  const productIds = new Set<string>();
  const products = records.map((record): Product => {
    if (productIds.has(record.id)) {
      throw new Error(`Product catalog contains a duplicate product: ${record.id}`);
    }
    productIds.add(record.id);

    const availableColors = record.availableColors.map((id) => {
      const color = colorsById.get(id);
      if (!color) {
        throw new Error(`Product ${record.id} references an unknown color: ${id}`);
      }
      return color;
    });

    if (!availableColors.some((color) => color.id === record.colorId)) {
      throw new Error(`Product ${record.id} has a color not listed in availableColors.`);
    }

    return { ...record, availableColors };
  });

  for (const product of products) {
    for (const color of product.availableColors) {
      if (
        !products.some(
          (variant) => variant.styleId === product.styleId && variant.colorId === color.id,
        )
      ) {
        throw new Error(
          `Product ${product.styleId} is missing the ${color.id} color variant.`,
        );
      }
    }
  }

  return products;
}
