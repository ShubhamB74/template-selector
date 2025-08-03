import React from 'react';
import type { Skill } from '../../types/portfolio';

interface SkillsProps {
  data: Skill[];
}

const Skills: React.FC<SkillsProps> = ({ data }) => {
  return (
    <section className="skills-section" style={{ padding: '40px 20px', background: '#f9f9f9', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2em', marginBottom: '30px' }}>Skills</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
        {data.map((skill, index) => (
          <span
            key={index}
            style={{
              background: '#007bff',
              color: 'white',
              padding: '8px 15px',
              borderRadius: '20px',
              margin: '5px',
              fontSize: '0.9em',
            }}
          >
            {skill.name} {skill.level && `(${skill.level})`}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;