
import { Post, Comment, User } from '../types';

// Mock Data
const mockUsers: { [key: string]: User } = {
  'user_1': { id: 'user_1', fullName: 'Alex Johnson', imageUrl: 'https://i.pravatar.cc/150?u=user_1' },
  'user_2': { id: 'user_2', fullName: 'Maria Garcia', imageUrl: 'https://i.pravatar.cc/150?u=user_2' },
  'user_3': { id: 'user_3', fullName: 'Kenji Tanaka', imageUrl: 'https://i.pravatar.cc/150?u=user_3' }
};

let mockPosts: Post[] = [
  {
    id: '1',
    title: 'The Future of AI in Web Development',
    content: `## The Rise of AI
    
Artificial Intelligence is no longer a concept from science fiction; it's a tangible tool that's reshaping industries, and web development is no exception. From automated testing to intelligent code completion, AI is streamlining workflows and empowering developers to build more complex and responsive applications than ever before.

### Key Areas of Impact
*   **Code Generation:** Tools like GitHub Copilot are already writing boilerplate and even complex functions.
*   **Automated Testing:** AI can intelligently generate test cases, identify bugs, and even predict potential issues.
*   **Personalized User Experiences:** AI algorithms can analyze user behavior to deliver dynamic content and layouts.

\`\`\`javascript
// Example: A simple AI function placeholder
function getPersonalizedGreeting(user) {
  if (user.isReturningVisitor) {
    return \`Welcome back, \${user.name}!\`;
  }
  return "Welcome to our site!";
}
\`\`\`

The journey is just beginning, and the possibilities are limitless.`,
    author_id: 'user_1',
    author: mockUsers['user_1'],
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    title: 'Mastering Tailwind CSS for Rapid UI Development',
    content: `## Why Tailwind CSS?

Tailwind CSS has taken the frontend world by storm, and for good reason. It's a utility-first CSS framework that provides low-level utility classes to build completely custom designs without ever leaving your HTML.

> The main benefit of a utility-first approach is that you're not context-switching between HTML and CSS files.

### Core Concepts
1.  **Utility-First:** Instead of pre-built components, you get building blocks.
2.  **Responsive Design:** Use variants like \`md:\` and \`lg:\` to build adaptive interfaces.
3.  **Just-in-Time (JIT) Compiler:** Blazingly fast build times and access to arbitrary values.

It's a game-changer for productivity and design system consistency.`,
    author_id: 'user_2',
    author: mockUsers['user_2'],
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

let mockComments: Comment[] = [
    { id: 'c1', post_id: '1', user_id: 'user_2', author: mockUsers['user_2'], text: 'Great overview! I\'m really excited to see where AI-powered code generation goes.', created_at: new Date().toISOString() },
    { id: 'c2', post_id: '1', user_id: 'user_3', author: mockUsers['user_3'], text: 'I agree. The potential for personalized UX is huge.', created_at: new Date().toISOString() },
];

const simulateDelay = <T,>(data: T): Promise<T> =>
  new Promise(resolve => setTimeout(() => resolve(data), 500));

// --- API Functions ---

export const getPosts = async (): Promise<Post[]> => {
  return simulateDelay([...mockPosts].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
};

export const getPostById = async (id: string): Promise<Post | null> => {
  const post = mockPosts.find(p => p.id === id) || null;
  return simulateDelay(post);
};

export const createPost = async (title: string, content: string, author_id: string): Promise<Post> => {
    const author = mockUsers[author_id] || mockUsers['user_1']; // Default user if not found
    const newPost: Post = {
        id: (mockPosts.length + 1).toString(),
        title,
        content,
        author_id,
        author,
        created_at: new Date().toISOString(),
    };
    mockPosts.unshift(newPost);
    return simulateDelay(newPost);
};

export const searchPosts = async (query: string): Promise<Post[]> => {
  const lowercasedQuery = query.toLowerCase();
  const results = mockPosts.filter(
    post =>
      post.title.toLowerCase().includes(lowercasedQuery) ||
      post.content.toLowerCase().includes(lowercasedQuery)
  );
  return simulateDelay(results);
};

export const getCommentsByPostId = async (postId: string): Promise<Comment[]> => {
    const postComments = mockComments.filter(c => c.post_id === postId)
                                      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    return simulateDelay(postComments);
};

export const createComment = async (postId: string, userId: string, text: string): Promise<Comment> => {
    const author = mockUsers[userId] || mockUsers['user_1'];
    const newComment: Comment = {
        id: `c${mockComments.length + 1}`,
        post_id: postId,
        user_id: userId,
        author,
        text,
        created_at: new Date().toISOString(),
    };
    mockComments.push(newComment);
    return simulateDelay(newComment);
};
