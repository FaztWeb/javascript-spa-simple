import assert from "node:assert/strict";
import test from "node:test";
import { createHomePage } from "../src/controllers/create-home-page.mjs";

test("clicking the home button displays the clicked alert", () => {
  const alertMessages = [];
  let clickHandler;
  const button = {
    addEventListener(event, handler) {
      assert.equal(event, "click");
      clickHandler = handler;
    },
  };
  const pageElement = {
    innerHTML: "",
    querySelector(selector) {
      assert.equal(selector, "#btnClick");
      return button;
    },
  };
  const document = {
    createElement(tagName) {
      assert.equal(tagName, "div");
      return pageElement;
    },
  };

  const result = createHomePage({
    document,
    view: "<button id='btnClick'>Click Me!</button>",
    alert: (message) => alertMessages.push(message),
  });

  assert.equal(result, pageElement);
  assert.deepEqual(alertMessages, []);

  clickHandler();

  assert.deepEqual(alertMessages, ["clicked"]);
});

// test("intentional failure for testing purposes", () => {
//   assert.fail("This test is intentionally designed to fail");
// });
