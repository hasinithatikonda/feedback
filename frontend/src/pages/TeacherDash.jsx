import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const TeacherDash = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      // Kick out if not a teacher
      if (parsedUser.role !== 'TEACHER') {
        navigate('/login/teacher');
      } else {
        setUser(parsedUser);
        fetchTeacherFeedback(parsedUser.username);
      }
    } else {
      navigate('/login/teacher');
    }
  }, [navigate]);

  const fetchTeacherFeedback = async (teacherName) => {
    try {
      const response = await axios.get(`http://localhost:8080/api/feedback/teacher/${teacherName}`);
      setFeedbacks(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching feedback:", error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  // Calculate stats for the dashboard prototype
  const totalFeedback = feedbacks.length;
  const averageRating = totalFeedback === 0 
    ? 0 
    : (feedbacks.reduce((sum, fb) => sum + fb.rating, 0) / totalFeedback).toFixed(1);

  if (!user) return null;

  return (
    <div style={styles.dashboardContainer}>
      {/* Top Navigation Bar */}
      <nav style={styles.navbar}>
        <div style={styles.navBrand}>🎓 EduFeedback</div>
        <div style={styles.navLinks}>
          <Link to="/account-settings" style={styles.linkBtn}>⚙️ Settings</Link>
          <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </nav>

      <main style={styles.mainContent}>
        {/* Welcome Section */}
        <div style={styles.headerSection}>
          <h1 style={styles.welcomeText}>Welcome back, Teacher {user.username}!</h1>
          <p style={styles.subText}>Here is an overview of your student feedback.</p>
        </div>

        {/* Statistics Cards */}
        <div style={styles.statsRow}>
          <div style={styles.statCard}>
            <h3 style={styles.statTitle}>Total Feedback</h3>
            <p style={styles.statValue}>{totalFeedback}</p>
          </div>
          <div style={styles.statCard}>
            <h3 style={styles.statTitle}>Average Rating</h3>
            <p style={styles.statValue}>⭐ {averageRating} / 5.0</p>
          </div>
        </div>

        {/* Feedback List Section */}
        <h2 style={styles.sectionTitle}>Recent Student Comments</h2>
        
        {loading ? (
          <div style={styles.loading}>Loading your feedback...</div>
        ) : feedbacks.length === 0 ? (
          <div style={styles.emptyState}>No feedback has been submitted for you yet.</div>
        ) : (
          <div style={styles.feedbackGrid}>
            {feedbacks.map((fb, index) => (
              <div key={index} style={styles.feedbackCard}>
                <div style={styles.cardHeader}>
                  <span style={styles.studentBadge}>👤 {fb.studentName}</span>
                  <span style={styles.ratingBadge}>{"⭐".repeat(fb.rating)}</span>
                </div>
                <div style={styles.cardBody}>
                  <p style={styles.commentText}>"{fb.comments}"</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

// Prototype Styling
const styles = {
  dashboardContainer: { minHeight: '100vh', backgroundColor: '#f4f7f6', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" },
  navbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'white', padding: '15px 40px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' },
  navBrand: { fontSize: '1.5rem', fontWeight: 'bold', color: '#4361ee' },
  navLinks: { display: 'flex', gap: '15px', alignItems: 'center' },
  linkBtn: { textDecoration: 'none', color: '#495057', fontWeight: '600', padding: '8px 12px', borderRadius: '5px', transition: 'background 0.3s' },
  logoutBtn: { padding: '8px 20px', backgroundColor: '#ef233c', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(239,35,60,0.3)' },
  mainContent: { padding: '40px', maxWidth: '1200px', margin: '0 auto' },
  headerSection: { marginBottom: '30px' },
  welcomeText: { fontSize: '2.2rem', color: '#2b2d42', margin: '0 0 10px 0' },
  subText: { fontSize: '1.1rem', color: '#6c757d', margin: '0' },
  statsRow: { display: 'flex', gap: '20px', marginBottom: '40px' },
  statCard: { flex: '1', backgroundColor: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderTop: '4px solid #4361ee' },
  statTitle: { margin: '0 0 10px 0', color: '#6c757d', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '1px' },
  statValue: { margin: '0', fontSize: '2.5rem', fontWeight: 'bold', color: '#2b2d42' },
  sectionTitle: { color: '#2b2d42', marginBottom: '20px', borderBottom: '2px solid #e9ecef', paddingBottom: '10px' },
  loading: { textAlign: 'center', padding: '40px', color: '#6c757d', fontSize: '1.2rem' },
  emptyState: { backgroundColor: 'white', padding: '40px', textAlign: 'center', borderRadius: '10px', color: '#6c757d', border: '1px dashed #ced4da' },
  feedbackGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' },
  feedbackCard: { backgroundColor: 'white', borderRadius: '10px', padding: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '15px' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f8f9fa', paddingBottom: '10px' },
  studentBadge: { backgroundColor: '#e9ecef', padding: '5px 10px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600', color: '#495057' },
  ratingBadge: { fontSize: '0.9rem' },
  cardBody: { flexGrow: '1' },
  commentText: { margin: '0', color: '#495057', fontSize: '1.05rem', lineHeight: '1.5', fontStyle: 'italic' }
};

export default TeacherDash;