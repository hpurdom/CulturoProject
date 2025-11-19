import React, { useState, useEffect } from 'react';
import './Comments.css';

function Comments({ postId }) {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(true);
    const [showComments, setShowComments] = useState(false);
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (showComments) {
            fetchComments();
        }
    }, [showComments, postId]);

    const fetchComments = async () => {
        try {
            const response = await fetch(`http://localhost:8080/api/posts/${postId}/comments`);
            if (response.ok) {
                const data = await response.json();
                setComments(data);
            }
        } catch (error) {
            console.error('Error fetching comments:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        
        if (!newComment.trim()) {
            alert('Comment cannot be empty!');
            return;
        }

        try {
            const response = await fetch(`http://localhost:8080/api/posts/${postId}/comments`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content: newComment,
                    userId: user.id
                }),
            });

            if (response.ok) {
                const createdComment = await response.json();
                setComments([...comments, createdComment]);
                setNewComment('');
            } else {
                alert('Failed to add comment');
            }
        } catch (error) {
            console.error('Error adding comment:', error);
            alert('Error adding comment. Please try again.');
        }
    };

    return (
        <div className="comments-section">
            <button 
                className="toggle-comments-btn"
                onClick={() => setShowComments(!showComments)}
            >
                <span className="comment-icon">💬</span>
                {showComments ? 'Hide' : 'View'} Comments ({comments.length})
            </button>

            {showComments && (
                <div className="comments-container">
                    {/* Add Comment Form */}
                    <form onSubmit={handleAddComment} className="add-comment-form">
                        <div className="comment-input-wrapper">
                            <div className="comment-avatar">
                                {user?.firstname?.[0]}{user?.lastname?.[0]}
                            </div>
                            <input
                                type="text"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Write a comment..."
                                className="comment-input"
                            />
                            <button type="submit" className="send-comment-btn">
                                Send
                            </button>
                        </div>
                    </form>

                    {/* Comments List */}
                    <div className="comments-list">
                        {loading ? (
                            <p className="loading-comments">Loading comments...</p>
                        ) : comments.length === 0 ? (
                            <p className="no-comments">No comments yet. Be the first to comment!</p>
                        ) : (
                            comments.map((comment) => (
                                <div key={comment.id} className="comment-item">
                                    <div className="comment-avatar">
                                        {comment.user?.firstname?.[0]}{comment.user?.lastname?.[0]}
                                    </div>
                                    <div className="comment-content-wrapper">
                                        <div className="comment-header">
                                            <span className="comment-author">
                                                {comment.user?.firstname} {comment.user?.lastname}
                                            </span>
                                            <span className="comment-time">
                                                {new Date(comment.createdAt).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </span>
                                        </div>
                                        <div className="comment-text">
                                            {comment.content}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Comments;