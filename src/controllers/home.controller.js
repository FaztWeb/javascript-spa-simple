import view from "../view/home.html";
import { createHomePage } from "./create-home-page.mjs";

export default () => createHomePage({ document, view, alert });
