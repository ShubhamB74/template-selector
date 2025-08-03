import React from 'react';
import type { AboutMeData } from '../../types/portfolio';

interface AboutMeProps {
  data: AboutMeData;
}

const AboutMe: React.FC<AboutMeProps> = ({ data }) => {
  return (
    <section className="about-me-section" style={{ padding: '40px 20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2em', marginBottom: '30px' }}>About Me</h2>
      <p style={{ lineHeight: '1.6', marginBottom: '20px' }}>{data.bio}</p>
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '20px' }}>
        <p><strong>Email:</strong> <a href={`mailto:${data.email}`}>{data.email}</a></p>
        <p><strong>Phone:</strong> <a href={`tel:${data.phone}`}>{data.phone}</a></p>
        <p><strong>Location:</strong> {data.location}</p>
      </div>
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        {data.socials.linkedin && <a href={data.socials.linkedin} target="_blank" rel="noopener noreferrer" style={{ margin: '0 10px', textDecoration: 'none', color: '#0077B5' }}>LinkedIn</a>}
        {data.socials.github && <a href={data.socials.github} target="_blank" rel="noopener noreferrer" style={{ margin: '0 10px', textDecoration: 'none', color: '#333' }}>GitHub</a>}
        {data.socials.twitter && <a href={data.socials.twitter} target="_blank" rel="noopener noreferrer" style={{ margin: '0 10px', textDecoration: 'none', color: '#1DA1F2' }}>Twitter</a>}
      </div>
    </section>
  );
};

export default AboutMe;