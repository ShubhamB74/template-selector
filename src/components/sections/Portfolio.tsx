import React from 'react';
import type { Project } from '../../types/portfolio';

interface PortfolioProps {
  data: Project[];
}

const Portfolio: React.FC<PortfolioProps> = ({ data }) => {
  return (
    <section className="portfolio-section" style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', background: '#f0f0f0' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2em', marginBottom: '30px' }}>My Work</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {data.map((project, index) => (
          <div
            key={index}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
              backgroundColor: 'white',
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '1.4em', marginBottom: '10px' }}>{project.title}</h3>
              <p style={{ color: '#666', marginBottom: '15px' }}>{project.description}</p>
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none', fontWeight: 'bold' }}>
                  View Project &rarr;
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;