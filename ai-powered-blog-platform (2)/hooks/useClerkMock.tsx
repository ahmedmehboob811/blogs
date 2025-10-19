
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface ClerkAuthContextType {
  user: User | null;
  isSignedIn: boolean;
  signIn: () => void;
  signOut: () => void;
}

const ClerkAuthContext = createContext<ClerkAuthContextType | undefined>(undefined);

const mockUser: User = {
  id: 'user_3',
  fullName: 'Kenji Tanaka',
  imageUrl: 'https://i.pravatar.cc/150?u=user_3',
};

export const ClerkProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const signIn = () => {
    setIsSignedIn(true);
    setUser(mockUser);
  };

  const signOut = () => {
    setIsSignedIn(false);
    setUser(null);
  };

  const value = { user, isSignedIn, signIn, signOut };

  return (
    <ClerkAuthContext.Provider value={value}>
      {children}
    </ClerkAuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(ClerkAuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a ClerkProvider');
  }
  return context;
};

export const useUser = () => {
  const context = useContext(ClerkAuthContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a ClerkProvider');
  }
  return { user: context.user, isSignedIn: context.isSignedIn };
};

export const SignedIn: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isSignedIn } = useAuth();
  return isSignedIn ? <>{children}</> : null;
};

export const SignedOut: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isSignedIn } = useAuth();
  return !isSignedIn ? <>{children}</> : null;
};

export const SignInButton: React.FC = () => {
  const { signIn } = useAuth();
  return (
    <button
      onClick={signIn}
      className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
    >
      Sign In
    </button>
  );
};

export const UserButton: React.FC = () => {
  const { user, signOut } = useAuth();

  if (!user) return null;

  return (
    <div className="relative group">
      <img
        src={user.imageUrl}
        alt={user.fullName}
        className="w-10 h-10 rounded-full cursor-pointer border-2 border-primary-500"
      />
      <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-md shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200">
        <div className="p-2">
            <p className="font-semibold text-white px-2 py-1">{user.fullName}</p>
            <button
                onClick={signOut}
                className="w-full text-left px-2 py-1 mt-1 text-sm text-gray-300 hover:bg-primary-600 hover:text-white rounded-md"
            >
                Sign Out
            </button>
        </div>
      </div>
    </div>
  );
};
