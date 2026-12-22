import { pages } from "../controllers/index";
import { createRouter } from "./create-router.mjs";

const router = createRouter({ document, pages });

export { router };
