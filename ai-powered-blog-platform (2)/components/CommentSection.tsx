
import React, { useState, useEffect } from 'react';
import { Comment } from '../types';
import { getCommentsByPostId, createComment } from '../services/supabaseService';
import { useUser, SignedIn, SignedOut } from '../hooks/useClerkMock';
import LoadingSpinner from './LoadingSpinner';

interface CommentSectionProps {
  postId: string;
}

const CommentSection: React.FC<CommentSectionProps> = ({ postId }) => {
  const { user } = useUser();
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchComments = async () => {
      setLoading(true);
      const fetchedComments = await getCommentsByPostId(postId);
      setComments(fetchedComments);
      setLoading(false);
    };
    fetchComments();
  }, [postId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;
    setSubmitting(true);
    const created = await createComment(postId, user.id, newComment.trim());
    setComments([created, ...comments]);
    setNewComment('');
    setSubmitting(false);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="mt-12 pt-8 border-t border-gray-700">
      <h3 className="text-2xl font-bold mb-6">Comments ({comments.length})</h3>
      
      <SignedIn>
        <form onSubmit={handleSubmit} className="mb-8">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            rows={3}
            disabled={submitting}
          />
          <button
            type="submit"
            className="mt-3 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:bg-gray-600 transition-colors"
            disabled={submitting || !newComment.trim()}
          >
            {submitting ? 'Submitting...' : 'Submit Comment'}
          </button>
        </form>
      </SignedIn>
      
      <SignedOut>
        <div className="mb-8 p-4 bg-gray-800 rounded-md text-center text-gray-400">
            <p>Please sign in to leave a comment.</p>
        </div>
      </SignedOut>

      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex items-start space-x-4 p-4 bg-gray-800/50 rounded-lg">
            <img src={comment.author.imageUrl} alt={comment.author.fullName} className="w-10 h-10 rounded-full" />
            <div>
              <div className="flex items-center space-x-2">
                <p className="font-semibold text-white">{comment.author.fullName}</p>
                <p className="text-xs text-gray-500">{new Date(comment.created_at).toLocaleString()}</p>
              </div>
              <p className="text-gray-300 mt-1">{comment.text}</p>
            </div>
          </div>
        ))}
        {comments.length === 0 && <p className="text-gray-500">No comments yet. Be the first to comment!</p>}
      </div>
    </div>
  );
};

export default CommentSection;
