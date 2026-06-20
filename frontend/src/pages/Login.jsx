import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebase.js';
import logoImg from '../assets/logo.png';

function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [navbarVisible, setNavbarVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // Hide navbar when scrolled down more than 100px
      if (window.scrollY > 100) {
        setNavbarVisible(false);
      } else {
        setNavbarVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');

    try {
      setError('');
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to log in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleContinueClick = () => {
    const loginSection = document.getElementById('login-card-section');
    if (loginSection) {
      loginSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="auth-page" style={{ flexDirection: 'column', height: 'auto', minHeight: '100vh', overflowY: 'auto' }}>
      
      {/* Floating Blurred Navbar */}
      <header className={`landing-navbar-wrapper ${!navbarVisible ? 'navbar-hidden' : ''}`}>
        <div className="landing-navbar">
          <div className="landing-navbar-logo" style={{ display: 'flex', alignItems: 'center' }}>
            <img src={logoImg} alt="KnowledgeAI Logo" style={{ height: '36px', width: 'auto' }} />
          </div>
          <div className="landing-navbar-menu" style={{ position: 'relative' }}>
            <button 
              className="menu-trigger" 
              onClick={() => setShowMenu(!showMenu)}
              aria-label="Toggle menu"
            >
              ⋮
            </button>
            
            {showMenu && (
              <div className="menu-dropdown">
                <div className="dropdown-section">
                  <div className="dropdown-section-title">Made by</div>
                  
                  <div className="dropdown-member">
                    <span className="dropdown-member-id">IU244123017</span>
                    <span className="dropdown-member-name">Parthiv Umeshkumar Gajjar</span>
                  </div>
                  
                  <div className="dropdown-member">
                    <span className="dropdown-member-id">IU2441230018</span>
                    <span className="dropdown-member-name">Nihar Mistry</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="landing-hero">
        <h1>
          Simplify Your Study Material With <span className="rainbow-text">AI</span> Powered Tools
        </h1>
        <p className="landing-subtitle">
          Introducing Knowledge-AI, your Document made Simple.
        </p>
        <button className="landing-continue-btn" onClick={handleContinueClick}>
          Continue
        </button>
      </section>

      {/* Login Authentication Card */}
      <section id="login-card-section" className="login-card-section">
        <div className="auth-panel">
          <div className="brand-block" style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%', gap: '16px' }}>
            <img src={logoImg} alt="KnowledgeAI Logo" style={{ height: '80px', width: 'auto' }} />
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Welcome back</h1>
          </div>

          {error && (
            <div className="error-message" style={{ color: '#ff4d4f', marginTop: '12px', fontSize: '0.9rem', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" required />

            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" placeholder="Enter password" required />

            <button type="submit" className="primary-button" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="switch-text">
            New to KnowledgeAI? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
