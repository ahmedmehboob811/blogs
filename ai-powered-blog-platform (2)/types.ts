
export interface User {
  id: string;
  fullName: string;
  imageUrl: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  author_id: string;
  author: User;
  created_at: string;
}

export interface Comment {
  id: string;
  post_id: string;
  user_id: string;
  author: User;
  text: string;
  created_at: string;
}
