export const PRODUCT_CATEGORIES = ['MEN', 'WOMEN', 'KIDS', 'FTW', 'ACCESSORIES'] as const;

export type ProductColorId = string;
export type ProductColor = {
  id: ProductColorId;
  label: string;
  value: string;
};
export type ProductSize = string;
export type ProductCatalogStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
export type Product = {
  id: string;
  styleId: string;
  title: string;
  price: number;
  imageUrl: string;
  colorId: string;
  availableSizes: string[];
  availableColors: ProductColor[];
  description: string[];
};

export function getProductColor(product: Product, id: string): ProductColor {
  const color = product.availableColors.find((item) => item.id === id);
  if (!color) {
    throw new Error(`Product color not found for ${product.id}: ${id}`);
  }
  return color;
}
