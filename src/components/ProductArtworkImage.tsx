import { Image, StyleSheet } from 'react-native';

type ProductArtworkImageProps = {
  accessibilityLabel: string;
  imageUrl: string;
  width: number;
  height: number;
};

export function ProductArtworkImage({
  accessibilityLabel,
  imageUrl,
  width,
  height,
}: ProductArtworkImageProps) {
  return (
    <Image
      accessibilityLabel={accessibilityLabel}
      accessible
      resizeMode="contain"
      source={{ uri: imageUrl }}
      style={[styles.image, { height, width }]}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: 'transparent',
  },
});
