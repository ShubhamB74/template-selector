import React from 'react';
import type { Service } from '../../types/portfolio';

interface ServicesProps {
  data: Service[];
}

const Services: React.FC<ServicesProps> = ({ data }) => {
  return (
    <section className="services-section" style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2em', marginBottom: '30px' }}>Services</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {data.map((service, index) => (
          <div
            key={index}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '20px',
              textAlign: 'center',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
            }}
          >
            {service.icon && <img src={service.icon} alt={`${service.title} icon`} style={{ width: '50px', height: '50px', marginBottom: '15px' }} />}
            <h3 style={{ fontSize: '1.3em', marginBottom: '10px' }}>{service.title}</h3>
            <p style={{ color: '#666' }}>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;