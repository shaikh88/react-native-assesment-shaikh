import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { CategoryNavigation } from '../components/CategoryNavigation';
import { ColorSelector } from '../components/ColorSelector';
import { ProductArtwork } from '../components/ProductArtwork';
import { ProductRecommendations } from '../components/ProductRecommendations';
import { ProductSearch } from '../components/ProductSearch';
import { SizeSelector } from '../components/SizeSelector';
import {
  PRODUCT_CATEGORIES,
  PRODUCT_COLORS,
  PRODUCTS,
  PRODUCT_SIZES,
  type Product,
  type ProductColorId,
  type ProductSize,
} from '../constants/productCatalog';

export function ProductDetailsScreen() {
  const { width } = useWindowDimensions();
  const [selectedCategory, setSelectedCategory] = useState<string>(PRODUCT_CATEGORIES[0]);
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [selectedColorId, setSelectedColorId] = useState<ProductColorId>(PRODUCTS[0].colorId);
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [bagCount, setBagCount] = useState(0);
  const [isAddedToBag, setIsAddedToBag] = useState(false);
  const [isImageExpanded, setIsImageExpanded] = useState(false);

  const selectedColor =
    PRODUCT_COLORS.find((color) => color.id === selectedColorId) ?? PRODUCT_COLORS[0];
  const imageWidth = Math.max(0, Math.min(width - 48, 410));
  const imageHeight = imageWidth * 1.07;

  const recommendations = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (product.id === selectedProduct.id) return false;
      const color = PRODUCT_COLORS.find((item) => item.id === product.colorId);
      return `${product.title} ${product.id} ${color?.label ?? ''}`.toLowerCase().includes(query);
    });
  }, [searchQuery, selectedProduct.id]);

  const selectProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedColorId(product.colorId);
    setSelectedSize(null);
    setIsAddedToBag(false);
  };

  const addToBag = () => {
    if (!selectedSize) return;
    setBagCount((count) => count + 1);
    setIsAddedToBag(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.page}>
          <Text accessibilityRole="header" style={styles.logo}>
            LOGO
          </Text>
          <CategoryNavigation
            categories={PRODUCT_CATEGORIES}
            onSelectCategory={setSelectedCategory}
            selectedCategory={selectedCategory}
          />
          <View style={styles.search}>
            <ProductSearch onChangeQuery={setSearchQuery} query={searchQuery} />
          </View>

          <ProductArtwork
            color={selectedColor.value}
            expanded={isImageExpanded}
            height={imageHeight}
            onClose={() => setIsImageExpanded(false)}
            onExpand={() => setIsImageExpanded(true)}
            productName={`${selectedProduct.title} ${selectedColor.label}`}
            width={imageWidth}
          />

          <View style={styles.details}>
            <Text accessibilityRole="header" style={styles.productTitle}>
              {selectedProduct.title} {selectedColor.label}
            </Text>
            <Text style={styles.price}>AED {selectedProduct.price}</Text>

            <SizeSelector
              onSelectSize={(size) => {
                setSelectedSize(size);
                setIsAddedToBag(false);
              }}
              selectedSize={selectedSize}
              sizes={PRODUCT_SIZES}
            />
            <ColorSelector
              colors={PRODUCT_COLORS.filter((color) => color.id !== 'red')}
              onSelectColor={(colorId) => {
                setSelectedColorId(colorId);
                setIsAddedToBag(false);
              }}
              selectedColorId={selectedColorId}
            />

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: selectedSize === null }}
              disabled={selectedSize === null}
              onPress={addToBag}
              style={[styles.addButton, selectedSize && styles.enabledAddButton]}
            >
              <Text style={[styles.addButtonText, selectedSize && styles.enabledAddButtonText]}>
                {isAddedToBag ? `ADDED TO BAG (${bagCount})` : 'ADD TO BAG'}
              </Text>
            </Pressable>

            <Text accessibilityRole="header" style={styles.sectionTitle}>
              DESCRIPTION
            </Text>
            <Text style={styles.description}>
              {selectedProduct.description.join('\n\n')}
            </Text>

            <ProductRecommendations
              colors={PRODUCT_COLORS}
              onSelectProduct={selectProduct}
              products={recommendations}
              searchQuery={searchQuery}
              selectedProductId={selectedProduct.id}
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
  logo: {
    alignSelf: 'center',
    color: '#050505',
    fontSize: 61,
    fontWeight: '900',
    letterSpacing: -3,
    lineHeight: 76,
    marginBottom: 22,
    marginTop: 10,
  },
  search: {
    marginBottom: 25,
    marginTop: 2,
  },
  details: {
    paddingHorizontal: 24,
  },
  productTitle: {
    color: '#5d5d5d',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 18,
  },
  price: {
    color: '#666666',
    fontSize: 16,
    fontWeight: '300',
    marginTop: 4,
  },
  addButton: {
    alignItems: 'center',
    backgroundColor: '#e5e5e5',
    borderRadius: 4,
    height: 48,
    justifyContent: 'center',
    marginTop: 13,
  },
  enabledAddButton: {
    backgroundColor: '#222222',
  },
  addButtonText: {
    color: '#929292',
    fontSize: 12,
    fontWeight: '600',
  },
  enabledAddButtonText: {
    color: '#ffffff',
  },
  sectionTitle: {
    color: '#5e5e5e',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 18,
  },
  description: {
    color: '#858585',
    fontSize: 12,
    fontWeight: '300',
    lineHeight: 18,
  },
});
