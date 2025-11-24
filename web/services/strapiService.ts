import { RecycleItem, ImpactResponse } from "../types";

const STRAPI_URL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337';
const API_URL = `${STRAPI_URL}/api`;

// Helper function to handle API responses
async function handleResponse(response: Response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
}

// ============ IMPACT STORIES ============
export interface StrapiImpactStory {
  id: number;
  documentId: string;
  title: string;
  description: string;
  imageUrl: string;
  category: 'Electronics' | 'Vehicle';
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export async function getImpactStories(): Promise<StrapiImpactStory[]> {
  try {
    const response = await fetch(`${API_URL}/impact-stories?populate=*&sort=createdAt:desc`);
    const data = await handleResponse(response);
    return data.data;
  } catch (error) {
    console.error('Error fetching impact stories:', error);
    return [];
  }
}

// ============ DROP-OFF LOCATIONS ============
export interface StrapiDropoffLocation {
  id: number;
  documentId: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  latitude?: number;
  longitude?: number;
  phoneNumber?: string;
  operatingHours?: string;
  isActive: boolean;
  acceptedItems: string[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export async function getDropoffLocations(): Promise<StrapiDropoffLocation[]> {
  try {
    const response = await fetch(`${API_URL}/dropoff-locations?filters[isActive][$eq]=true&sort=name:asc`);
    const data = await handleResponse(response);
    return data.data;
  } catch (error) {
    console.error('Error fetching dropoff locations:', error);
    return [];
  }
}

// ============ SITE STATISTICS ============
export interface StrapiSiteStats {
  itemsRecycled: number;
  vehiclesDonated: number;
  co2Saved: number;
}

export async function getSiteStatistics(): Promise<StrapiSiteStats | null> {
  try {
    const response = await fetch(`${API_URL}/site-statistic`);
    const data = await handleResponse(response);
    return data.data;
  } catch (error) {
    console.error('Error fetching site statistics:', error);
    return null;
  }
}

// ============ ELECTRONICS SUBMISSION ============
export interface ElectronicsSubmissionData {
  submissionType: 'pickup' | 'dropoff';
  items: {
    type: string;
    brand?: string;
    quantity: number;
    condition: string;
    age: number;
  }[];
  impactData?: {
    co2SavedKg: number;
    preciousMetalsGrams: number;
    toxicWastePreventedKg: number;
    description: string;
  };
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  street?: string;
  city?: string;
  province?: string;
  postalCode?: string;
  preferredDate?: string;
  preferredTimeSlot?: string;
  notes?: string;
}

export async function submitElectronicsRecycling(data: ElectronicsSubmissionData) {
  try {
    const response = await fetch(`${API_URL}/electronics-submissions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data }),
    });
    
    const result = await handleResponse(response);
    console.log('✅ Electronics submission created:', result.data.referenceId);
    return result.data;
  } catch (error) {
    console.error('Error submitting electronics:', error);
    throw error;
  }
}

// ============ VEHICLE DONATION ============
export interface VehicleDonationData {
  year: number;
  make: string;
  model: string;
  condition: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  pickupDate: string;
  pickupTimeSlot: string;
  aiImpactAnalysis?: string;
  notes?: string;
}

export async function submitVehicleDonation(data: VehicleDonationData) {
  try {
    const response = await fetch(`${API_URL}/vehicle-donations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data }),
    });
    
    const result = await handleResponse(response);
    console.log('✅ Vehicle donation created:', result.data.referenceId);
    return result.data;
  } catch (error) {
    console.error('Error submitting vehicle donation:', error);
    throw error;
  }
}

// ============ CHAT MESSAGES (Optional) ============
export async function logChatMessage(sessionId: string, role: 'user' | 'model', text: string, isError: boolean = false) {
  try {
    const response = await fetch(`${API_URL}/chat-messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: {
          sessionId,
          role,
          text,
          isError,
        },
      }),
    });
    
    await handleResponse(response);
  } catch (error) {
    // Silent fail for chat logging
    console.warn('Failed to log chat message:', error);
  }
}
