
import React, { useState, useEffect, useCallback } from 'react';
import { Post } from '../types';
import { getPosts, searchPosts } from '../services/supabaseService';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';

const HomePage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const fetchInitialPosts = useCallback(async () => {
    setLoading(true);
    const fetchedPosts = await getPosts();
    setPosts(fetchedPosts);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchInitialPosts();
  }, [fetchInitialPosts]);

  useEffect(() => {
    const handleSearch = async () => {
      if (searchTerm.trim() === '') {
        if(isSearching) fetchInitialPosts();
        setIsSearching(false);
        return;
      }
      setIsSearching(true);
      setLoading(true);
      const searchResults = await searchPosts(searchTerm);
      setPosts(searchResults);
      setLoading(false);
    };

    const delayDebounceFn = setTimeout(() => {
        handleSearch();
    }, 500);

    return () => clearTimeout(delayDebounceFn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  return (
    <div>
      <div className="mb-8 text-center">
        <h1 className="text-5xl font-extrabold text-white mb-2">The Gemini Blog</h1>
        <p className="text-lg text-gray-400">Exploring ideas at the intersection of AI and creativity.</p>
      </div>

      <div className="mb-8 max-w-lg mx-auto">
        <input
          type="text"
          placeholder="Search for posts..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
        />
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
      {!loading && posts.length === 0 && (
        <div className="text-center py-10">
          <h2 className="text-2xl font-semibold text-white">No posts found</h2>
          <p className="text-gray-500 mt-2">Try a different search term or check back later!</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;
