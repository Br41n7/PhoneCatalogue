
export enum CategoryType {
  PHONES = 'Phones',
  LAPTOPS = 'Laptops',
  COSMETICS = 'Cosmetics',
  FURNITURE = 'Furniture'
}

export interface Product {
  id: string;
  name: string;
  category: CategoryType;
  price: number;
  description: string;
  image: string;
  specs?: string[];
  vendor: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface UserDetails {
  name: string;
  phone: string;
  address: string;
}
