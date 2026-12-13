import { useMemo, useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  PRODUCT_CATEGORIES,
  type Product,
  type ProductColorId,
  type ProductSize,
  getProductColor,
} from '../constants/productCatalog';
import { ProductDetailsView } from './ProductDetailsView';

import type { RootStackParamList } from '../navigation/RootStackParamList';
import { addItem } from '../store/cartSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  selectAccountProfile,
  selectCartCount,
  selectProducts,
} from '../store/selectors';

type ProductDetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'ProductDetails'>;

export function ProductDetailsScreen({ navigation, route }: ProductDetailsScreenProps) {
  const products = useAppSelector(selectProducts);
  const cartCount = useAppSelector(selectCartCount);
  const accountAvatarUrl = useAppSelector(selectAccountProfile)?.imageUrl ?? null;
  const dispatch = useAppDispatch();
  const initialProduct = products.find((product) => product.id === route.params.productId);
  if (!initialProduct) {
    throw new Error(`Product not found: ${route.params.productId}`);
  }

  const [selectedCategory, setSelectedCategory] = useState<string>(PRODUCT_CATEGORIES[0]);
  const [selectedProduct, setSelectedProduct] = useState<Product>(initialProduct);
  const [selectedColorId, setSelectedColorId] = useState<ProductColorId>(
    getProductColor(initialProduct, initialProduct.colorId).id,
  );
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddedToBag, setIsAddedToBag] = useState(false);
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  const selectedColor = getProductColor(selectedProduct, selectedColorId);
  const availableColors = selectedProduct.availableColors;
  const recommendations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      if (product.id === selectedProduct.id) return false;
      const colorLabel = getProductColor(product, product.colorId).label;
      return `${product.title} ${product.id} ${colorLabel}`.toLowerCase().includes(query);
    });
  }, [products, searchQuery, selectedProduct.id]);

  const selectProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedColorId(getProductColor(product, product.colorId).id);
    setSelectedSize(null);
    setIsAddedToBag(false);
  };

  const selectSize = (size: ProductSize) => {
    setSelectedSize(size);
    setIsAddedToBag(false);
  };

  const selectColor = (colorId: ProductColorId) => {
    const variant = products.find(
      (product) =>
        product.styleId === selectedProduct.styleId && product.colorId === colorId,
    );
    if (!variant) {
      throw new Error(`Product color variant not found: ${selectedProduct.styleId}/${colorId}`);
    }
    setSelectedProduct(variant);
    setSelectedColorId(colorId);
    setIsAddedToBag(false);
  };

  const addToBag = () => {
    if (!selectedSize) return;
    dispatch(
      addItem({
        productId: selectedProduct.id,
        colorId: selectedColorId,
        size: selectedSize,
      }),
    );
    setIsAddedToBag(true);
  };

  return (
    <ProductDetailsView
      accountAvatarUrl={accountAvatarUrl}
      availableColors={availableColors}
      bagCount={cartCount}
      isAddedToBag={isAddedToBag}
      isImageExpanded={isImageExpanded}
      onAddToBag={addToBag}
      onBackToListings={() => navigation.goBack()}
      onCategoryChange={setSelectedCategory}
      onCloseImage={() => setIsImageExpanded(false)}
      onColorSelect={selectColor}
      onExpandImage={() => setIsImageExpanded(true)}
      onOpenAccount={() => navigation.navigate('MyAccount')}
      onOpenCart={() => navigation.navigate('Cart')}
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
