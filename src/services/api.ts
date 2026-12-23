// API Service for Django Backend

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export interface CompanyInfo {
  id: string;
  name: string;
  tagline: string;
  description: string;
  // Hero Section
  hero_title: string;
  hero_subtitle: string;
  hero_image: string | null;
  // Who We Are Section
  who_we_are_image: string | null;
  years_experience: number;
  projects_completed: number;
  total_built_area: string;
  // Contact Section
  contact_email: string;
  contact_phone: string;
  contact_address: string;
  // Footer Social Media
  instagram_url: string;
  facebook_url: string;
  linkedin_url: string;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  name: string;
  logo: string;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  message: string;
  created_at?: string;
}

function extractErrorMessage(errorData: unknown, fallback: string): string {
  if (errorData && typeof errorData === 'object') {
    const data = errorData as Record<string, unknown>;
    if (typeof data.detail === 'string') return data.detail;
    for (const value of Object.values(data)) {
      if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
      if (typeof value === 'string') return value;
    }
  }
  return fallback;
}

// Shared in-flight request so every section uses one GET /company/ per page load.
let companyInfoRequest: Promise<CompanyInfo> | null = null;

// API calls
export const api = {
  // Get company information
  getCompanyInfo: (): Promise<CompanyInfo> => {
    if (!companyInfoRequest) {
      companyInfoRequest = fetch(`${API_BASE_URL}/company/`)
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Failed to fetch company info: ${response.statusText}`);
          }
          return response.json() as Promise<CompanyInfo>;
        })
        .catch((err) => {
          companyInfoRequest = null;
          throw err;
        });
    }
    return companyInfoRequest;
  },

  // Get all projects
  getProjects: async (): Promise<Project[]> => {
    const response = await fetch(`${API_BASE_URL}/projects/`);
    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.statusText}`);
    }
    return response.json();
  },

  // Get all clients
  getClients: async (): Promise<Client[]> => {
    const response = await fetch(`${API_BASE_URL}/clients/`);
    if (!response.ok) {
      throw new Error(`Failed to fetch clients: ${response.statusText}`);
    }
    return response.json();
  },

  // Submit contact message
  submitContactMessage: async (message: ContactMessage): Promise<ContactMessage> => {
    const response = await fetch(`${API_BASE_URL}/contact/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(message),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(
        extractErrorMessage(
          errorData,
          `Failed to submit contact message: ${response.statusText}`
        )
      );
    }
    return response.json();
  },
};
