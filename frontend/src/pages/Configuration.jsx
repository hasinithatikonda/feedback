import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Configuration = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <div style={styles.dashboard}>
            {/* Sidebar */}
            <aside style={styles.sidebar}>
                <div style={styles.logo}>🛡️ Admin Panel</div>
                <nav style={styles.nav}>
                    <Link to="/admin-dashboard" style={styles.navItem}>📊 Dashboard</Link>
                    <Link to="/reports" style={styles.navItem}>📄 Reports</Link>
                    <Link to="/settings" style={{...styles.navItem, ...styles.activeNavItem}}>⚙️ Configuration</Link>
                </nav>
            </aside>

            {/* Main Content Area */}
            <main style={styles.main}>
                <header style={styles.header}>
                    <h2>System Configuration</h2>
                    <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
                </header>

                <div style={styles.card}>
                    <h3>Global Settings</h3>
                    <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div>
                            <label style={styles.label}>Maintenance Mode</label>
                            <select style={styles.input}>
                                <option>Off (System Active)</option>
                                <option>On (Maintenance)</option>
                            </select>
                        </div>
                        <div>
                            <label style={styles.label}>Default User Role</label>
                            <select style={styles.input}>
                                <option>Student</option>
                                <option>Teacher</option>
                            </select>
                        </div>
                        <button style={styles.actionBtn}>Save Changes</button>
                    </div>
                </div>
            </main>
        </div>
    );
};

const styles = {
    dashboard: { display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa' },
    sidebar: { width: '240px', background: '#2c3e50', color: 'white', padding: '20px' },
    logo: { fontSize: '20px', fontWeight: 'bold', marginBottom: '40px', textAlign: 'center' },
    nav: { display: 'flex', flexDirection: 'column', gap: '15px' },
    navItem: { color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', background: 'rgba(255,255,255,0.1)' },
    activeNavItem: { background: '#3498db', fontWeight: 'bold' },
    main: { flex: 1, padding: '30px' },
    header: { display: 'flex', justifyContent: 'space-between', marginBottom: '30px' },
    card: { background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', maxWidth: '500px' },
    label: { display: 'block', fontWeight: 'bold', marginBottom: '5px', color: '#2c3e50' },
    input: { padding: '10px', border: '1px solid #ddd', borderRadius: '5px', width: '100%', boxSizing: 'border-box' },
    actionBtn: { padding: '10px 20px', borderRadius: '5px', border: 'none', background: '#3498db', color: 'white', cursor: 'pointer', marginTop: '10px' },
    logoutBtn: { background: '#e74c3c', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }
};

export default Configuration;