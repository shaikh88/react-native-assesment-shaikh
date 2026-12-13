import { TigerShirtArtwork } from '../assets/TigerShirtArtwork';

type ProductArtworkImageProps = {
  imageId: string;
  color: string;
  width: number;
  height: number;
};

export function ProductArtworkImage({
  imageId,
  color,
  width,
  height,
}: ProductArtworkImageProps) {
  if (imageId !== 'tiger-shirt') {
    throw new Error(`Product artwork not found: ${imageId}`);
  }

  return <TigerShirtArtwork color={color} height={height} width={width} />;
}
