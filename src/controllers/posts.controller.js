import view from '../view/posts.html';
import { createPostsPage } from './create-posts-page.mjs';

const getPosts = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  return await response.json();
};

export default () => createPostsPage({ document, view, getPosts });
