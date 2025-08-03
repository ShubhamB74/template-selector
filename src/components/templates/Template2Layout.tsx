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

interface Template2LayoutProps {
  profileData: ProfileData;
}

const Template2Layout: React.FC<Template2LayoutProps> = ({ profileData }) => {
  // Define styles for Template 2 (e.g., split screen, distinct colors)
  const templateContainerStyle: React.CSSProperties = {
    backgroundColor: '#e6e6fa', // Light purple background
    fontFamily: '"Roboto", sans-serif',
    lineHeight: '1.7',
    color: '#2c3e50',
  };

  const sectionSpacingStyle: React.CSSProperties = {
    padding: '70px 20px',
    maxWidth: '1400px',
    margin: '0 auto',
  };

  const splitSectionStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '40px',
    alignItems: 'flex-start',
    padding: '70px 20px',
    maxWidth: '1400px',
    margin: '0 auto',
  };

  const halfWidthStyle: React.CSSProperties = {
    flex: '1 1 calc(50% - 20px)', // Occupy roughly half width with gap
    minWidth: '300px', // Minimum width before wrapping
  };

  const headingStyle: React.CSSProperties = {
    fontSize: '2.8em',
    marginBottom: '50px',
    color: '#34495e',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    fontWeight: 'bold',
    textAlign: 'center',
    borderBottom: '3px solid #8e44ad', // Purple accent
    paddingBottom: '15px',
    display: 'inline-block',
  };

  // Custom rendering for Skills with a timeline-like feel
  const CustomSkillsLayout: React.FC<{ skills: typeof profileData.skills }> = ({ skills }) => (
    <div style={{ padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
      <h3 style={{ fontSize: '1.8em', marginBottom: '30px', textAlign: 'center', color: '#8e44ad' }}>My Expertise (Timeline)</h3>
      <div style={{ position: 'relative', paddingLeft: '30px' }}>
        {skills.map((skill, index) => (
          <div key={index} style={{ marginBottom: '25px', position: 'relative' }}>
            <div style={{ position: 'absolute', left: '-10px', top: '5px', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#8e44ad', border: '3px solid #fff', zIndex: 1 }} />
            <div style={{ position: 'absolute', left: '0px', top: '15px', width: '2px', height: 'calc(100% + 25px)', backgroundColor: '#ddd', zIndex: 0 }} />
            <p style={{ margin: '0', fontSize: '1.1em', fontWeight: 'bold' }}>{skill.name}</p>
            {skill.level && <span style={{ fontSize: '0.9em', color: '#666' }}>{skill.level}</span>}
          </div>
        ))}
      </div>
    </div>
  );

  // Custom rendering for Portfolio with a masonry-like feel
  const CustomPortfolioLayout: React.FC<{ projects: typeof profileData.portfolio }> = ({ projects }) => (
    <div style={{ padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
      <h3 style={{ fontSize: '1.8em', marginBottom: '30px', textAlign: 'center', color: '#8e44ad' }}>My Projects (Masonry)</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gridAutoRows: 'minmax(150px, auto)', gap: '15px' }}>
        {projects.map((project, index) => (
          <div
            key={index}
            style={{
              border: '1px solid #eee',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              backgroundColor: '#f9f9f9',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              // Simple masonry-like effect with varied heights
              gridRowEnd: index % 3 === 0 ? 'span 3' : (index % 3 === 1 ? 'span 2' : 'span 4'), // Example: projects 0, 3, 6 will be taller
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              style={{ width: '100%', height: 'auto', maxHeight: '180px', objectFit: 'cover' }}
            />
            <div style={{ padding: '15px' }}>
              <h4 style={{ fontSize: '1.2em', marginBottom: '8px', color: '#333' }}>{project.title}</h4>
              <p style={{ fontSize: '0.9em', color: '#666' }}>{project.description.substring(0, 100)}...</p>
              {project.link && (
                <a href={project.link} target="_blank" rel="noopener noreferrer" style={{ color: '#8e44ad', textDecoration: 'none', fontWeight: 'bold', display: 'block', marginTop: '10px' }}>
                  View Project &rarr;
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );


  return (
    <div className="template-2-layout" style={templateContainerStyle}>
      <HeroSection data={profileData.hero} />

      <div style={splitSectionStyle}>
        <div style={halfWidthStyle}>
          <h2 style={{ ...headingStyle, display: 'block' }}>About Me</h2>
          <AboutMe data={profileData.aboutMe} />
        </div>
        <div style={halfWidthStyle}>
          <CustomSkillsLayout skills={profileData.skills} />
        </div>
      </div>

      <div style={{ ...sectionSpacingStyle, backgroundColor: '#f0f0f0' }}>
        <h2 style={headingStyle}>Services I Provide</h2>
        <Services data={profileData.services} />
      </div>

      <div style={sectionSpacingStyle}>
        <h2 style={headingStyle}>My Creative Work</h2>
        <CustomPortfolioLayout projects={profileData.portfolio} />
      </div>

      {profileData.testimonials && profileData.testimonials.length > 0 && (
        <div style={{ ...sectionSpacingStyle, backgroundColor: '#f9f9f9' }}>
          <h2 style={headingStyle}>Client Testimonials</h2>
          <Testimonials data={profileData.testimonials} />
        </div>
      )}

      {profileData.blog && profileData.blog.length > 0 && (
        <div style={sectionSpacingStyle}>
          <h2 style={headingStyle}>My Latest Thoughts</h2>
          <Blog data={profileData.blog} />
        </div>
      )}

      <div style={{ ...sectionSpacingStyle, backgroundColor: '#f0f0f0' }}>
        <h2 style={headingStyle}>Reach Out</h2>
        <Contact data={profileData.contact} />
      </div>

      <Footer copyrightText={profileData.hero.name} />
    </div>
  );
};

export default Template2Layout;