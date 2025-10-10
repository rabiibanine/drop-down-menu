import { DropDownMenu } from "./app.dropdownmenu.js";

const app = document.getElementById("app");

const dropdown = new DropDownMenu({ items: [ { name : "Copy"} , { name: "Paste"} , { name: "Cut"}], type: "hover", changeToPointer: true});

dropdown.render(app);
console.log("bro");

