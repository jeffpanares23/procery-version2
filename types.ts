
export type Category = 
  | 'AI & GPT Prompt Packs'
  | 'Website & Layout Templates'
  | 'SEO / SMM Toolkits'
  | 'Branding & Content Kits'
  | 'Internal Business Tools';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  idealFor: string;
  shortDescription: string;
  problemSolved: string;
  whatYouGet: string[];
  whoThisIsFor: string;
  whoThisIsNotFor: string;
  timeSaved: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
