import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ProfileProvider } from './context/ProfileContext'; 

import TemplateSelection from './pages/TemplateSelection';
import PortfolioForm from './pages/PortfolioForm';
import ProfessionalsList from './pages/ProfessionalsList';
import PortfolioPage from './pages/PortfolioPage';
import EditProfilePage from './pages/EditProfile'; 

const App: React.FC = () => {
  return (
    <Router>
      <ProfileProvider> {/* Wrap your entire app with the ProfileProvider */}
        <nav style={{ padding: '20px', background: '#f4f4f4', borderBottom: '1px solid #ddd', display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>Home</Link>
          <Link to="/select-template" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>Create Portfolio</Link>
          <Link to="/professionals" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>View Professionals</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/select-template" element={<TemplateSelection />} />
          <Route path="/create-portfolio" element={<PortfolioForm />} />
          <Route path="/professionals" element={<ProfessionalsList />} />
          <Route path="/portfolio/:id" element={<PortfolioPage />} />
          <Route path="/edit-profile/:id" element={<EditProfilePage />} /> {/* New Edit route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ProfileProvider>
    </Router>
  );
};

// Simple Home and NotFound components
const Home: React.FC = () => (
  <div style={{ textAlign: 'center', padding: '50px' }}>
    <h1>Welcome to the Portfolio Generator!</h1>
    <p>Choose an option from the navigation above.</p>
  </div>
);

const NotFound: React.FC = () => (
  <div style={{ textAlign: 'center', padding: '50px' }}>
    <h1>404 - Page Not Found</h1>
    <p>The page you are looking for does not exist.</p>
  </div>
);

export default App;