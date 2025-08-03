import React from 'react';
import type { HeroSectionData } from '../../types/portfolio';

interface HeroSectionProps {
  data: HeroSectionData;
  style?: React.CSSProperties; 
}

const HeroSection: React.FC<HeroSectionProps> = ({ data, style }) => { 
  return (
    <section className="hero-section" style={{ ...style, textAlign: 'center', padding: '50px 20px', background: '#f0f0f0' }}> {/* Apply style prop */}
      <img
        src={data.profileImage}
        alt={`${data.name}'s profile`}
        style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', marginBottom: '20px' }}
      />
      <h1 style={{ fontSize: '3em', margin: '10px 0' }}>{data.name}</h1>
      <h2 style={{ fontSize: '1.5em', color: '#555', margin: '5px 0' }}>{data.title}</h2>
      <p style={{ fontSize: '1.2em', color: '#777' }}>{data.tagline}</p>
    </section>
  );
};

export default HeroSection;