export type ProductCategory = "skin" | "merch";

export type LocalizedText = {
  ru: string;
  en: string;
};

export type Product = {
  id: string;
  slug: string;
  category: ProductCategory;
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  priceRub: number;
  image: string;
  tags: string[];
  featured?: boolean;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type Locale = "ru" | "en";
