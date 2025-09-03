import React from 'react';

const LandingPage = () => {
  const backgroundImageUrl = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80';

  return (
    <div style={{ ...styles.container, backgroundImage: `url(${backgroundImageUrl})` }}>
      <div style={styles.overlay}>
        <nav style={styles.navbar}>
          <div style={styles.logo}>CyberGuard DPI</div>
          <div>
            <a href="#features" style={styles.navLink}>Features</a>
            <a href="#about" style={styles.navLink}>About</a>
            <a href="#contact" style={styles.navLink}>Contact</a>
            <button style={styles.loginButton} onClick={() => window.location.href = '/login'}>
              Login
            </button>
          </div>
        </nav>
        <header style={styles.hero}>
          <h1 style={styles.heroTitle}>Privacy-First Deep Packet Inspection</h1>
          <p style={styles.heroSubtitle}>
            Safeguarding networks with advanced threat detection while preserving user privacy and data integrity.
          </p>
          <button style={styles.ctaButton} onClick={() => alert('Get Started clicked!')}>
            Get Started
          </button>
        </header>
        <section id="features" style={styles.featuresSection}>
          <h2>Features</h2>
          <ul style={styles.featuresList}>
            <li>Real-time Traffic Monitoring</li>
            <li>Advanced Threat Detection</li>
            <li>Privacy-Preserving Anonymization</li>
            <li>Role-Based Access Control</li>
            <li>Comprehensive Audit Logs</li>
          </ul>
        </section>
        <section id="about" style={styles.aboutSection}>
          <h2>About CyberGuard DPI</h2>
          <p>
            CyberGuard DPI empowers organizations to inspect network packets securely, detecting threats without compromising user privacy.
          </p>
        </section>
        <footer style={styles.footer}>
          <p>© 2025 CyberGuard DPI. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: `'Segoe UI', Tahoma, Geneva, Verdana, sans-serif`,
    color: '#f0f0f0',
    minHeight: '100vh',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative',
    overflowX: 'hidden',
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.65)',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '20px 50px',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  logo: {
    fontWeight: 'bold',
    fontSize: '26px',
    cursor: 'pointer',
    color: '#ffd700',
  },
  navLink: {
    color: '#f0f0f0',
    margin: '0 15px',
    textDecoration: 'none',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'color 0.3s ease',
  },
  loginButton: {
    backgroundColor: '#ffd700',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '700',
    color: '#000',
    marginLeft: '25px',
  },
  hero: {
    textAlign: 'center',
    padding: '120px 20px 80px',
    flexGrow: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  heroTitle: {
    fontSize: '4rem',
    marginBottom: '20px',
    color: '#ffd700',
    textShadow: '2px 2px 6px rgba(0,0,0,0.8)',
  },
  heroSubtitle: {
    fontSize: '1.5rem',
    marginBottom: '40px',
    maxWidth: '650px',
    margin: '0 auto 40px',
    lineHeight: '1.5',
    color: '#ccc',
    textShadow: '1px 1px 4px rgba(0,0,0,0.7)',
  },
  ctaButton: {
    backgroundColor: '#ffd700',
    color: '#000',
    border: 'none',
    fontSize: '1.35rem',
    padding: '15px 50px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '700',
    boxShadow: '0 5px 15px rgba(255, 215, 0, 0.7)',
    transition: 'background-color 0.3s ease',
  },
  featuresSection: {
    padding: '60px 30px',
    backgroundColor: 'rgba(0,0,0,0.7)',
    textAlign: 'center',
  },
  featuresList: {
    listStyleType: 'none',
    padding: 0,
    fontSize: '1.2rem',
    maxWidth: 700,
    margin: '20px auto 0',
    lineHeight: 2,
    color: '#ffd700',
  },
  aboutSection: {
    padding: '60px 30px',
    maxWidth: 800,
    margin: '0 auto 80px',
    textAlign: 'center',
    color: '#ccc',
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: '8px',
  },
  footer: {
    backgroundColor: 'transparent',
    color: '#999',
    textAlign: 'center',
    paddingBottom: '20px',
  },
};

export default LandingPage;
