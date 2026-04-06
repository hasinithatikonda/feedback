import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate();

    // Roles based on your prototype columns
    const roles = [
        { 
            id: 'student', 
            title: 'Student Portal', 
            desc: 'Submit feedback and view your history.', 
            color: '#4361ee',
            icon: '🎓' 
        },
        { 
            id: 'teacher', 
            title: 'Teacher Portal', 
            desc: 'View class analytics and student feedback.', 
            color: '#2ecc71',
            icon: '👨‍🏫' 
        },
        { 
            id: 'admin', 
            title: 'Admin Control', 
            desc: 'Manage users and system configurations.', 
            color: '#8e44ad',
            icon: '🛡️' 
        }
    ];

    return (
        <div style={styles.container}>
            <div style={styles.content}>
                <h1 style={styles.mainTitle}>Student Teacher Feedback System</h1>
                <p style={styles.subtitle}>Select your access level to continue</p>

                <div style={styles.grid}>
                    {roles.map((role) => (
                        <div 
                            key={role.id} 
                            style={styles.card} 
                            onClick={() => navigate(`/login/${role.id}`)}
                        >
                            <div style={{...styles.iconBg, backgroundColor: role.color}}>
                                {role.icon}
                            </div>
                            <h3 style={styles.cardTitle}>{role.title}</h3>
                            <p style={styles.cardDesc}>{role.desc}</p>
                            <button style={{...styles.btn, backgroundColor: role.color}}>
                                Enter as {role.id.charAt(0).toUpperCase() + role.id.slice(1)}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        fontFamily: "'Inter', sans-serif",
        padding: '20px'
    },
    content: {
        textAlign: 'center',
        maxWidth: '1000px',
        width: '100%'
    },
    mainTitle: {
        fontSize: '32px',
        color: '#1a1a1a',
        marginBottom: '10px'
    },
    subtitle: {
        color: '#666',
        marginBottom: '40px',
        fontSize: '18px'
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px'
    },
    card: {
        background: '#ffffff',
        padding: '30px',
        borderRadius: '16px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        border: '1px solid #eee'
    },
    iconBg: {
        width: '60px',
        height: '60px',
        borderRadius: '12px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '30px',
        marginBottom: '20px',
        color: 'white'
    },
    cardTitle: {
        margin: '0 0 10px 0',
        fontSize: '20px',
        color: '#333'
    },
    cardDesc: {
        fontSize: '14px',
        color: '#777',
        lineHeight: '1.5',
        marginBottom: '25px'
    },
    btn: {
        marginTop: 'auto',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '8px',
        color: 'white',
        fontWeight: 'bold',
        cursor: 'pointer',
        width: '100%'
    }
};

export default LandingPage;