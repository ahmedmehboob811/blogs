
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Post } from '../types';
import { getPostById } from '../services/supabaseService';
import { summarizeContent } from '../services/geminiService';
import LoadingSpinner from '../components/LoadingSpinner';
import CommentSection from '../components/CommentSection';
import MarkdownPreview from '../components/MarkdownPreview';

const PostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [summaryLoading, setSummaryLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;
      setLoading(true);
      const fetchedPost = await getPostById(id);
      setPost(fetchedPost);
      setLoading(false);

      if (fetchedPost) {
        setSummaryLoading(true);
        const generatedSummary = await summarizeContent(fetchedPost.content);
        setSummary(generatedSummary);
        setSummaryLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!post) return <div className="text-center text-red-500">Post not found.</div>;

  return (
    <article className="max-w-4xl mx-auto bg-gray-800/50 p-6 sm:p-8 rounded-lg shadow-xl">
        <div className="mb-8 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">{post.title}</h1>
            <div className="mt-4 flex justify-center items-center text-sm text-gray-400">
                <img src={post.author.imageUrl} alt={post.author.fullName} className="w-10 h-10 rounded-full mr-3 border-2 border-primary-500" />
                <span>By {post.author.fullName}</span>
                <span className="mx-2">&middot;</span>
                <span>{new Date(post.created_at).toLocaleDateString()}</span>
            </div>
        </div>
      
        <div className="prose prose-invert lg:prose-xl max-w-none">
          <div className="bg-gray-900 border border-primary-500/30 rounded-lg p-6 my-8">
            <h2 className="text-xl font-bold text-primary-400 mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.636-6.364l.707.707M17.663 17l.707.707M6.34 6.34l.707-.707m12.727 0l-.707.707M12 21v-1m-4.243-9.757A4.5 4.5 0 0112 6.5a4.5 4.5 0 014.243 4.243" /></svg>
                AI Summary
            </h2>
            {summaryLoading ? (
                <p className="text-gray-400 italic">Generating summary...</p>
            ) : (
                <p className="text-gray-300">{summary}</p>
            )}
          </div>
          <MarkdownPreview content={post.content} />
        </div>
      
        {id && <CommentSection postId={id} />}
    </article>
  );
};

export default PostPage;
