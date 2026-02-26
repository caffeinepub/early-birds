export enum ProductCategory {
  Clothes = 'Clothes',
  Shoes = 'Shoes',
  Accessories = 'Accessories',
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  imageUrl: string;
  isNew?: boolean;
  isBestseller?: boolean;
}

export const categoryColors: Record<ProductCategory, { bg: string; text: string; border: string }> = {
  [ProductCategory.Clothes]: {
    bg: 'bg-brand-coral',
    text: 'text-white',
    border: 'border-brand-coral',
  },
  [ProductCategory.Shoes]: {
    bg: 'bg-brand-orange',
    text: 'text-white',
    border: 'border-brand-orange',
  },
  [ProductCategory.Accessories]: {
    bg: 'bg-brand-hotpink',
    text: 'text-white',
    border: 'border-brand-hotpink',
  },
};
