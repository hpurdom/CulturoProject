import React, { useState, useEffect } from 'react';
import Comments from './Comments';
import './Posts.css';

function Posts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newPost, setNewPost] = useState('');
    const [showCreatePost, setShowCreatePost] = useState(false);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/posts');
            if (response.ok) {
                const data = await response.json();
                setPosts(data);
            } else {
                console.error('Failed to fetch posts');
            }
        } catch (error) {
            console.error('Error fetching posts:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreatePost = async (e) => {
        e.preventDefault();
        
        if (!newPost.trim()) {
            alert('Post content cannot be empty!');
            return;
        }

        try {
            const response = await fetch('http://localhost:8080/api/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content: newPost,
                    userId: user.id
                }),
            });

            if (response.ok) {
                const createdPost = await response.json();
                setPosts([createdPost, ...posts]);
                setNewPost('');
                setShowCreatePost(false);
            } else {
                alert('Failed to create post');
            }
        } catch (error) {
            console.error('Error creating post:', error);
            alert('Error creating post. Please try again.');
        }
    };

    const handleLikePost = async (postId) => {
        try {
            const response = await fetch(`http://localhost:8080/api/posts/${postId}/like`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.id }),
            });

            if (response.ok) {
                fetchPosts();
            }
        } catch (error) {
            console.error('Error liking post:', error);
        }
    };

    if (loading) {
        return <div className="posts-loading">Loading posts...</div>;
    }

    return (
        <div className="posts-container">
            {/* Create Post Section */}
            <div className="create-post-section">
                {!showCreatePost ? (
                    <button 
                        className="show-create-btn"
                        onClick={() => setShowCreatePost(true)}
                    >
                        <span className="create-icon">✏️</span>
                        What's on your mind, {user?.firstname}?
                    </button>
                ) : (
                    <form onSubmit={handleCreatePost} className="create-post-form">
                        <textarea
                            value={newPost}
                            onChange={(e) => setNewPost(e.target.value)}
                            placeholder="Share your thoughts, experiences, or travel stories..."
                            rows="4"
                            autoFocus
                        />
                        <div className="create-post-actions">
                            <button type="submit" className="submit-post-btn">
                                Post
                            </button>
                            <button 
                                type="button" 
                                className="cancel-post-btn"
                                onClick={() => {
                                    setShowCreatePost(false);
                                    setNewPost('');
                                }}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>

            {/* Posts Feed */}
            <div className="posts-feed">
                {posts.length === 0 ? (
                    <div className="no-posts">
                        <div className="no-posts-icon">📝</div>
                        <h3>No posts yet</h3>
                        <p>Be the first to share something with the community!</p>
                    </div>
                ) : (
                    posts.map((post) => (
                        <div key={post.id} className="post-card">
                            <div className="post-header">
                                <div className="post-author">
                                    <div className="author-avatar">
                                        {post.user?.firstname?.[0]}{post.user?.lastname?.[0]}
                                    </div>
                                    <div className="author-info">
                                        <h4>{post.user?.firstname} {post.user?.lastname}</h4>
                                        <p className="post-time">
                                            {new Date(post.createdAt).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="post-content">
                                <p>{post.content}</p>
                            </div>

                            <div className="post-actions">
                                <button 
                                    className="action-btn like-btn"
                                    onClick={() => handleLikePost(post.id)}
                                >
                                    <span className="action-icon">👍</span>
                                    <span>Like ({post.likes || 0})</span>
                                </button>
                                <button className="action-btn comment-btn">
                                    <span className="action-icon">💬</span>
                                    <span>Comment</span>
                                </button>
                                <button className="action-btn share-btn">
                                    <span className="action-icon">📤</span>
                                    <span>Share</span>
                                </button>
                            </div>

                            {/* Comments Component */}
                            <Comments postId={post.id} />
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Posts;