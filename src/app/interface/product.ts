export interface ProductInterface {
  id: string;
  _id?: string;
  name?: string;
  slug?: string;
  description: string;
  category: string;
  price?: number;
  discount?: number;
  stock?: number;
  weight?: number;
  availableStock: number;
  images: {
    id: string;
    _id: string;
    url: string;
    alt: string;
    isPrimary: boolean;
  }[];
  [key: string]: any;
}
