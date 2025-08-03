import React from 'react';
import type { Testimonial } from '../../types/portfolio';

interface TestimonialsProps {
  data: Testimonial[];
}

const Testimonials: React.FC<TestimonialsProps> = ({ data }) => {
  return (
    <section className="testimonials-section" style={{ padding: '40px 20px', maxWidth: '900px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2em', marginBottom: '30px' }}>What Clients Say</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
        {data.map((testimonial, index) => (
          <div
            key={index}
            style={{
              border: '1px solid #eee',
              borderRadius: '8px',
              padding: '25px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
              backgroundColor: 'white',
              fontStyle: 'italic',
              position: 'relative',
            }}
          >
            <p style={{ marginBottom: '15px', color: '#555' }}>"{testimonial.quote}"</p>
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '20px' }}>
              {testimonial.clientImage && (
                <img
                  src={testimonial.clientImage}
                  alt={testimonial.clientName}
                  style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', marginRight: '15px' }}
                />
              )}
              <div>
                <p style={{ fontWeight: 'bold', margin: '0' }}>{testimonial.clientName}</p>
                {testimonial.clientTitle && <p style={{ fontSize: '0.9em', color: '#888', margin: '0' }}>{testimonial.clientTitle}</p>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;