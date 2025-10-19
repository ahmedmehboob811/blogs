
import React from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const snippet = post.content.substring(0, 150) + '...';

  return (
    <Link to={`/post/${post.id}`} className="block group">
        <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-primary-500/20 transition-all duration-300 h-full flex flex-col border border-gray-700 hover:border-primary-500/50">
            <img src={`https://picsum.photos/seed/${post.id}/600/300`} alt={post.title} className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"/>
            <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-2xl font-bold mb-2 text-white group-hover:text-primary-400 transition-colors">{post.title}</h2>
                <p className="text-gray-400 mb-4 flex-grow">{snippet}</p>
                <div className="flex items-center text-sm text-gray-500 mt-auto">
                    <img src={post.author.imageUrl} alt={post.author.fullName} className="w-8 h-8 rounded-full mr-3" />
                    <span>{post.author.fullName}</span>
                    <span className="mx-2">&middot;</span>
                    <span>{new Date(post.created_at).toLocaleDateString()}</span>
                </div>
            </div>
        </div>
    </Link>
  );
};

export default PostCard;
