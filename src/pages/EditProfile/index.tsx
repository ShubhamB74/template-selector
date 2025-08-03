import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import PortfolioForm from '../PortfolioForm';
import { useProfiles } from '../../context/ProfileContext';
import type { ProfileData } from '../../types/portfolio';

const EditProfilePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { fetchProfileById } = useProfiles(); // Get method to retrieve profile from API
  const [profileToEdit, setProfileToEdit] = useState<ProfileData | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      setError(null);
      if (id) {
        try {
          const profile = await fetchProfileById(id); // Fetch from API
          if (profile) {
            setProfileToEdit(profile);
          } else {
            setError('Profile not found.');
          }
        } catch (err: any) {
          setError(err.message || 'Failed to load profile for editing.');
          console.error(err);
        }
      } else {
        setError('No profile ID provided.');
      }
      setLoading(false);
    };

    loadProfile();
  }, [id, fetchProfileById]);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading profile for editing...</div>;
  }

  if (error) {
    return <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>Error: {error}</div>;
  }

  if (!profileToEdit) {
    // This case should ideally not be reached if error is handled
    return <div style={{ textAlign: 'center', padding: '50px', color: 'red' }}>Profile not found for ID: {id}</div>;
  }

  return (
    <PortfolioForm initialData={profileToEdit} />
  );
};

export default EditProfilePage;