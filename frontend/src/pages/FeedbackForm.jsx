import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // <-- We need this to talk to Spring Boot!

const FeedbackForm = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    teacherName: '',
    subject: '',
    rating: '', 
    comments: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Get the logged-in student so we can attach their ID to the feedback
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    if (!user) {
      alert("Error: You must be logged in to submit feedback.");
      return;
    }

    // 2. Prepare the data package exactly how Spring Boot expects it
    const payload = {
      teacherName: formData.teacherName,
      subject: formData.subject,
      rating: parseInt(formData.rating), // Ensure rating is a number
      comments: formData.comments,
      studentId: user.id,                // CRUCIAL: Links feedback to this student!
      studentName: user.username         // Saves the student's name
    };

    try {
      // 3. Send it to your Spring Boot backend!
      const response = await axios.post("http://localhost:8080/api/feedback/submit", payload);

      if (response.status === 200 || response.status === 201) {
        console.log("Successfully saved:", response.data);
        alert("Feedback successfully saved to database!");
        navigate('/student-dashboard'); 
      }
    } catch (error) {
      console.error("Error saving feedback:", error);
      alert("Server connection failed. Could not save feedback.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formCard}>
        <h2 style={{ color: '#4361ee', marginTop: 0 }}>📝 Submit Feedback</h2>
        <p style={{ color: '#6c757d', marginBottom: '20px' }}>Your feedback is anonymous and helps improve our classes.</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          
          <div style={styles.inputGroup}>
            <label>Teacher Name</label>
            <select 
              name="teacherName" 
              value={formData.teacherName} 
              onChange={handleChange} 
              required 
              style={styles.input}
            >
              <option value="" disabled>Select a Teacher...</option>
              <option value="Mr. Vikram">Mr. Vikram</option>
              <option value="Mr. Anil">Mr. Anil</option>
              <option value="Mrs. Ashwini">Mrs. Ashwini</option>
              <option value="Ms. Priyanka">Ms. Priyanka</option>
            </select>
          </div>

          <div style={styles.inputGroup}>
            <label>Subject</label>
            <input 
              type="text" 
              name="subject" 
              value={formData.subject} 
              onChange={handleChange} 
              required 
              style={styles.input} 
            />
          </div>

          <div style={styles.inputGroup}>
            <label>Rating (1-5)</label>
            <select 
              name="rating" 
              value={formData.rating} 
              onChange={handleChange} 
              required 
              style={styles.input}
            >
              <option value="" disabled>Select a rating...</option>
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Good</option>
              <option value="3">3 - Average</option>
              <option value="2">2 - Poor</option>
              <option value="1">1 - Terrible</option>
            </select>
          </div>

          <div style={styles.inputGroup}>
            <label>Comments</label>
            <textarea 
              name="comments" 
              value={formData.comments}
              rows="4" 
              onChange={handleChange} 
              required 
              style={styles.input}
            ></textarea>
          </div>

          <div style={styles.buttonGroup}>
            <button type="button" onClick={() => navigate('/student-dashboard')} style={styles.cancelBtn}>Cancel</button>
            <button type="submit" style={styles.submitBtn}>Submit Feedback</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- STYLES ---
const styles = {
  container: { minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f4f7fb' },
  formCard: { backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', width: '100%', maxWidth: '500px' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '5px', fontWeight: '500', color: '#2b2d42' },
  input: { padding: '10px', borderRadius: '6px', border: '1px solid #ced4da', fontSize: '1rem', backgroundColor: 'white' },
  buttonGroup: { display: 'flex', justifyContent: 'space-between', marginTop: '10px' },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#e9ecef', color: '#495057', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' },
  submitBtn: { padding: '10px 20px', backgroundColor: '#4361ee', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }
};

export default FeedbackForm;