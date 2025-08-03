import React from 'react';
import { useNavigate } from 'react-router-dom';

// Define a simple interface for template data
interface Template {
  id: string;
  name: string;
  description: string;
  image: string; // URL to the template preview image
}

const templates: Template[] = [
  {
    id: 'template1',
    name: 'Modern & Clean',
    description: 'A sleek, modern design with a clean layout and prominent hero section.',
    image: '/images/simple.jpg', // Replace with actual image
  },
  {
    id: 'template2',
    name: 'Dynamic & Grid',
    description: 'A dynamic split-screen layout featuring a timeline for skills and a masonry grid for projects.',
    image: '/images/creative.jpg', // Replace with actual image
  },
];

const TemplateSelection: React.FC = () => {
  const navigate = useNavigate();

  const handleSelectTemplate = (templateId: string) => {
    console.log(`Selected Template: ${templateId}`);
    // In a real app, you might save this selection to context/state
    // Then navigate to the portfolio form
    navigate('/create-portfolio'); // Navigate to the form after selection
  };

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2.5em', marginBottom: '30px' }}>Choose Your Portfolio Template</h1>
      <p style={{ fontSize: '1.1em', color: '#555', marginBottom: '40px' }}>
        Select a template that best fits your style. You'll fill out your details next!
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '30px',
        justifyContent: 'center',
      }}>
        {templates.map((template) => (
          <div
            key={template.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              backgroundColor: 'white',
              transition: 'transform 0.2s ease-in-out',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            onClick={() => handleSelectTemplate(template.id)}
          >
            <img
              src={template.image}
              alt={template.name}
              style={{ width: '100%', height: '200px', objectFit: 'cover', borderBottom: '1px solid #eee' }}
            />
            <div style={{ padding: '20px' }}>
              <h2 style={{ fontSize: '1.5em', marginBottom: '10px', color: '#333' }}>{template.name}</h2>
              <p style={{ fontSize: '0.95em', color: '#666', lineHeight: '1.5', minHeight: '60px' }}>{template.description}</p>
              <button
                style={{
                  marginTop: '20px',
                  padding: '12px 25px',
                  fontSize: '1em',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s ease',
                }}
                onClick={(e) => {
                  e.stopPropagation(); // Prevent parent div's onClick
                  handleSelectTemplate(template.id);
                }}
              >
                Customize This Template
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelection;