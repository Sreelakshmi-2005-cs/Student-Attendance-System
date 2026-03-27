import React, { useState } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';
import { useNavigate } from 'react-router-dom';

function AddStudent() {
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !rollNumber.trim()) {
      setMessage({ type: 'error', text: 'Name and Roll Number are required.' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await axios.post(`${API_BASE_URL}/students/`, {
        name: name,
        roll_number: rollNumber
      });
      setMessage({ type: 'success', text: `Student ${name} added successfully!` });
      setName('');
      setRollNumber('');
      setTimeout(() => {
        navigate('/mark');
      }, 2000);
    } catch (error) {
      console.error("Error adding student:", error);
      if (error.response && error.response.data && error.response.data.roll_number) {
        setMessage({ type: 'error', text: 'A student with this Roll Number already exists.' });
      } else {
        setMessage({ type: 'error', text: 'Failed to add student. Please try again.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 className="page-title">Add New Student</h1>
      
      {message.text && (
        <div style={{
          padding: '1rem', 
          marginBottom: '2rem', 
          borderRadius: '8px',
          backgroundColor: message.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
          color: message.type === 'success' ? 'var(--success-color)' : 'var(--danger-color)',
          borderLeft: `4px solid ${message.type === 'success' ? 'var(--success-color)' : 'var(--danger-color)'}`
        }}>
          {message.text}
        </div>
      )}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Roll Number</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. CS106"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
            />
          </div>

          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
            <button 
              type="button" 
              className="btn" 
              style={{ border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={loading}
              style={{ flex: 1 }}
            >
              {loading ? 'Adding...' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;
