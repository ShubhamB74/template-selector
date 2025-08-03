import React from 'react';
import type { ContactData } from '../../types/portfolio';

interface ContactProps {
  data: ContactData;
}

const Contact: React.FC<ContactProps> = ({ data }) => {
  return (
    <section className="contact-section" style={{ padding: '40px 20px', maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2em', marginBottom: '30px' }}>Contact Me</h2>
      <p style={{ fontSize: '1.1em', marginBottom: '25px' }}>{data.messageText}</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', minWidth: '250px' }}>
          <h3>Email</h3>
          <p><a href={`mailto:${data.email}`} style={{ color: '#007bff', textDecoration: 'none' }}>{data.email}</a></p>
        </div>
        <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', minWidth: '250px' }}>
          <h3>Phone</h3>
          <p><a href={`tel:${data.phone}`} style={{ color: '#007bff', textDecoration: 'none' }}>{data.phone}</a></p>
        </div>
      </div>
    </section>
  );
};

export default Contact;