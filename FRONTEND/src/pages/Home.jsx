import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    github: '',
    skills: '',
    interests: '',
    role: ''
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Basic GitHub Profile validation/fetch
      let githubData = null;
      if (formData.github) {
        const ghRes = await fetch(`https://api.github.com/users/${formData.github}`);
        if (!ghRes.ok) throw new Error('GitHub user not found');
        githubData = await ghRes.json();
      }

      // We'll pass the data to the Roadmap page via state
      const profileData = {
        ...formData,
        githubProfile: githubData
      };

      navigate('/roadmap', { state: { profileData } });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="home-container">
      <div className="home-bg-animation home-particle-1"></div>
      <div className="home-bg-animation home-particle-2"></div>
      <div className="home-bg-animation home-particle-3"></div>
      
      <div style={{ width: '100%', maxWidth: '900px', position: 'relative', zIndex: 2, padding: '0 1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>AI-Roadmappify</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Generate your personalized 6-month learning journey.
          </p>
        </div>

        {error && (
          <div style={{ 
            color: '#ef4444', 
            backgroundColor: 'rgba(239, 68, 68, 0.1)', 
            padding: '1rem', 
            borderRadius: '0.5rem', 
            marginBottom: '1.5rem', 
            border: '1px solid rgba(239, 68, 68, 0.3)' 
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Single Form Card */}
          <div className="form-section">
            <div className="section-header">
              <div className="section-icon">🚀</div>
              <div>
                <h3 className="section-title">Create Your Learning Journey</h3>
                <p className="section-desc">Tell us about yourself and your goals</p>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>GitHub Username <span style={{ color: '#999' }}>(Optional)</span></label>
                <input
                  type="text"
                  name="github"
                  placeholder="e.g. john-doe"
                  value={formData.github}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Current Skills <span style={{ color: '#ef4444' }}>*</span></label>
                <textarea
                  name="skills"
                  required
                  rows="3"
                  placeholder="e.g. HTML, CSS, basic JavaScript"
                  value={formData.skills}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Interests <span style={{ color: '#ef4444' }}>*</span></label>
                <textarea
                  name="interests"
                  required
                  rows="3"
                  placeholder="e.g. AI, Web Development, Cloud"
                  value={formData.interests}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Target Role <span style={{ color: '#ef4444' }}>*</span></label>
                <input
                  type="text"
                  name="role"
                  required
                  placeholder="e.g. Backend Developer"
                  value={formData.role}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button type="submit" className="btn-primary form-submit" disabled={isLoading} style={{ marginTop: '1.5rem' }}>
              {isLoading ? 'Processing...' : 'Generate Roadmap'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
