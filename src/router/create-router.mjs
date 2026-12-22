const createRouter = ({ document, pages }) => async (route) => {
  const content = document.getElementById("root");
  content.innerHTML = "";

  switch (route) {
    case "":
    case "#/":
      return content.appendChild(pages.home());
    case "#/posts":
      return content.appendChild(await pages.posts());
    default:
      return content.appendChild(pages.notFound());
  }
};

export { createRouter };
