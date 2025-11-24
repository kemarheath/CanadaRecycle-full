import { Type } from "@google/genai";

export interface RecycleItem {
  id: string;
  type: string;
  condition: string;
  quantity: number;
  age?: number; // Age in years
  brand?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface ImpactData {
  category: string;
  value: number;
  unit: string;
  fill: string;
}

export interface ImpactResponse {
  co2SavedKg: number;
  preciousMetalsGrams: number;
  toxicWastePreventedKg: number;
  description: string;
}

export interface VehicleDetails {
  make: string;
  model: string;
  year: string;
  condition: string;
  mileage: string;
}

export interface ImpactStory {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  category: 'Electronics' | 'Vehicle';
}

// Enums for UI state
export enum AppView {
  HOME = 'HOME',
  ELECTRONICS = 'ELECTRONICS',
  VEHICLES = 'VEHICLES',
  IMPACT = 'IMPACT',
  CONTACT = 'CONTACT'
}