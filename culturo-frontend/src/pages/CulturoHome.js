import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Posts from '../components/Posts';
import './Home.css';

function CulturoHome() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is logged in
        const userData = localStorage.getItem('user');
        
        if (!userData) {
            // Redirect to login if not logged in
            navigate('/login');
        } else {
            setUser(JSON.parse(userData));
            setLoading(false);
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <div className="culturo-home">
            {/* Header */}
            <header className="culturo-header">
                <div className="header-content">
                    <h1 className="header-logo">Culturo</h1>
                    
                    <nav className="header-nav">
                        <a href="/home" className="nav-link active">
                            <span className="nav-icon">🏠</span>
                            <span>Home</span>
                        </a>
                        <a href="/travel" className="nav-link">
                            <span className="nav-icon">✈️</span>
                            <span>Travel</span>
                        </a>
                        <a href="/businesses" className="nav-link">
                            <span className="nav-icon">🏪</span>
                            <span>Businesses</span>
                        </a>
                        <a href="/profile" className="nav-link">
                            <span className="nav-icon">👤</span>
                            <span>Profile</span>
                        </a>
                        <button onClick={handleLogout} className="logout-btn">
                            Logout
                        </button>
                    </nav>
                </div>
            </header>

            {/* Main Content */}
            <main className="main-content">
                {/* Welcome Banner */}
                <section className="welcome-banner">
                    <div className="welcome-content">
                        <h2>Welcome back, {user?.firstname}! 👋</h2>
                        <p>Your community awaits. Explore, connect, and share your journey.</p>
                    </div>

                    <div className="user-info-card">
                        <div className="user-avatar">
                            {user?.firstname?.[0]}{user?.lastname?.[0]}
                        </div>
                        <div className="user-details">
                            <h3>{user?.firstname} {user?.lastname}</h3>
                            <p className="user-email">{user?.email}</p>
                            <p className="user-username">@{user?.username}</p>
                            {user?.bio && <p className="user-bio">"{user.bio}"</p>}
                        </div>
                    </div>
                </section>

                {/* Quick Actions */}
                <section className="quick-actions">
                    <div className="action-card">
                        <div className="action-icon">✈️</div>
                        <h3>Plan Your Journey</h3>
                        <p>Discover cultural destinations and create personalized travel itineraries</p>
                        <button className="action-btn" onClick={() => navigate('/travel')}>
                            Explore Travel
                        </button>
                    </div>

                    <div className="action-card">
                        <div className="action-icon">🏪</div>
                        <h3>Support Local</h3>
                        <p>Find and support Black-owned businesses in your community</p>
                        <button className="action-btn" onClick={() => navigate('/businesses')}>
                            Find Businesses
                        </button>
                    </div>

                    <div className="action-card">
                        <div className="action-icon">📝</div>
                        <h3>Share Your Story</h3>
                        <p>Create posts about your experiences and connect with the community</p>
                        <button className="action-btn" onClick={() => navigate('/profile')}>
                            Create Post
                        </button>
                    </div>
                </section>

                {/* Community Feed Section */}
                <section className="feed-section">
                    <div className="section-header">
                        <h2>Community Feed</h2>
                        <p>See what's happening in the HBCU community</p>
                    </div>

                    <Posts />
                </section>

                {/* Feature Highlights */}
                <section className="feature-highlights">
                    <h2>Why Culturo?</h2>
                    <div className="highlights-grid">
                        <div className="highlight-card">
                            <span className="highlight-icon">🎓</span>
                            <h4>HBCU Community</h4>
                            <p>Connect with students and alumni from HBCUs across the nation</p>
                        </div>

                        <div className="highlight-card">
                            <span className="highlight-icon">🌍</span>
                            <h4>Cultural Exploration</h4>
                            <p>Discover destinations that celebrate Black culture and history</p>
                        </div>

                        <div className="highlight-card">
                            <span className="highlight-icon">💼</span>
                            <h4>Support Black Business</h4>
                            <p>Find and promote Black-owned businesses in your community</p>
                        </div>

                        <div className="highlight-card">
                            <span className="highlight-icon">🤝</span>
                            <h4>Build Connections</h4>
                            <p>Network with like-minded individuals and share experiences</p>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="culturo-footer">
                <p>&copy; 2024 Culturo - Connecting the HBCU Community</p>
                <div className="footer-links">
                    <a href="/about">About</a>
                    <a href="/contact">Contact</a>
                    <a href="/privacy">Privacy</a>
                    <a href="/terms">Terms</a>
                </div>
            </footer>
        </div>
    );
}

export default CulturoHome;