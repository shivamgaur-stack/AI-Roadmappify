import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRoadmaps, deleteRoadmap } from '../services/roadmaps';
import './History.css';

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await getRoadmaps();
      setHistory(Array.isArray(data) ? data : (data.roadmaps || []));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this roadmap?')) return;
    try {
      await deleteRoadmap(id);
      setHistory(history.filter(item => item._id !== id));
    } catch (err) {
      alert('Failed to delete roadmap: ' + err.message);
    }
  };

  const handleView = (item) => {
    // Navigate back to roadmap view with this data
    navigate('/roadmap', { state: { roadmap: item.roadmap, profileData: item.profileData } });
  };

  if (loading) return <div className="history-container"><div className="spinner"></div></div>;

  return (
    <div className="history-container fade-in">
      <header className="history-header">
        <h1 className="text-gradient">Learning History</h1>
        <p>Revisit and manage your previously generated learning paths.</p>
      </header>

      {error && <div className="auth-error">{error}</div>}

      <div className="history-grid">
        {history.length === 0 ? (
          <div className="empty-history card">
            <h3>No roadmaps found</h3>
            <p>Generate your first roadmap to see it here!</p>
            <button className="btn-primary" onClick={() => navigate('/')}>Get Started</button>
            
          </div>
        ) : (
          history.map((item) => (
            <div key={item._id} className="history-card card" onClick={() => handleView(item)}>
              <div className="history-card-header">
                <h3>{item.profileData?.targetRole || item.profileData?.role || 'Untitled Roadmap'}</h3>
                <span className="history-date">
                  {new Date(item.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="history-preview">
                {item.profileData?.skills || 'Personalized learning path'} • {item.profileData?.interests || 'No interests specified'}
              </p>
              <div className="history-footer">
                <button className="btn-secondary btn-sm">View Roadmap</button>
                <button 
                  className="btn-delete" 
                  onClick={(e) => handleDelete(e, item._id)}
                  title="Delete"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6m4-6v6"/></svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
