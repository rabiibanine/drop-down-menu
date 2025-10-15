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
    offset: { x: 0, y: 0},
    center: true,
});
const aboutDropDown = new DropDownMenu({
    items: [{ name: "Information" }, { name: "Contact" }, { name: "Version" }],
    trigger: "click",
    changeToPointer: true,
    offset: { x: 0, y: 0},
    center: true,
    customStyles: {
        backgroundColor: "red",
    }
});

fileDropDown.render(liFile);
aboutDropDown.render(liAbout);
