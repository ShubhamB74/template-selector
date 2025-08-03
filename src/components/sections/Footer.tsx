import React from 'react';

interface FooterProps {
  copyrightText?: string;
}

const Footer: React.FC<FooterProps> = ({ copyrightText }) => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer-section" style={{ padding: '30px 20px', background: '#333', color: 'white', textAlign: 'center', marginTop: '50px' }}>
      <p>&copy; {year} {copyrightText || 'Your Name. All rights reserved.'}</p>
      {/* Add social media icons or navigation links here if desired */}
    </footer>
  );
};

export default Footer;