import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Roadmap from './pages/Roadmap';
import Login from './pages/Login';
import History from './pages/History';
import { isLoggedIn, getUser, logout } from './services/auth';
import "./App.css";

function Navbar() {
  const user = getUser();
  const loggedIn = isLoggedIn();
  return (
    <nav className="navbar">
      <Link to="/" className="logo">AI Roadmappify</Link>
      <div className="nav-links">
        
        {loggedIn ? (
          <>
            <span style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.85rem' }}>
              Hi, {user?.name?.split(' ')[0]} 
            </span>
            <button
              className="btn-login"
              onClick={() => { logout(); window.location.href = '/'; }}
            >
              Log out
            </button>
          </>
        ) : (
          <Link to="/login" className="btn-login">Log in</Link>
        )}
        
        <Link to={loggedIn ? '/generate' : '/login'} className="btn-primary" style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem' }}>
          Get Started
        </Link>
        {loggedIn && (
          <Link to="/history" className="nav-link">History</Link>
        )}
      </div>
    </nav>
  );
}


function ProtectedRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}


class LandingPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      sent: false,
      name: "",
      email: "",
      message: "",
      contactOpen: false,
    };
  }

  handleSubmit = (e) => {
    e.preventDefault();
    this.setState({ sent: true });
    setTimeout(
      () =>
        this.setState({
          sent: false,
          name: "",
          email: "",
          message: "",
          contactOpen: false,
        }),
      2000
    );
  };

  toggleContact = () => {
    this.setState((prev) => ({ contactOpen: !prev.contactOpen }));
  };

  render() {
    const { sent, name, email, message, contactOpen } = this.state;

    return (
      <div>
        <Navbar />

        <section className="hero" id="home">
          {/* Floating Particles */}
          <div className="hero-particle particle-1"></div>
          <div className="hero-particle particle-2"></div>
          <div className="hero-particle particle-3"></div>
          <div className="hero-particle particle-4"></div>
          <div className="hero-particle particle-5"></div>

          {/* Sticker Icons Background */}
          <div className="hero-sticker hero-sticker-1">📚</div>
          <div className="hero-sticker hero-sticker-2">🚀</div>
          <div className="hero-sticker hero-sticker-3">💡</div>
          <div className="hero-sticker hero-sticker-4">🤖</div>
          <div className="hero-sticker hero-sticker-5">🎯</div>
          <div className="hero-sticker hero-sticker-6">📈</div>
          <div className="hero-sticker hero-sticker-7">⚙️</div>
          <div className="hero-sticker hero-sticker-8">🎨</div>
          <div className="hero-sticker hero-sticker-9">🔍</div>
          <div className="hero-sticker hero-sticker-10">✨</div>
          <div className="hero-sticker hero-sticker-11">🎓</div>
          <div className="hero-sticker hero-sticker-12">📝</div>

          <div className="hero-content">
            <h1 className="hero-title">
              Your Personal <br />
              <span className="highlight">Learning Roadmap</span>
              <br />
              Starts Here
            </h1>
            <p className="hero-desc">
              Tell us your goal. Our AI breaks it into a clear, structured
              roadmap path — from zero to mastery, one milestone at a time.
            </p>
            <div className="hero-buttons">
              <a href="#about" className="btn-primary">
                How It Works
              </a>
            </div>
          </div>
          <div className="hero-glow" />
        </section>

        <section className="about" id="about">
          <div className="about-inner">
            <div className="about-left">
              <p className="section-label">About the Project</p>
              <h2 className="section-title">
                We turn ambition into{" "}
                <span className="highlight">actionable steps</span>
              </h2>
              <p className="section-desc">
                AI-Roadmappify uses cutting-edge language models to
                analyse your current level and target destination, then
                constructs a curated, week-by-week learning plan —
                completely personalised to you.
              </p>
              <Link to={isLoggedIn() ? '/generate' : '/login'} className="btn-primary" style={{ display: 'inline-block', marginTop: '1.5rem' }}>
                Build My Roadmap →
              </Link>
            </div>

            <div className="about-cards">
              <div className="card">
                <span className="card-icon">🎯</span>
                <h3>Personalised Guidance</h3>
                <p>Roadmaps adapt to your existing knowledge, pace, and learning style.</p>
              </div>
              <div className="card">
                <span className="card-icon">🗺️</span>
                <h3>Structured Milestones</h3>
                <p>Complex topics broken into bite-sized, achievable checkpoints.</p>
              </div>
              <div className="card">
                <span className="card-icon">⚡</span>
                <h3>AI Intelligence</h3>
                <p>Powered by state-of-the-art models that understand context and intent.</p>
              </div>
              <div className="card">
                <span className="card-icon">📈</span>
                <h3>Progress Tracking</h3>
                <p>See how far you've come and what's next — always stay motivated.</p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section className="how-it-works" id="how-it-works">
          <div className="container">
            <div className="section-header">
              <p className="section-label">Our Process</p>
              <h2 className="section-title">How It Works in 4 Simple Steps</h2>
              <p className="section-desc">Get your personalized roadmap in minutes, not weeks.</p>
            </div>

            <div className="steps-grid">
              <div className="step-card">
                <div className="step-number">1</div>
                <h3>Tell Us Your Goal</h3>
                <p>Describe what you want to learn and your current skill level. Be as specific as possible.</p>
                <span className="step-icon">🎯</span>
              </div>
              <div className="step-card">
                <div className="step-number">2</div>
                <h3>AI Analysis</h3>
                <p>Our AI analyzes your goals and creates a personalized 6-month learning path just for you.</p>
                <span className="step-icon">🤖</span>
              </div>
              <div className="step-card">
                <div className="step-number">3</div>
                <h3>Get Your Roadmap</h3>
                <p>Receive a week-by-week breakdown with resources, milestones, and actionable tasks.</p>
                <span className="step-icon">🗺️</span>
              </div>
              <div className="step-card">
                <div className="step-number">4</div>
                <h3>Learn & Track</h3>
                <p>Follow your roadmap, track progress, and adjust as needed. We're with you every step.</p>
                <span className="step-icon">📈</span>
              </div>
            </div>
          </div>
        </section>

        {/* SUCCESS STORIES SECTION */}
        <section className="success-stories">
          <div className="container">
            <div className="section-header">
              <p className="section-label">Real Success</p>
              <h2 className="section-title">Learners Achieving Their Goals</h2>
              <p className="section-desc">See how others transformed their learning journey.</p>
            </div>

            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar">AK</div>
                  <div className="testimonial-info">
                    <h4>Ananya Kumar</h4>
                    <p>Beginner → Frontend Developer</p>
                  </div>
                </div>
                <p className="testimonial-text">"AI Roadmappify gave me the structure I needed. In 6 months, I went from zero to landing my first dev job. The week-by-week breakdown made it so manageable."</p>
                <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar">RJ</div>
                  <div className="testimonial-info">
                    <h4>Rajesh Jain</h4>
                    <p>Career Switcher → Full Stack</p>
                  </div>
                </div>
                <p className="testimonial-text">"I tried self-learning for months without progress. This roadmap saved me months of wasted time and confusion. Highly recommend!"</p>
                <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-avatar">PR</div>
                  <div className="testimonial-info">
                    <h4>Priya Sharma</h4>
                    <p>Student → AI Engineer</p>
                  </div>
                </div>
                <p className="testimonial-text">"The AI suggestions were spot-on. It felt like having a mentor guide me through complex topics. Best learning investment ever."</p>
                <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              </div>
            </div>
          </div>
        </section>

        <footer>
          <div className="footer-inner footer-center">
            <span className="footer-logo text-gradient">AI Roadmappify</span>
            <p className="footer-desc">
              Simplifying learning with AI. From beginner to expert — we map the journey so you can focus on moving forward.
            </p>
            <div className="footer-contact">
              <button className="btn-primary" onClick={this.toggleContact}>
                Contact Us
              </button>

            </div>
          </div>
        </footer>

        {/* Contact Popup Modal outside of footer to escape backdrop-filter containing block */}
        {contactOpen && (
          <div className="popup-overlay" onClick={(e) => e.target === e.currentTarget && this.toggleContact()}>
            <div className="popup-form">
              <h3 className="popup-title">Get In Touch</h3>
              <form className="contact-form" onSubmit={this.handleSubmit}>
                <input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => this.setState({ name: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => this.setState({ email: e.target.value })}
                  required
                />
                <textarea
                  placeholder="Your message…"
                  value={message}
                  onChange={(e) => this.setState({ message: e.target.value })}
                  required
                  rows="4"
                />
                <div className="form-actions">
                  <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                    {sent ? "✓ Sent!" : "Send Message"}
                  </button>
                  <button type="button" className="btn-close" onClick={this.toggleContact}>
                    ✕
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }
}


function GeneratePage() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Home />
      </main>
    </>
  );
}


function RoadmapPage() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Roadmap />
      </main>
    </>
  );
}

function HistoryPage() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <History />
      </main>
    </>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/generate"
          element={
            <ProtectedRoute>
              <GeneratePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/roadmap"
          element={
            <ProtectedRoute>
              <RoadmapPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <HistoryPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;

