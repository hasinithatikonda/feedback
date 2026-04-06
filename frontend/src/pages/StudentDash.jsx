import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const StudentDash = () => {
  const navigate = useNavigate();
  
  // 1. Get the logged-in user from LocalStorage
  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;

  // 2. Security Check: If someone tries to type /student-dashboard without logging in, kick them out
  useEffect(() => {
    if (!user || user.role !== 'STUDENT') {
      navigate('/login/student');
    }
  }, [user, navigate]);

  // 3. Logout Function
  const handleLogout = () => {
    localStorage.removeItem('user'); // Clear the saved data
    navigate('/'); // Go back to the Landing Page
  };

  // If the user isn't loaded yet, don't show the dashboard
  if (!user) return null; 

  return (
    <div style={styles.container}>
      {/* Top Navigation Bar */}
      <nav style={styles.navbar}>
        <h2 style={styles.logo}>🎓 Student Portal</h2>
        <div style={styles.navRight}>
          <span style={styles.userEmail}>{user.email}</span>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.welcomeText}>Welcome back, {user.username}!</h1>
          <p style={styles.subtitle}>Manage your classes and submit your feedback here.</p>
        </div>

        {/* Dashboard Cards Grid */}
        <div style={styles.grid}>
          
          {/* 1. Submit Feedback Card */}
          <div 
            style={styles.card} 
            onClick={() => navigate('/feedback-form')}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={styles.cardIcon}>📝</div>
            <h3 style={styles.cardTitle}>Submit Feedback</h3>
            <p style={styles.cardDesc}>Share your anonymous thoughts and rate your recent classes.</p>
          </div>

          {/* 2. View History Card */}
          <div 
            style={styles.card}
            onClick={() => navigate('/feedback-history')} 
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={styles.cardIcon}>📊</div>
            <h3 style={styles.cardTitle}>My Feedback History</h3>
            <p style={styles.cardDesc}>Review the feedback and ratings you have submitted in the past.</p>
          </div>

          {/* 3. Account Settings Card */}
          <div 
            style={styles.card}
            onClick={() => navigate('/account-settings')}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={styles.cardIcon}>⚙️</div>
            <h3 style={styles.cardTitle}>Account Settings</h3>
            <p style={styles.cardDesc}>Update your personal information and change your password.</p>
          </div>

        </div>
      </main>
    </div>
  );
};

// --- STYLES ---
const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f4f7fb',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: '15px 40px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
  },
  logo: {
    margin: 0,
    color: '#4361ee',
    fontSize: '1.5rem',
  },
  navRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  userEmail: {
    color: '#6c757d',
    fontWeight: '500',
  },
  logoutBtn: {
    padding: '8px 20px',
    backgroundColor: '#ef233c',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background 0.3s',
  },
  main: {
    maxWidth: '1100px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  header: {
    marginBottom: '40px',
  },
  welcomeText: {
    fontSize: '2.5rem',
    color: '#2b2d42',
    margin: '0 0 10px 0',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#8d99ae',
    margin: 0,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '25px',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
    cursor: 'pointer',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  cardIcon: {
    fontSize: '2.5rem',
    marginBottom: '15px',
  },
  cardTitle: {
    margin: '0 0 10px 0',
    color: '#2b2d42',
    fontSize: '1.25rem',
  },
  cardDesc: {
    margin: 0,
    color: '#6c757d',
    lineHeight: '1.5',
  }
};

export default StudentDash;