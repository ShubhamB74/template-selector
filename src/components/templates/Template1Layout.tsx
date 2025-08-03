import React from 'react';
import type { ProfileData } from '../../types/portfolio';
import {
  HeroSection,
  AboutMe,
  Skills,
  Services,
  Portfolio as PortfolioSection,
  Testimonials,
  Blog,
  Contact,
  Footer,
} from '../sections'; 

interface Template1LayoutProps {
  profileData: ProfileData;
}

const Template1Layout: React.FC<Template1LayoutProps> = ({ profileData }) => {
  // Define styles for Template 1 (e.g., modern, clean, specific colors)
  const templateContainerStyle: React.CSSProperties = {
    backgroundColor: '#ffffff',
    fontFamily: '"Arial", sans-serif',
    lineHeight: '1.6',
    color: '#333',
  };

  const sectionPaddingStyle: React.CSSProperties = {
    padding: '60px 20px',
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const heroOverrideStyle: React.CSSProperties = {
    backgroundColor: '#FFF8E1', // Light yellow background as per description
    color: '#333',
    padding: '80px 20px',
  };

  const headingStyle: React.CSSProperties = {
    textAlign: 'center',
    fontSize: '2.5em',
    marginBottom: '40px',
    color: '#444',
  };

  return (
    <div className="template-1-layout" style={templateContainerStyle}>
      <HeroSection data={profileData.hero} style={heroOverrideStyle} /> {/* Pass custom style to Hero */}

      <div style={sectionPaddingStyle}>
        <h2 style={headingStyle}>About Me</h2>
        <AboutMe data={profileData.aboutMe} />
      </div>

      <div style={{ ...sectionPaddingStyle, backgroundColor: '#f5f5f5' }}>
        <h2 style={headingStyle}>My Skills</h2>
        <Skills data={profileData.skills} />
      </div>

      <div style={sectionPaddingStyle}>
        <h2 style={headingStyle}>Services I Offer</h2>
        <Services data={profileData.services} />
      </div>

      <div style={{ ...sectionPaddingStyle, backgroundColor: '#f0f0f0' }}>
        <h2 style={headingStyle}>My Portfolio</h2>
        <PortfolioSection data={profileData.portfolio} />
      </div>

      {profileData.testimonials && profileData.testimonials.length > 0 && (
        <div style={sectionPaddingStyle}>
          <h2 style={headingStyle}>Testimonials</h2>
          <Testimonials data={profileData.testimonials} />
        </div>
      )}

      {profileData.blog && profileData.blog.length > 0 && (
        <div style={{ ...sectionPaddingStyle, backgroundColor: '#fafafa' }}>
          <h2 style={headingStyle}>My Blog</h2>
          <Blog data={profileData.blog} />
        </div>
      )}

      <div style={sectionPaddingStyle}>
        <h2 style={headingStyle}>Get In Touch</h2>
        <Contact data={profileData.contact} />
      </div>

      <Footer copyrightText={profileData.hero.name} />
    </div>
  );
};

export default Template1Layout;