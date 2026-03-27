import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';

function ViewAttendance() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRecords();
  }, [date]);

  const fetchRecords = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`${API_BASE_URL}/attendance/?date=${date}`);
      setRecords(response.data);
    } catch (err) {
      console.error("Error fetching records:", err);
      setError("Failed to fetch attendance records.");
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'Present':
        return <span className="badge badge-present">Present</span>;
      case 'Absent':
        return <span className="badge badge-absent">Absent</span>;
      case 'Late':
        return <span className="badge badge-late">Late</span>;
      default:
        return <span>{status}</span>;
    }
  };

  const stats = useMemo(() => {
    let present = 0;
    let absent = 0;
    let late = 0;
    records.forEach(r => {
      if (r.status === 'Present') present++;
      if (r.status === 'Absent') absent++;
      if (r.status === 'Late') late++;
    });
    return { present, absent, late, total: records.length };
  }, [records]);

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>View Attendance</h1>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <label className="form-label" style={{ marginBottom: 0 }}>Select Date:</label>
          <input 
            type="date" 
            className="form-control" 
            value={date} 
            onChange={(e) => setDate(e.target.value)}
            style={{ width: 'auto' }}
          />
        </div>
      </div>

      {error && (
        <div style={{
          padding: '1rem', 
          marginBottom: '2rem', 
          borderRadius: '8px',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          color: 'var(--danger-color)',
          borderLeft: '4px solid var(--danger-color)'
        }}>
          {error}
        </div>
      )}

      {records.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Processed</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.total}</div>
          </div>
          <div className="card" style={{ padding: '1.5rem', textAlign: 'center', borderBottom: '4px solid var(--success-color)' }}>
            <h3 style={{ color: 'var(--success-color)', fontSize: '0.875rem' }}>Present</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.present}</div>
          </div>
          <div className="card" style={{ padding: '1.5rem', textAlign: 'center', borderBottom: '4px solid var(--danger-color)' }}>
            <h3 style={{ color: 'var(--danger-color)', fontSize: '0.875rem' }}>Absent</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.absent}</div>
          </div>
          <div className="card" style={{ padding: '1.5rem', textAlign: 'center', borderBottom: '4px solid var(--warning-color)' }}>
            <h3 style={{ color: 'var(--warning-color)', fontSize: '0.875rem' }}>Late</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.late}</div>
          </div>
        </div>
      )}

      <div className="card">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>Loading records...</div>
        ) : records.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 1rem', display: 'block', opacity: 0.5 }}>
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            No attendance records found for {date}.
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Roll Number</th>
                  <th>Name</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {records.map(record => (
                  <tr key={record.id}>
                    <td style={{ fontWeight: '500' }}>{record.roll_number}</td>
                    <td>{record.student_name}</td>
                    <td>{getStatusBadge(record.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewAttendance;
