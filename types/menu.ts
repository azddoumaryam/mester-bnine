export type MenuCategory =
  | 'Pizza'
  | 'Pâtes'
  | 'Salades'
  | 'Sandwiches'
  | 'Boissons'
  | 'Jus'
  | 'Milkshake'
  | 'Detox'
  | 'Crêpes'
  | 'Glaces';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  image: string;
  category: MenuCategory;
  featured?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
}

export interface MenuSection {
  category: MenuCategory;
  items: MenuItem[];
}
