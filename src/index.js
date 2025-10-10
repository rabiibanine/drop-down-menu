import { DropDownMenu } from "./DropDownMenu.js";

import "./DropDownMenu.css";
// Temp style import
import "./temp.css";

const liFile = document.querySelector(".li-file");
const liAbout = document.querySelector(".li-about");

const fileDropDown = new DropDownMenu({ items: [ { name : "Copy"} , { name: "Paste"} , { name: "Cut"}], type: "hover", changeToPointer: true});
const aboutDropDown = new DropDownMenu({ items: [ { name : "Information"}, { name: "Contact"}, { name: "Version"}], type: "hover"});

fileDropDown.render(liFile);
aboutDropDown.render(liAbout);

