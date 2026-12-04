import "./style.css";
import { loadhome } from "./home.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";

loadhome();

document.querySelector("#home").addEventListener("click", loadhome);
document.querySelector("#menu").addEventListener("click", loadMenu);
document.querySelector("#about").addEventListener("click", loadAbout);