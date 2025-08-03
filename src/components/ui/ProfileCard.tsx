import React from 'react';
import type { ProfileData } from '../../types/portfolio'; 
import { useNavigate } from 'react-router-dom'; 

interface ProfileCardProps {
  professional: ProfileData;
  onViewPortfolio: (id: string) => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ professional, onViewPortfolio }) => {
  const navigate = useNavigate(); 

  const handleEditProfile = (id: string) => {
    navigate(`/edit-profile/${id}`); 
  };

  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        padding: '20px',
        backgroundColor: 'white',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <img
        src={professional.hero.profileImage || 'https://via.placeholder.com/100'}
        alt={professional.hero.name}
        style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginBottom: '15px' }}
      />
      <h3 style={{ fontSize: '1.4em', margin: '0 0 5px 0', color: '#333' }}>{professional.hero.name}</h3>
      <p style={{ fontSize: '1em', color: '#666', margin: '0 0 10px 0' }}>{professional.hero.title}</p>
      <p style={{ fontSize: '0.9em', color: '#888', margin: '0 0 15px 0', maxHeight: '60px', overflow: 'hidden' }}>{professional.aboutMe.bio}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '5px', marginBottom: '20px' }}>
        {professional.skills.slice(0, 3).map((skill, index) => ( 
          <span
            key={index}
            style={{
              backgroundColor: '#e9ecef',
              padding: '5px 10px',
              borderRadius: '15px',
              fontSize: '0.8em',
              color: '#555',
            }}
          >
            {skill.name}
          </span>
        ))}
        {professional.skills.length > 3 && (
          <span style={{ backgroundColor: '#e9ecef', padding: '5px 10px', borderRadius: '15px', fontSize: '0.8em', color: '#555' }}>
            +{professional.skills.length - 3} more
          </span>
        )}
      </div>
      <div style={{ display: 'flex', gap: '10px' }}> {/* Container for buttons */}
        <button
          onClick={() => onViewPortfolio(professional.id)}
          style={{
            padding: '10px 20px',
            fontSize: '1em',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
          }}
        >
          View Portfolio
        </button>
        <button
          onClick={() => handleEditProfile(professional.id)}
          style={{
            padding: '10px 20px',
            fontSize: '1em',
            backgroundColor: '#ffc107', /* Warning yellow */
            color: '#333',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
          }}
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
};