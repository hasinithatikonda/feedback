const Sidebar = ({ role, links }) => (
  <div style={styles.sidebar}>
    <div style={styles.brand}>🚀 FeedbackSys</div>
    <div style={styles.roleTag}>{role} PORTAL</div>
    <nav style={styles.nav}>
      {links.map(link => (
        <a key={link.name} href={link.path} style={styles.link}>
          {link.icon} {link.name}
        </a>
      ))}
    </nav>
  </div>
);

const styles = {
  sidebar: { width: '260px', background: '#1e1e2f', color: '#fff', height: '100vh', padding: '20px', position: 'fixed' },
  brand: { fontSize: '22px', fontWeight: '800', marginBottom: '30px', color: '#b2addc' },
  roleTag: { fontSize: '12px', opacity: 0.6, letterSpacing: '1px', marginBottom: '20px' },
  link: { display: 'block', padding: '12px', color: '#adb5bd', textDecoration: 'none', borderRadius: '8px', marginBottom: '5px', transition: '0.3s' },
};