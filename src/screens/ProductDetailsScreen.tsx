import { useMemo, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  PRODUCT_CATEGORIES,
  PRODUCT_COLOR_BY_ID,
  PRODUCT_COLORS,
  PRODUCTS,
  PRODUCT_SIZES,
  type Product,
  type ProductColorId,
  type ProductSize,
  getProductById,
} from '../constants/productCatalog';
import { ProductDetailsView } from './ProductDetailsView';

import type { RootStackParamList } from '../navigation/RootStackParamList';

type ProductDetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'ProductDetails'>;

export function ProductDetailsScreen({ navigation, route }: ProductDetailsScreenProps) {
  const initialProduct = getProductById(route.params.productId);
  const [selectedCategory, setSelectedCategory] = useState<string>(PRODUCT_CATEGORIES[0]);
  const [selectedProduct, setSelectedProduct] = useState<Product>(initialProduct);
  const [selectedColorId, setSelectedColorId] = useState<ProductColorId>(
    initialProduct.colorId,
  );
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [bagCount, setBagCount] = useState(0);
  const [isAddedToBag, setIsAddedToBag] = useState(false);
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  const selectedColor = PRODUCT_COLOR_BY_ID[selectedColorId];
  const availableColors = PRODUCT_COLORS.filter((color) => color.id !== 'red');
  const recommendations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (product.id === selectedProduct.id) return false;
      const colorLabel = PRODUCT_COLOR_BY_ID[product.colorId].label;
      return `${product.title} ${product.id} ${colorLabel}`.toLowerCase().includes(query);
    });
  }, [searchQuery, selectedProduct.id]);

  const selectProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedColorId(product.colorId);
    setSelectedSize(null);
    setIsAddedToBag(false);
  };

  const selectSize = (size: ProductSize) => {
    setSelectedSize(size);
    setIsAddedToBag(false);
  };

  const selectColor = (colorId: ProductColorId) => {
    setSelectedColorId(colorId);
    setIsAddedToBag(false);
  };

  const addToBag = () => {
    if (!selectedSize) return;
    setBagCount((count) => count + 1);
    setIsAddedToBag(true);
  };

  return (
    <ProductDetailsView
      availableColors={availableColors}
      bagCount={bagCount}
      isAddedToBag={isAddedToBag}
      isImageExpanded={isImageExpanded}
      onAddToBag={addToBag}
      onBackToListings={() => navigation.goBack()}
      onCategoryChange={setSelectedCategory}
      onCloseImage={() => setIsImageExpanded(false)}
      onColorSelect={selectColor}
      onExpandImage={() => setIsImageExpanded(true)}
      onSearchChange={setSearchQuery}
      onSelectProduct={selectProduct}
      onSizeSelect={selectSize}
      recommendations={recommendations}
      searchQuery={searchQuery}
      selectedCategory={selectedCategory}
      selectedColor={selectedColor}
      selectedProduct={selectedProduct}
      selectedProductId={selectedProduct.id}
      selectedSize={selectedSize}
    />
  );
}
