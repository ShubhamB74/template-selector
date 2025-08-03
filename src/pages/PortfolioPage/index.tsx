import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { ProfileData } from '../../types/portfolio';
import { Template1Layout, Template2Layout } from '../../components/templates';
import { useProfiles } from '../../context/ProfileContext'; // Import useProfiles hook

const PortfolioPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { fetchProfileById } = useProfiles(); // Get method to retrieve profile from API
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      setError(null);
      if (id) {
        try {
          const foundProfile = await fetchProfileById(id); // Fetch from API
          if (foundProfile) {
            setProfileData(foundProfile);
          } else {
            setError('Profile not found.');
          }
        } catch (err: any) {
          setError(err.message || 'Failed to load profile.');
          console.error(err);
        }
      } else {
        setError('No profile ID provided.');
      }
      setLoading(false);
    };

    loadProfile();
  }, [id, fetchProfileById]); // Depend on fetchProfileById

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px', fontSize: '1.2em' }}>Loading portfolio...</div>;
  }

  if (error) {
    return <div style={{ textAlign: 'center', padding: '50px', color: 'red', fontSize: '1.2em' }}>Error: {error}</div>;
  }

  if (!profileData) {
    // This case should ideally not be reached if error is handled
    return <div style={{ textAlign: 'center', padding: '50px', fontSize: '1.2em' }}>Profile data is missing.</div>;
  }

  let LayoutComponent;
  switch (profileData.templateId) {
    case 'template1':
      LayoutComponent = Template1Layout;
      break;
    case 'template2':
      LayoutComponent = Template2Layout;
      break;
    default:
      return <div style={{ textAlign: 'center', padding: '50px', color: 'orange', fontSize: '1.2em' }}>Unknown template selected. Displaying default layout.</div>;
  }

  return (
    <div className={`portfolio-page-wrapper template-${profileData.templateId}`}>
      <LayoutComponent profileData={profileData} />
    </div>
  );
};

export default PortfolioPage;