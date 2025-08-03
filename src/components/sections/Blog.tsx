import React from 'react';
import type { BlogEntry } from '../../types/portfolio';

interface BlogProps {
  data: BlogEntry[];
}

const Blog: React.FC<BlogProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return null; 
  }

  return (
    <section className="blog-section" style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto', background: '#f9f9f9' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2em', marginBottom: '30px' }}>Latest Blog Posts</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
        {data.map((post, index) => (
          <div
            key={index}
            style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              backgroundColor: 'white',
            }}
          >
            {post.image && (
              <img
                src={post.image}
                alt={post.title}
                style={{ width: '100%', height: '180px', objectFit: 'cover' }}
              />
            )}
            <div style={{ padding: '20px' }}>
              <h3 style={{ fontSize: '1.3em', marginBottom: '10px' }}>{post.title}</h3>
              <p style={{ color: '#666', marginBottom: '15px' }}>{post.summary}</p>
              {post.link && (
                <a href={post.link} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none', fontWeight: 'bold' }}>
                  Read More &rarr;
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;