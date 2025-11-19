import React, { useState } from 'react';
import './Login.css';

function CulturoLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [firstname, setFirstname] = useState('');
    const [lastname, setLastname] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        try {
            const response = await fetch('http://localhost:8080/api/users/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Login successful:', data);
                localStorage.setItem('user', JSON.stringify(data.user));
                setMessage('Login successful! Redirecting...');
                setTimeout(() => {
                    window.location.href = '/home';
                }, 1000);
            } else {
                const error = await response.json();
                setMessage(error.error || 'Login failed. Please check your credentials.');
            }
        } catch (error) {
            console.error('Error logging in:', error);
            setMessage('Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');

        if (!email || !username || !firstname || !lastname || !password) {
            setMessage('Please fill in all fields.');
            setLoading(false);
            return;
        }

        if (password.length < 8) {
            setMessage('Password must be at least 8 characters long.');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch('http://localhost:8080/api/users/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    email, 
                    username, 
                    firstname, 
                    lastname, 
                    password 
                }),
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Registration successful:', data);
                setMessage('Registration successful! Please log in.');
                
                setEmail('');
                setUsername('');
                setFirstname('');
                setLastname('');
                setPassword('');
                
                setTimeout(() => {
                    setIsLogin(true);
                    setMessage('');
                }, 2000);
            } else {
                const error = await response.json();
                setMessage(error.error || 'Registration failed. Please try again.');
            }
        } catch (error) {
            console.error('Error signing up:', error);
            setMessage('Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="form-container">
                <div className="header-section">
                    <h1 className="culturo-logo">Culturo</h1>
                    <p className="tagline">Connecting the HBCU Community</p>
                </div>

                <div className="slider">
                    <div className={`slider-tab ${isLogin ? '' : 'signup-active'}`}></div>
                    <button 
                        className={`tab ${isLogin ? 'active' : ''}`}
                        onClick={() => setIsLogin(true)}
                    >
                        Login
                    </button>
                    <button 
                        className={`tab ${!isLogin ? 'active' : ''}`}
                        onClick={() => setIsLogin(false)}
                    >
                        Sign Up
                    </button>
                </div>

                {message && (
                    <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>
                        {message}
                    </div>
                )}

                {isLogin ? (
                    <form onSubmit={handleLogin} className="form">
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your.email@shawu.edu"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="submit-btn"
                            disabled={loading}
                        >
                            {loading ? 'Logging in...' : 'Login to Culturo'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleSignup} className="form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>First Name</label>
                                <input
                                    type="text"
                                    value={firstname}
                                    onChange={(e) => setFirstname(e.target.value)}
                                    placeholder="First name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Last Name</label>
                                <input
                                    type="text"
                                    value={lastname}
                                    onChange={(e) => setLastname(e.target.value)}
                                    placeholder="Last name"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your.email@shawu.edu"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Choose a username"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="At least 8 characters"
                                required
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="submit-btn"
                            disabled={loading}
                        >
                            {loading ? 'Creating Account...' : 'Join Culturo'}
                        </button>
                    </form>
                )}

                <div className="features-footer">
                    <div className="feature">
                        <span className="feature-icon">✈️</span>
                        <span>Travel Blog</span>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">🏪</span>
                        <span>Black-Owned Businesses</span>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">🎓</span>
                        <span>HBCU Community</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CulturoLogin;