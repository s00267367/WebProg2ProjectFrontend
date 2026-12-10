export interface IIngredient {
  name: string;
  quantity: string;
}

export interface IAllergen {
  name: string;
  ingredients: string[];
}

interface IAvailability {
  menu: string;
  special: boolean;
}

export interface IDishOwner {
  _id: string;
  name: string;
}

export interface IDish {
  ownerId?: IDishOwner;
  _id: string,
  name: string;
  price: number;
  ingredients: IIngredient[];
  allergens: IAllergen[];
  availability: IAvailability;
}

export interface CreateDishDto {
  name: string;
  price: number;
  availability: IAvailability;
  ingredients: IIngredient[];
  allergens: IAllergen[];
}

export interface UpdateDishDto {
  name: string;
  price: number;
  availability: IAvailability;
  ingredients: IIngredient[];
  allergens: IAllergen[];
}

export const MENU_OPTIONS = ['breakfast', 'lunch', 'dinner', 'dessert'] as const;
