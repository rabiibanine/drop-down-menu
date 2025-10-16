// Module Imports
import { DropDownMenu } from "./DropDownMenu.js";

// Image Imports

import "./DropDownMenu.css";
// Temp style import
import "./temp.css";

const liFile = document.querySelector(".li-file");
const liAbout = document.querySelector(".li-about");

const fileDropDown = new DropDownMenu({
    items: [{ name: "Copy" },  { name: "Paste" }, { name: "Cut" }, { type: "separator" }, { name: "Exit"}],
    trigger: "hover",
    changeToPointer: true,
    offset: { x: 10, y: 0},
    center: true,
    customDDMStyles: {},
});
const aboutDropDown = new DropDownMenu({
    items: [{ name: "Information" }, { name: "Contact" }, {type: "separator"}, { name: "Version" }],
    trigger: "click",
    changeToPointer: true,
    offset: { x: 10, y: 0},
    center: true,
    customDDMStyles: {},
    theme: "dark",
});

fileDropDown.render(liFile);
aboutDropDown.render(liAbout);
