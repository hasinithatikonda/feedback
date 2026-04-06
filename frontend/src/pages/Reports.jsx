import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Reports = () => {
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
                    <Link to="/reports" style={{...styles.navItem, ...styles.activeNavItem}}>📄 Reports</Link>
                    <Link to="/settings" style={styles.navItem}>⚙️ Configuration</Link>
                </nav>
            </aside>

            {/* Main Content Area */}
            <main style={styles.main}>
                <header style={styles.header}>
                    <h2>System Reports</h2>
                    <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
                </header>

                <div style={styles.card}>
                    <h3>Generate Reports</h3>
                    <p>Select a date range and module to export system data.</p>
                    <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                        <input type="date" style={styles.input} />
                        <input type="date" style={styles.input} />
                        <button style={styles.actionBtn}>Export CSV</button>
                        <button style={styles.actionBtn}>Export PDF</button>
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
    card: { background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
    input: { padding: '10px', border: '1px solid #ddd', borderRadius: '5px' },
    actionBtn: { padding: '10px 20px', borderRadius: '5px', border: 'none', background: '#2ecc71', color: 'white', cursor: 'pointer' },
    logoutBtn: { background: '#e74c3c', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }
};

export default Reports;