export const PRODUCT_CATEGORIES = ['MEN', 'WOMEN', 'KIDS', 'FTW', 'ACCESSORIES'] as const;

export const PRODUCT_COLORS = [
  { id: 'black', label: 'Black', value: '#252525' },
  { id: 'sage', label: 'Sage', value: '#b9cbcb' },
  { id: 'white', label: 'White', value: '#ffffff' },
  { id: 'teal', label: 'Teal', value: '#00504c' },
  { id: 'red', label: 'Red', value: '#d51e32' },
] as const;

export type ProductColorId = (typeof PRODUCT_COLORS)[number]['id'];
export type ProductColor = (typeof PRODUCT_COLORS)[number];
export type ProductSize = string;
export type Product = {
  id: string;
  title: string;
  price: number;
  imageId: string;
  colorId: string;
  availableSizes: string[];
  availableColors: string[];
  description: string[];
};

export function getProductColor(id: string): ProductColor {
  const color = PRODUCT_COLORS.find((item) => item.id === id);
  if (!color) {
    throw new Error(`Product color not found: ${id}`);
  }
  return color;
}
