import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../config';

function Dashboard() {
  const [studentsCount, setStudentsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/students/`);
        setStudentsCount(response.data.length);
      } catch (error) {
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  return (
    <div className="animate-fade-in">
      <h1 className="page-title">Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="card">
          <h2 style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Total Students</h2>
          <div style={{ fontSize: '3rem', fontWeight: '700', color: 'var(--accent-color)', marginBottom: '1.5rem' }}>
            {loading ? '...' : studentsCount}
          </div>
          <Link to="/mark" className="btn btn-primary" style={{ width: '100%', textDecoration: 'none' }}>
            Mark Today's Attendance
          </Link>
        </div>
        
        <div className="card">
          <h2 style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Quick Actions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link to="/view" className="btn" style={{ border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
              View Attendance History
            </Link>
            <div style={{ padding: '1rem', backgroundColor: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', borderLeft: '4px solid var(--accent-color)' }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Tip: Marking attendance will automatically overwrite any existing records for the same student on the same date.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
