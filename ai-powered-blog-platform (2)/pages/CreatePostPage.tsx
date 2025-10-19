
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../services/supabaseService';
import { useUser } from '../hooks/useClerkMock';
import MarkdownPreview from '../components/MarkdownPreview';

const CreatePostPage: React.FC = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState(
`# Welcome to your new post!

Start writing your masterpiece in **Markdown**.

## Features
- Bold and *italic* text
- Lists
  1. First item
  2. Second item
- Code blocks
\`\`\`javascript
console.log("Hello, World!");
\`\`\`
`
  );
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { user } = useUser();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !user) {
      alert('Title and content are required.');
      return;
    }
    setSubmitting(true);
    try {
      const newPost = await createPost(title, content, user.id);
      navigate(`/post/${newPost.id}`);
    } catch (error) {
      console.error('Failed to create post:', error);
      alert('Failed to create post. Please try again.');
      setSubmitting(false);
    }
  };
  
  if (!user) {
    return (
        <div className="text-center">
            <h2 className="text-2xl font-semibold">Access Denied</h2>
            <p className="text-gray-400 mt-2">You must be signed in to create a post.</p>
        </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
        <h1 className="text-4xl font-bold text-white">Create a New Post</h1>
        <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">Title</label>
            <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Your post title"
            className="w-full p-3 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
            />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[60vh] min-h-[500px]">
            <div>
                <label htmlFor="content" className="block text-sm font-medium text-gray-300 mb-2">Content (Markdown)</label>
                <textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your content here..."
                    className="w-full h-full p-3 bg-gray-800 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none font-mono"
                    required
                />
            </div>
            <div className="overflow-auto">
                 <label className="block text-sm font-medium text-gray-300 mb-2">Live Preview</label>
                 <div className="prose prose-invert max-w-none p-3 border border-gray-700 rounded-md bg-gray-800/50 h-full">
                    <MarkdownPreview content={content} />
                 </div>
            </div>
        </div>

        <div>
            <button
            type="submit"
            className="px-6 py-3 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:bg-gray-600 transition-colors w-full md:w-auto"
            disabled={submitting}
            >
            {submitting ? 'Publishing...' : 'Publish Post'}
            </button>
        </div>
    </form>
  );
};

export default CreatePostPage;
