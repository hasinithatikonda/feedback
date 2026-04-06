import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const FeedbackHistory = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // 1. Get logged-in user
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    if (!user || user.role !== 'STUDENT') {
      navigate('/login/student');
      return;
    }

    // 2. Fetch their feedback history from Spring Boot
    const fetchHistory = async () => {
      try {
        // NOTE: Make sure your Spring Boot backend has this endpoint!
        const response = await axios.get(`http://localhost:8080/api/feedback/student/${user.id}`);
        setHistory(response.data);
      } catch (err) {
        console.error("Error fetching history:", err);
        setError("Could not load feedback history. Ensure your backend is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [navigate]);

  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <h2 style={styles.logo}>🎓 Student Portal</h2>
        <button onClick={() => navigate('/student-dashboard')} style={styles.backBtn}>
          Back to Dashboard
        </button>
      </nav>

      <main style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.title}>My Feedback History</h1>
          <p style={styles.subtitle}>Review the ratings and comments you have submitted.</p>
        </div>

        {error && <div style={styles.errorBox}>{error}</div>}

        {loading ? (
          <p style={styles.loadingText}>Loading your history...</p>
        ) : history.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📭</div>
            <p>You haven't submitted any feedback yet.</p>
            <button onClick={() => navigate('/feedback-form')} style={styles.primaryBtn}>
              Submit Feedback Now
            </button>
          </div>
        ) : (
          <div style={styles.grid}>
            {history.map((item, index) => (
              <div key={index} style={styles.card}>
                <div style={styles.cardHeader}>
                  <h3 style={styles.teacherName}>{item.teacherName}</h3>
                  <span style={styles.ratingBadge}>{'⭐'.repeat(item.rating)} ({item.rating}/5)</span>
                </div>
                <p style={styles.subject}><strong>Subject:</strong> {item.subject}</p>
                <div style={styles.commentBox}>
                  <p style={styles.commentText}>"{item.comments}"</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

// --- STYLES ---
const styles = {
  container: { minHeight: '100vh', backgroundColor: '#f4f7fb', fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" },
  navbar: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', padding: '15px 40px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
  logo: { margin: 0, color: '#4361ee', fontSize: '1.5rem' },
  backBtn: { padding: '8px 16px', backgroundColor: '#e9ecef', color: '#495057', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  main: { maxWidth: '1000px', margin: '0 auto', padding: '40px 20px' },
  header: { marginBottom: '30px' },
  title: { fontSize: '2.2rem', color: '#2b2d42', margin: '0 0 10px 0' },
  subtitle: { fontSize: '1.1rem', color: '#8d99ae', margin: 0 },
  errorBox: { backgroundColor: '#ffe3e3', color: '#c92a2a', padding: '15px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #ffc9c9' },
  loadingText: { fontSize: '1.2rem', color: '#6c757d', textAlign: 'center', marginTop: '50px' },
  emptyState: { textAlign: 'center', backgroundColor: 'white', padding: '50px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' },
  emptyIcon: { fontSize: '4rem', marginBottom: '15px' },
  primaryBtn: { marginTop: '20px', padding: '10px 20px', backgroundColor: '#4361ee', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' },
  card: { backgroundColor: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' },
  teacherName: { margin: 0, color: '#2b2d42', fontSize: '1.2rem' },
  ratingBadge: { backgroundColor: '#fff3cd', color: '#856404', padding: '4px 8px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 'bold' },
  subject: { margin: '0 0 15px 0', color: '#6c757d', fontSize: '0.95rem' },
  commentBox: { backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px', flexGrow: 1 },
  commentText: { margin: 0, color: '#495057', fontStyle: 'italic', fontSize: '0.95rem', lineHeight: '1.5' }
};

export default FeedbackHistory;