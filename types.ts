
export interface Dish {
  id: string;
  name: string;
  description: string;
  visualDescription: string;
  calories: number;
  protein: number;
  carbs: number;
  imagePlaceholder: string;
}

export interface Restaurant {
  id: string;
  name: string;
  style: string;
  dishes: Dish[];
}

export interface RegionData {
  id: string;
  name: string; // e.g., "São Paulo - Jardins"
  keywords: string[]; // For basic matching
  restaurants: Restaurant[];
}

export type Sender = 'user' | 'bot';

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
  // Optional payloads for rich UI
  restaurantOptions?: Restaurant[];
  dishOptions?: Dish[];
  selectedRestaurantName?: string;
}

export interface User {
  name: string;
  email: string;
}
