import assert from "node:assert/strict";
import test from "node:test";
import { createPostsPage } from "../src/controllers/create-posts-page.mjs";

test("renders fetched posts and displays their total", async () => {
  const posts = [
    { title: "First post", body: "First body" },
    { title: "Second post", body: "Second body" },
  ];
  const postsElement = { innerHTML: "" };
  const totalElement = { innerHTML: "" };
  const pageElement = {
    innerHTML: "",
    querySelector(selector) {
      return selector === "#posts" ? postsElement : totalElement;
    },
  };
  let fetchCount = 0;
  const document = {
    createElement(tagName) {
      assert.equal(tagName, "div");
      return pageElement;
    },
  };

  const result = await createPostsPage({
    document,
    view: "<ul id='posts'></ul><span id='total'></span>",
    getPosts: async () => {
      fetchCount += 1;
      return posts;
    },
  });

  assert.equal(fetchCount, 1);
  assert.equal(result, pageElement);
  assert.match(postsElement.innerHTML, /<h5>First post<\/h5>/);
  assert.match(postsElement.innerHTML, /First body/);
  assert.match(postsElement.innerHTML, /<h5>Second post<\/h5>/);
  assert.match(postsElement.innerHTML, /Second body/);
  assert.equal(totalElement.innerHTML, "2");
});
