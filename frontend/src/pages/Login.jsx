import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({ username: '', password: '' });

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Sends login request to your Spring Boot backend
            const response = await axios.post("http://localhost:8080/api/users/login", credentials);
            
            // Store user info (including their role) locally so other pages can verify who is logged in
            const userData = response.data;
            localStorage.setItem("user", JSON.stringify(userData));
            
            alert("Login Successful!");

            // Route the user to the correct dashboard based on their role
            const role = userData.role?.toUpperCase(); 
            
            if (role === 'STUDENT') {
                navigate('/student-dashboard');
            } else if (role === 'TEACHER') {
                navigate('/teacher-dashboard');
            } else if (role === 'ADMIN') {
                navigate('/admin-dashboard');
            } else {
                // Fallback route just in case the role is missing
                navigate('/'); 
            }

        } catch (err) {
            // Displays exact error from backend or connection failure
            const errorMsg = err.response?.data || "Connection Refused. Start your Spring Boot app.";
            alert(errorMsg);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>User Login</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <input 
                        type="text" 
                        name="username" 
                        placeholder="Username" 
                        onChange={handleChange} 
                        required 
                        style={styles.input} 
                    />
                    <input 
                        type="password" 
                        name="password" 
                        placeholder="Password" 
                        onChange={handleChange} 
                        required 
                        style={styles.input} 
                    />
                    <button type="submit" style={styles.button}>Login</button>
                </form>
                <p style={styles.footerText}>
                    Don't have an account? <Link to="/signup" style={styles.link}>Create Account</Link>
                </p>
            </div>
        </div>
    );
};

// CSS Styles
const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f0f2f5', fontFamily: 'Arial, sans-serif' },
    card: { background: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', width: '360px' },
    title: { textAlign: 'center', marginBottom: '20px', color: '#333' },
    form: { display: 'flex', flexDirection: 'column', gap: '15px' },
    input: { padding: '12px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '16px' },
    button: { padding: '12px', backgroundColor: '#0056b3', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' },
    footerText: { textAlign: 'center', marginTop: '15px', fontSize: '14px', color: '#666' },
    link: { color: '#0056b3', textDecoration: 'none', fontWeight: 'bold' }
};

export default Login;