
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser, SignedIn, SignedOut, UserButton, SignInButton } from '../hooks/useClerkMock';

const Header: React.FC = () => {
  const navigate = useNavigate();
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white hover:text-primary-400 transition-colors">
          GeminiBlog
        </Link>
        <div className="flex items-center space-x-4">
          <SignedIn>
             <button
              onClick={() => navigate('/create')}
              className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-900"
            >
              New Post
            </button>
            <UserButton />
          </SignedIn>
          <SignedOut>
            <SignInButton />
          </SignedOut>
        </div>
      </div>
    </header>
  );
};

export default Header;
