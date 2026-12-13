import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { AddToBagButton } from '../components/AddToBagButton';
import { CategoryNavigation } from '../components/CategoryNavigation';
import { ColorSelector } from '../components/ColorSelector';
import { ProductDescription } from '../components/ProductDescription';
import { ProductImage } from '../components/ProductImage';
import { ProductRecommendations } from '../components/ProductRecommendations';
import { ProductSearch } from '../components/ProductSearch';
import { ProductTitle } from '../components/ProductTitle';
import { SizeSelector } from '../components/SizeSelector';
import { StoreHeader } from '../components/StoreHeader';
import { BackButton } from '../components/BackButton';
import {
  PRODUCT_CATEGORIES,
  type Product,
  type ProductColor,
  type ProductColorId,
  type ProductSize,
} from '../constants/productCatalog';

type ProductDetailsViewProps = {
  accountAvatarUrl: string | null;
  availableColors: readonly ProductColor[];
  bagCount: number;
  isAddedToBag: boolean;
  isImageExpanded: boolean;
  onAddToBag: () => void;
  onBackToListings: () => void;
  onCategoryChange: (category: string) => void;
  onCloseImage: () => void;
  onColorSelect: (colorId: ProductColorId) => void;
  onExpandImage: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
  onSearchChange: (query: string) => void;
  onSelectProduct: (product: Product) => void;
  onSizeSelect: (size: ProductSize) => void;
  recommendations: readonly Product[];
  searchQuery: string;
  selectedCategory: string;
  selectedColor: ProductColor;
  selectedProduct: Product;
  selectedProductId: string;
  selectedSize: ProductSize | null;
};

export function ProductDetailsView({
  accountAvatarUrl,
  availableColors,
  bagCount,
  isAddedToBag,
  isImageExpanded,
  onAddToBag,
  onBackToListings,
  onCategoryChange,
  onCloseImage,
  onColorSelect,
  onExpandImage,
  onOpenAccount,
  onOpenCart,
  onSearchChange,
  onSelectProduct,
  onSizeSelect,
  recommendations,
  searchQuery,
  selectedCategory,
  selectedColor,
  selectedProduct,
  selectedProductId,
  selectedSize,
}: ProductDetailsViewProps) {
  const { width } = useWindowDimensions();
  const imageWidth = Math.max(0, Math.min(width - 48, 410));
  const imageHeight = imageWidth * 1.07;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.page}>
          <View style={styles.backButton}>
            <BackButton
              accessibilityLabel="Back to product listings"
              label="Back to products"
              onPress={onBackToListings}
            />
          </View>
          <StoreHeader
            accountAvatarUrl={accountAvatarUrl}
            cartCount={bagCount}
            onOpenAccount={onOpenAccount}
            onOpenCart={onOpenCart}
          />
          <CategoryNavigation
            categories={PRODUCT_CATEGORIES}
            onSelectCategory={onCategoryChange}
            selectedCategory={selectedCategory}
          />
          <View style={styles.search}>
            <ProductSearch onChangeQuery={onSearchChange} query={searchQuery} />
          </View>

          <ProductImage
            expanded={isImageExpanded}
            height={imageHeight}
            imageUrl={selectedProduct.imageUrl}
            onClose={onCloseImage}
            onExpand={onExpandImage}
            productName={`${selectedProduct.title} ${selectedColor.label}`}
            width={imageWidth}
          />

          <View style={styles.details}>
            <ProductTitle
              price={selectedProduct.price}
              title={`${selectedProduct.title} ${selectedColor.label}`}
            />
            <SizeSelector
              onSelectSize={onSizeSelect}
              selectedSize={selectedSize}
              sizes={selectedProduct.availableSizes}
            />
            <ColorSelector
              colors={availableColors}
              onSelectColor={onColorSelect}
              selectedColorId={selectedColor.id}
            />
            <AddToBagButton
              bagCount={bagCount}
              isAdded={isAddedToBag}
              onPress={onAddToBag}
              selectedSize={selectedSize}
            />
            <ProductDescription paragraphs={selectedProduct.description} />
            <ProductRecommendations
              onSelectProduct={onSelectProduct}
              products={recommendations}
              searchQuery={searchQuery}
              selectedProductId={selectedProductId}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  page: {
    alignSelf: 'center',
    maxWidth: 480,
    paddingBottom: 28,
    width: '100%',
  },
  search: {
    marginBottom: 25,
    marginTop: 2,
  },
  backButton: {
    paddingHorizontal: 16,
  },
  details: {
    paddingHorizontal: 24,
  },
});
