import { Modal, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { ProductArtworkImage } from './ProductArtworkImage';

type ProductImageProps = {
  imageUrl: string;
  productName: string;
  width: number;
  height: number;
  expanded: boolean;
  onExpand: () => void;
  onClose: () => void;
};

export function ProductImage({
  imageUrl,
  productName,
  width,
  height,
  expanded,
  onExpand,
  onClose,
}: ProductImageProps) {
  return (
    <>
      <View style={[styles.frame, { width, height }]}>
        <ProductArtworkImage
          accessibilityLabel={productName}
          height={height * 0.94}
          imageUrl={imageUrl}
          width={width * 0.94}
        />
        <Pressable
          accessibilityLabel="View product image full screen"
          accessibilityRole="button"
          onPress={onExpand}
          style={styles.expandButton}
        >
          <Text style={styles.expandIcon}>⛶</Text>
        </Pressable>
      </View>
      <Modal animationType="fade" onRequestClose={onClose} visible={expanded}>
        <SafeAreaView style={styles.modal}>
          <Pressable
            accessibilityLabel="Close full-screen product image"
            accessibilityRole="button"
            onPress={onClose}
            style={styles.closeButton}
          >
            <Text style={styles.closeIcon}>×</Text>
          </Pressable>
          <View style={[styles.frame, { width, height }]}>
            <ProductArtworkImage
              accessibilityLabel={productName}
              height={height * 0.94}
              imageUrl={imageUrl}
              width={width * 0.94}
            />
          </View>
          <Text accessibilityRole="header" style={styles.modalTitle}>
            {productName}
          </Text>
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#f3f3f5',
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  expandButton: {
    alignItems: 'center',
    bottom: 4,
    height: 44,
    justifyContent: 'center',
    position: 'absolute',
    right: 4,
    width: 44,
  },
  expandIcon: {
    color: '#111111',
    fontSize: 24,
    fontWeight: '700',
  },
  modal: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    flex: 1,
    justifyContent: 'center',
  },
  closeButton: {
    alignItems: 'center',
    height: 48,
    justifyContent: 'center',
    position: 'absolute',
    right: 16,
    top: 16,
    width: 48,
    zIndex: 1,
  },
  closeIcon: {
    color: '#222222',
    fontSize: 36,
    lineHeight: 40,
  },
  modalTitle: {
    color: '#555555',
    fontSize: 16,
    marginTop: 16,
  },
});
