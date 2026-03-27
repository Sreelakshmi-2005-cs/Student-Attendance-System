import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_BASE_URL } from '../config';

function MarkAttendance() {
  const [students, setStudents] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchStudentsAndRecords();
  }, [date]);

  const fetchStudentsAndRecords = async () => {
    setLoading(true);
    setMessage('');
    try {
      const [studentsRes, recordsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/students/`),
        axios.get(`${API_BASE_URL}/attendance/?date=${date}`)
      ]);
      
      setStudents(studentsRes.data);
      
      // Map existing records to initialize attendanceData
      const initialData = {};
      studentsRes.data.forEach(student => {
        initialData[student.id] = 'Present'; // Default
      });
      
      recordsRes.data.forEach(record => {
        if (initialData[record.student]) {
          initialData[record.student] = record.status;
        }
      });
      
      setAttendanceData(initialData);

    } catch (error) {
      console.error("Error fetching data:", error);
      setMessage("Error loading data from the server.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (studentId, status) => {
    setAttendanceData(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    
    const recordsToSave = Object.keys(attendanceData).map(studentId => ({
      student: parseInt(studentId),
      status: attendanceData[studentId]
    }));

    try {
      await axios.post(`${API_BASE_URL}/attendance/`, {
        date,
        records: recordsToSave
      });
      setMessage('Attendance saved successfully!');
      
      // Clear success message after 3 seconds
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error("Error saving attendance:", error);
      setMessage("Failed to save attendance.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>Mark Attendance</h1>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <label className="form-label" style={{ marginBottom: 0 }}>Date:</label>
          <input 
            type="date" 
            className="form-control" 
            value={date} 
            onChange={(e) => setDate(e.target.value)}
            style={{ width: 'auto' }}
          />
        </div>
      </div>

      {message && (
        <div style={{
          padding: '1rem', 
          marginBottom: '2rem', 
          borderRadius: '8px',
          backgroundColor: message.includes('success') ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
          color: message.includes('success') ? 'var(--success-color)' : 'var(--danger-color)',
          borderLeft: `4px solid ${message.includes('success') ? 'var(--success-color)' : 'var(--danger-color)'}`
        }}>
          {message}
        </div>
      )}

      <div className="card">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>Loading students...</div>
        ) : students.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>No students found in the database.</div>
        ) : (
          <>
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
                  {students.map(student => (
                    <tr key={student.id}>
                      <td style={{ fontWeight: '500' }}>{student.roll_number}</td>
                      <td>{student.name}</td>
                      <td>
                        <div className="radio-group">
                          <label className="radio-custom present">
                            <input 
                              type="radio" 
                              name={`status-${student.id}`} 
                              value="Present"
                              checked={attendanceData[student.id] === 'Present'}
                              onChange={() => handleStatusChange(student.id, 'Present')}
                            />
                            Present
                          </label>
                          <label className="radio-custom absent">
                            <input 
                              type="radio" 
                              name={`status-${student.id}`} 
                              value="Absent"
                              checked={attendanceData[student.id] === 'Absent'}
                              onChange={() => handleStatusChange(student.id, 'Absent')}
                            />
                            Absent
                          </label>
                          <label className="radio-custom late">
                            <input 
                              type="radio" 
                              name={`status-${student.id}`} 
                              value="Late"
                              checked={attendanceData[student.id] === 'Late'}
                              onChange={() => handleStatusChange(student.id, 'Late')}
                            />
                            Late
                          </label>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                className="btn btn-primary" 
                onClick={handleSave} 
                disabled={saving}
              >
                {saving ? 'Saving...' : 'Save Attendance'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default MarkAttendance;
