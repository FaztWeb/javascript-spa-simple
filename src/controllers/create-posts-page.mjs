const createPostsPage = async ({ document, view, getPosts }) => {
  const divElement = document.createElement("div");
  divElement.innerHTML = view;

  const postsElement = divElement.querySelector("#posts");
  const totalPosts = divElement.querySelector("#total");

  const posts = await getPosts();

  postsElement.innerHTML = posts
    .map(
      (post) => `
      <li class="list-group-item border-light bg-dark text-white">
      <h5>${post.title}</h5>
      <p>
      ${post.body}
      </p>
      </li>
    `,
    )
    .join("");

  totalPosts.innerHTML = String(posts.length);

  return divElement;
};

export { createPostsPage };
