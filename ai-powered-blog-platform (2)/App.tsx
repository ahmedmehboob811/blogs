
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ClerkProvider } from './hooks/useClerkMock';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import PostPage from './pages/PostPage';
import CreatePostPage from './pages/CreatePostPage';

const App: React.FC = () => {
  return (
    <ClerkProvider>
      <HashRouter>
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/post/:id" element={<PostPage />} />
              <Route path="/create" element={<CreatePostPage />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </ClerkProvider>
  );
};

export default App;
