import assert from "node:assert/strict";
import test from "node:test";
import { createRouter } from "../src/router/create-router.mjs";

const setupRouter = () => {
  const calls = [];
  const content = {
    innerHTML: "previous content",
    appendChild(element) {
      calls.push(["appendChild", element]);
      return element;
    },
  };
  const pages = {
    home: () => ({ page: "home" }),
    posts: async () => ({ page: "posts" }),
    notFound: () => ({ page: "notFound" }),
  };
  const document = {
    getElementById(id) {
      calls.push(["getElementById", id]);
      return content;
    },
  };

  return { calls, content, router: createRouter({ document, pages }) };
};

test("routes the home hash to the home page", async () => {
  const { calls, content, router } = setupRouter();

  const result = await router("#/");

  assert.equal(content.innerHTML, "");
  assert.deepEqual(result, { page: "home" });
  assert.deepEqual(calls, [
    ["getElementById", "root"],
    ["appendChild", { page: "home" }],
  ]);
});

test("routes an empty hash to the home page", async () => {
  const { calls, router } = setupRouter();

  const result = await router("");

  assert.deepEqual(result, { page: "home" });
  assert.deepEqual(calls, [
    ["getElementById", "root"],
    ["appendChild", { page: "home" }],
  ]);
});

test("awaits and appends the posts page", async () => {
  const { calls, router } = setupRouter();

  const result = await router("#/posts");

  assert.deepEqual(result, { page: "posts" });
  assert.deepEqual(calls, [
    ["getElementById", "root"],
    ["appendChild", { page: "posts" }],
  ]);
});

test("routes unknown hashes to the not-found page", async () => {
  const { calls, router } = setupRouter();

  const result = await router("#/missing");

  assert.deepEqual(result, { page: "notFound" });
  assert.deepEqual(calls, [
    ["getElementById", "root"],
    ["appendChild", { page: "notFound" }],
  ]);
});
