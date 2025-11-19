import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

function Profile() {
    const [user, setUser] = useState(null);
    const [userPosts, setUserPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [editedBio, setEditedBio] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const userData = localStorage.getItem('user');
        
        if (!userData) {
            navigate('/login');
        } else {
            const parsedUser = JSON.parse(userData);
            setUser(parsedUser);
            setEditedBio(parsedUser.bio || '');
            fetchUserPosts(parsedUser.id);
        }
    }, [navigate]);

    const fetchUserPosts = async (userId) => {
        try {
            const response = await fetch(`http://localhost:8080/api/posts/user/${userId}`);
            if (response.ok) {
                const data = await response.json();
                setUserPosts(data);
            }
        } catch (error) {
            console.error('Error fetching user posts:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSaveBio = async () => {
        try {
            const response = await fetch(`http://localhost:8080/api/users/${user.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...user,
                    bio: editedBio
                }),
            });

            if (response.ok) {
                const updatedUser = await response.json();
                setUser(updatedUser);
                localStorage.setItem('user', JSON.stringify(updatedUser));
                setIsEditing(false);
            }
        } catch (error) {
            console.error('Error updating bio:', error);
            alert('Failed to update bio');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (loading) {
        return <div className="loading">Loading profile...</div>;
    }

    return (
        <div className="profile-page">
            {/* Header */}
            <header className="culturo-header">
                <div className="header-content">
                    <h1 className="header-logo">Culturo</h1>
                    
                    <nav className="header-nav">
                        <a href="/home" className="nav-link">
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
                        <a href="/profile" className="nav-link active">
                            <span className="nav-icon">👤</span>
                            <span>Profile</span>
                        </a>
                        <button onClick={handleLogout} className="logout-btn">
                            Logout
                        </button>
                    </nav>
                </div>
            </header>

            {/* Profile Content */}
            <main className="profile-content">
                {/* Profile Header Card */}
                <div className="profile-header-card">
                    <div className="profile-cover"></div>
                    <div className="profile-info-section">
                        <div className="profile-avatar-large">
                            {user?.firstname?.[0]}{user?.lastname?.[0]}
                        </div>
                        <div className="profile-details">
                            <h1>{user?.firstname} {user?.lastname}</h1>
                            <p className="profile-username">@{user?.username}</p>
                            <p className="profile-email">{user?.email}</p>
                            
                            {/* Bio Section */}
                            <div className="profile-bio-section">
                                {isEditing ? (
                                    <div className="bio-edit-form">
                                        <textarea
                                            value={editedBio}
                                            onChange={(e) => setEditedBio(e.target.value)}
                                            placeholder="Tell us about yourself..."
                                            rows="3"
                                            maxLength="200"
                                        />
                                        <div className="bio-edit-actions">
                                            <button onClick={handleSaveBio} className="save-bio-btn">
                                                Save
                                            </button>
                                            <button onClick={() => setIsEditing(false)} className="cancel-bio-btn">
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="bio-display">
                                        <p className="bio-text">
                                            {user?.bio || "No bio yet. Click 'Edit Profile' to add one!"}
                                        </p>
                                        <button onClick={() => setIsEditing(true)} className="edit-profile-btn">
                                            Edit Profile
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="profile-stats">
                    <div className="stat-card">
                        <div className="stat-icon">📝</div>
                        <div className="stat-info">
                            <h3>{userPosts.length}</h3>
                            <p>Posts</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">👥</div>
                        <div className="stat-info">
                            <h3>0</h3>
                            <p>Followers</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">🎓</div>
                        <div className="stat-info">
                            <h3>Shaw U</h3>
                            <p>University</p>
                        </div>
                    </div>
                </div>

                {/* User Posts */}
                <div className="profile-posts-section">
                    <h2>My Posts</h2>
                    {userPosts.length === 0 ? (
                        <div className="no-user-posts">
                            <div className="no-posts-icon">📝</div>
                            <h3>No posts yet</h3>
                            <p>Start sharing your thoughts with the community!</p>
                            <button onClick={() => navigate('/home')} className="go-home-btn">
                                Go to Home
                            </button>
                        </div>
                    ) : (
                        <div className="user-posts-grid">
                            {userPosts.map((post) => (
                                <div key={post.id} className="user-post-card">
                                    <div className="post-date">
                                        {new Date(post.createdAt).toLocaleDateString('en-US', {
                                            month: 'short',
                                            day: 'numeric',
                                            year: 'numeric'
                                        })}
                                    </div>
                                    <p className="post-content">{post.content}</p>
                                    <div className="post-stats">
                                        <span>👍 {post.likes || 0} likes</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default Profile;