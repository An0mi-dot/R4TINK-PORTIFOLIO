export type PageId = 'commissions' | 'gallery' | 'about';

export type ArtworkCategory = 'OCS' | 'FANART' | 'FURRY';
export type ArtworkStyle = 'SIMPLES' | 'DETALHADO';

export interface Artwork {
  id: string;
  title: string;
  category: ArtworkCategory;
  style: ArtworkStyle;
  imageUrl: string;
  year?: string;
  description?: string;
}

export interface PriceTier {
  id: string;
  style: 'SIMPLES' | 'DETALHADO';
  type: 'BUSTO' | 'HALF BODY' | 'FULL BODY';
  price: number;
}
