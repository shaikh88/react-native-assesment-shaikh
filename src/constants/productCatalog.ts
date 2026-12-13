export const PRODUCT_CATEGORIES = ['MEN', 'WOMEN', 'KIDS', 'FTW', 'ACCESSORIES'] as const;

export const PRODUCT_SIZES = ['S', 'M', 'L', 'XL'] as const;

export const PRODUCT_COLORS = [
  { id: 'black', label: 'Black', value: '#252525' },
  { id: 'sage', label: 'Sage', value: '#b9cbcb' },
  { id: 'white', label: 'White', value: '#ffffff' },
  { id: 'teal', label: 'Teal', value: '#00504c' },
  { id: 'red', label: 'Red', value: '#d51e32' },
] as const;

export type ProductColorId = (typeof PRODUCT_COLORS)[number]['id'];
export type ProductColor = (typeof PRODUCT_COLORS)[number];
export type ProductSize = (typeof PRODUCT_SIZES)[number];
export type Product = {
  id: string;
  title: string;
  price: number;
  colorId: ProductColorId;
  description: string[];
};

export const PRODUCT_COLOR_BY_ID = {
  black: PRODUCT_COLORS[0],
  sage: PRODUCT_COLORS[1],
  white: PRODUCT_COLORS[2],
  teal: PRODUCT_COLORS[3],
  red: PRODUCT_COLORS[4],
} satisfies Record<ProductColorId, ProductColor>;

const description = [
  'Opt for a bold look with this T-shirt. With its iconic Tiger print on the chest, it is sure to turn heads. Pair it with jogging trousers and sneakers for a casual sportswear look.',
  'Short-sleeved T-shirt.',
  'Round neck.',
  'Tiger graphic on the chest.',
];

export const PRODUCTS: Product[] = [
  { id: 'tiger-medium-red', title: 'Tiger Medium', price: 250, colorId: 'red', description },
  { id: 'tiger-medium-teal', title: 'Tiger Medium', price: 250, colorId: 'teal', description },
  { id: 'tiger-medium-sage', title: 'Tiger Medium', price: 250, colorId: 'sage', description },
  { id: 'tiger-medium-black', title: 'Tiger Medium', price: 250, colorId: 'black', description },
  { id: 'tiger-medium-white', title: 'Tiger Medium', price: 250, colorId: 'white', description },
];

export function getProductById(id: string): Product {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) {
    throw new Error(`Product not found: ${id}`);
  }
  return product;
}
