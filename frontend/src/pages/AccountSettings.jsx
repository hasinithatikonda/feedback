import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AccountSettings = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    newPassword: ''
  });

  useEffect(() => {
    // 1. Get logged-in user
    const userString = localStorage.getItem('user');
    const parsedUser = userString ? JSON.parse(userString) : null;

    if (!parsedUser) {
      navigate('/login/student');
      return;
    }

    // 2. Pre-fill the form with their current info
    setUser(parsedUser);
    setFormData({
      username: parsedUser.username || '',
      email: parsedUser.email || '',
      newPassword: ''
    });
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate updating the user in local storage
    const updatedUser = { 
      ...user, 
      username: formData.username, 
      email: formData.email 
    };
    
    localStorage.setItem('user', JSON.stringify(updatedUser));
    
    // TODO: Add Axios PUT request here later to save changes to Spring Boot / MySQL
    
    alert("Account settings updated successfully!");
    navigate('/student-dashboard');
  };

  if (!user) return null;

  return (
    <div style={styles.container}>
      <div style={styles.formCard}>
        <h2 style={{ color: '#4361ee', marginTop: 0 }}>⚙️ Account Settings</h2>
        <p style={{ color: '#6c757d', marginBottom: '20px' }}>Update your personal information below.</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          
          <div style={styles.inputGroup}>
            <label>Role</label>
            <input 
              type="text" 
              value={user.role} 
              disabled 
              style={{...styles.input, backgroundColor: '#e9ecef', color: '#6c757d', cursor: 'not-allowed'}} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label>Username</label>
            <input 
              type="text" 
              name="username" 
              value={formData.username} 
              onChange={handleChange} 
              required 
              style={styles.input} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label>Email Address</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
              style={styles.input} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label>New Password (Optional)</label>
            <input 
              type="password" 
              name="newPassword" 
              value={formData.newPassword} 
              onChange={handleChange} 
              placeholder="Leave blank to keep current password"
              style={styles.input} 
            />
          </div>

          <div style={styles.buttonGroup}>
            <button type="button" onClick={() => navigate('/student-dashboard')} style={styles.cancelBtn}>Cancel</button>
            <button type="submit" style={styles.submitBtn}>Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- STYLES ---
const styles = {
  container: { minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f4f7fb', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" },
  formCard: { backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', width: '100%', maxWidth: '500px' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '5px', fontWeight: '500', color: '#2b2d42' },
  input: { padding: '10px', borderRadius: '6px', border: '1px solid #ced4da', fontSize: '1rem', backgroundColor: 'white' },
  buttonGroup: { display: 'flex', justifyContent: 'space-between', marginTop: '15px' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#e9ecef', color: '#495057', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  submitBtn: { padding: '10px 20px', backgroundColor: '#4361ee', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }
};

export default AccountSettings;