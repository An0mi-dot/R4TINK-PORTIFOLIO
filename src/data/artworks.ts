export interface GalleryItem {
  id: string;
  label: string;
  imageUrl: string;
}

export const ARTWORKS: GalleryItem[] = Array.from({ length: 34 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return {
    id: `art-${num}`,
    label: `ARTE ${num}`,
    imageUrl: `./assets/gallery/art-${num}.webp`,
  };
});
