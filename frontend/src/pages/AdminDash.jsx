import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const AdminDash = () => {
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState({ totalUsers: 18, pending: 2, health: 100 });
    const navigate = useNavigate();

    useEffect(() => {
        const loggedInUser = JSON.parse(localStorage.getItem("user"));
        
        // 1. Make the role check flexible for 'admin', 'ADMIN', or 'ROLE_ADMIN'
        const userRole = loggedInUser?.role?.toUpperCase() || "";
        
        if (!loggedInUser || (userRole !== 'ADMIN' && userRole !== 'ROLE_ADMIN')) {
            console.warn("Unauthorized role detected or missing user. Redirecting...");
            navigate('/login/admin');
        } else {
            // Pass the user object so we can use their token
            fetchData(loggedInUser);
        }
    }, [navigate]);

    const fetchData = async (user) => {
        try {
            // 2. Attach the Authorization header so Spring Security allows the request
            const response = await axios.get("http://localhost:8080/api/users/all", {
                headers: {
                    Authorization: `Bearer ${user.token}` // Ensure 'token' matches the key in your localStorage
                }
            });
            setUsers(response.data);
        } catch (err) {
            console.error("Error loading admin data", err);
            
            // If the backend rejects the token (expired or invalid), force a logout
            if (err.response && (err.response.status === 401 || err.response.status === 403)) {
                localStorage.clear();
                navigate('/login/admin');
            }
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <div style={styles.dashboard}>
            {/* 1. Sidebar */}
            <aside style={styles.sidebar}>
                <div style={styles.logo}>🛡️ Admin Panel</div>
                <nav style={styles.nav}>
                    <Link to="/admin-dashboard" style={styles.navItem}>📊 Dashboard</Link>
                    <Link to="/reports" style={styles.navItem}>📄 Reports</Link>
                    <Link to="/settings" style={styles.navItem}>⚙️ Configuration</Link>
                </nav>
            </aside>

            {/* 2. Main Content Area */}
            <main style={styles.main}>
                <header style={styles.header}>
                    <h2>Admin Dashboard</h2>
                    <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
                </header>

                {/* 3. Top Metrics Row */}
                <div style={styles.statsGrid}>
                    <div style={styles.statCard}>
                        <h4>Overall Usage</h4>
                        <h2 style={{color: '#3498db'}}>{stats.totalUsers}</h2>
                        <p>Total Registered Users</p>
                    </div>
                    <div style={styles.statCard}>
                        <h4>Pending Registrations</h4>
                        <h2 style={{color: '#e67e22'}}>{stats.pending}</h2>
                        <span style={styles.badge}>Review Needed</span>
                    </div>
                    <div style={styles.statCard}>
                        <h4>Data Health</h4>
                        <h2 style={{color: '#2ecc71'}}>{stats.health}%</h2>
                        <p>System-wide Sync</p>
                    </div>
                </div>

                {/* 4. User Management Table */}
                <section style={styles.tableSection}>
                    <h3>User Management</h3>
                    <div style={styles.searchBar}>
                        <input type="text" placeholder="Search Users..." style={styles.input} />
                        <button style={styles.actionBtn}>Search</button>
                    </div>
                    
                    <table style={styles.table}>
                        <thead>
                            <tr style={styles.tableHeader}>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Last Update</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length > 0 ? users.map((u) => (
                                <tr key={u.id} style={styles.tableRow}>
                                    <td>{u.username}</td>
                                    <td>{u.email}</td>
                                    <td><span style={styles.roleBadge}>{u.role}</span></td>
                                    <td>Mar 31, 2026</td>
                                    <td>
                                        <button style={styles.editBtn}>Edit</button>
                                        <button style={styles.delBtn}>Delete</button>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="5" style={{padding: '20px', textAlign: 'center'}}>No users found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </section>
            </main>
        </div>
    );
};

// Styles to match the Prototype Layout
const styles = {
    dashboard: { display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa' },
    sidebar: { width: '240px', background: '#2c3e50', color: 'white', padding: '20px' },
    logo: { fontSize: '20px', fontWeight: 'bold', marginBottom: '40px', textAlign: 'center' },
    nav: { display: 'flex', flexDirection: 'column', gap: '15px' },
    navItem: { color: 'white', textDecoration: 'none', padding: '10px', borderRadius: '5px', background: 'rgba(255,255,255,0.1)' },
    main: { flex: 1, padding: '30px' },
    header: { display: 'flex', justifyContent: 'space-between', marginBottom: '30px' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' },
    statCard: { background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', textAlign: 'center' },
    badge: { background: '#fff3cd', color: '#856404', padding: '4px 8px', borderRadius: '4px', fontSize: '12px' },
    tableSection: { background: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
    searchBar: { display: 'flex', gap: '10px', marginBottom: '20px' },
    input: { padding: '8px', border: '1px solid #ddd', borderRadius: '5px', flex: 1 },
    table: { width: '100%', borderCollapse: 'collapse' },
    tableHeader: { textAlign: 'left', background: '#f1f3f5', color: '#495057' },
    tableRow: { borderBottom: '1px solid #eee' },
    roleBadge: { background: '#e9ecef', padding: '2px 8px', borderRadius: '10px', fontSize: '12px' },
    actionBtn: { padding: '8px 15px', borderRadius: '5px', border: 'none', background: '#3498db', color: 'white', cursor: 'pointer' },
    editBtn: { marginRight: '5px', padding: '5px 10px', background: '#2ecc71', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' },
    delBtn: { padding: '5px 10px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' },
    logoutBtn: { background: '#e74c3c', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }
};

export default AdminDash;