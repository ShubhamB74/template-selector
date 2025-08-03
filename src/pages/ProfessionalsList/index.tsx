import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
//import type { ProfileData } from '../../types/portfolio';
import { ProfileCard } from '../../components/ui/ProfileCard';
import { useProfiles } from '../../context/ProfileContext'; // Import useProfiles hook

const ProfessionalsList: React.FC = () => {
  const navigate = useNavigate();
  const { profiles, loading, error } = useProfiles(); // Get profiles, loading, error from context
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterSkill, setFilterSkill] = useState<string>('');

  const handleViewPortfolio = (id: string) => {
    navigate(`/portfolio/${id}`);
  };

  const filteredProfessionals = profiles.filter(prof => {
    const matchesSearchTerm =
      prof.hero.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prof.hero.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prof.aboutMe.bio.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSkill = filterSkill
      ? prof.skills.some(skill => skill.name.toLowerCase().includes(filterSkill.toLowerCase()))
      : true;

    return matchesSearchTerm && matchesSkill;
  });

  // Extract all unique skills for filter dropdown
  const allSkills = Array.from(new Set(
    profiles.flatMap(prof => prof.skills.map(s => s.name))
  ));

  const inputStyle: React.CSSProperties = {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    marginRight: '10px',
    fontSize: '1em',
  };

  const selectStyle: React.CSSProperties = {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '1em',
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px', fontSize: '1.2em' }}>Loading professionals...</div>;
  }

  if (error) {
    return <div style={{ textAlign: 'center', padding: '50px', color: 'red', fontSize: '1.2em' }}>Error: {error}</div>;
  }

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.5em', marginBottom: '30px' }}>Our Professionals</h1>

      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <input
          type="text"
          placeholder="Search by name, title, or bio..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{...inputStyle, width: '300px'}}
        />
        <select
          value={filterSkill}
          onChange={(e) => setFilterSkill(e.target.value)}
          style={selectStyle}
        >
          <option value="">Filter by Skill</option>
          {allSkills.map(skill => (
            <option key={skill} value={skill}>{skill}</option>
          ))}
        </select>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '25px',
        justifyContent: 'center',
      }}>
        {filteredProfessionals.length > 0 ? (
          filteredProfessionals.map((professional) => (
            <ProfileCard
              key={professional.id}
              professional={professional}
              onViewPortfolio={handleViewPortfolio}
            />
          ))
        ) : (
          <p style={{ textAlign: 'center', gridColumn: '1 / -1', fontSize: '1.2em', color: '#777' }}>No professionals found matching your criteria.</p>
        )}
      </div>
    </div>
  );
};

export default ProfessionalsList;