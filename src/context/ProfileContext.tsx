import React, { createContext, useState, useContext, type ReactNode, useEffect, useCallback } from 'react';
import type { ProfileData } from '../types/portfolio';

// Base URL for your JSON Server API
const API_BASE_URL = 'http://localhost:3000/profiles';

// Define the shape of the context value
interface ProfileContextType {
  profiles: ProfileData[]; // The cached list of profiles (updated after create/update)
  fetchProfileById: (id: string) => Promise<ProfileData | undefined>; // Function to fetch single profile
  addProfile: (newProfile: Omit<ProfileData, 'id'>) => Promise<ProfileData>; // Omit 'id' as backend generates it
  updateProfile: (updatedProfile: ProfileData) => Promise<ProfileData>; // Function to update profile
  loading: boolean; // Loading state for initial fetch of all profiles
  error: string | null; // Error state for initial fetch
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

interface ProfileProviderProps {
  children: ReactNode;
}

export const ProfileProvider: React.FC<ProfileProviderProps> = ({ children }) => {
  const [profiles, setProfiles] = useState<ProfileData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Function to fetch all profiles (for ProfessionalsList)
  const fetchAllProfiles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: ProfileData[] = await response.json();
      setProfiles(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch profiles.');
      console.error('Failed to fetch profiles:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch all profiles on initial mount of the provider
  useEffect(() => {
    fetchAllProfiles();
  }, [fetchAllProfiles]); // Re-run if fetchAllProfiles dependency changes (it won't in this case)

  // Function to fetch a single profile by ID (for PortfolioPage and EditProfilePage)
  const fetchProfileById = useCallback(async (id: string): Promise<ProfileData | undefined> => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`);
      if (!response.ok) {
        if (response.status === 404) {
          return undefined; // Not found
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: ProfileData = await response.json();
      return data;
    } catch (err: any) {
      console.error(`Failed to fetch profile ${id}:`, err);
      // It's crucial to distinguish between a 404 and other errors
      // For now, we'll return undefined on any fetch error for simplicity at this level
      return undefined;
    }
  }, []);

  // Function to add a new profile
  const addProfile = useCallback(async (newProfile: Omit<ProfileData, 'id'>): Promise<ProfileData> => {
    const response = await fetch(API_BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProfile),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const createdProfile: ProfileData = await response.json();
    setProfiles((prevProfiles) => [...prevProfiles, createdProfile]); // Update local cache
    return createdProfile;
  }, []);

  // Function to update an existing profile
  const updateProfile = useCallback(async (updatedProfile: ProfileData): Promise<ProfileData> => {
    const response = await fetch(`${API_BASE_URL}/${updatedProfile.id}`, {
      method: 'PUT', // PUT replaces the entire resource. Use PATCH for partial updates.
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedProfile),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: ProfileData = await response.json();
    setProfiles((prevProfiles) =>
      prevProfiles.map((profile) =>
        profile.id === data.id ? data : profile // Update the specific profile in local cache
      )
    );
    return data;
  }, []);

  const contextValue: ProfileContextType = {
    profiles,
    fetchProfileById,
    addProfile,
    updateProfile,
    loading,
    error,
  };

  return (
    <ProfileContext.Provider value={contextValue}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfiles = () => {
  const context = useContext(ProfileContext);
  if (context === undefined) {
    throw new Error('useProfiles must be used within a ProfileProvider');
  }
  return context;
};


