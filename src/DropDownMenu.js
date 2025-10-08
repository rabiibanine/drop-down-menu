import { container } from "webpack";

export class DropDownMenu {

    constructor (options = {}) {

        this.HTMLelement = document.createElement("div");
        this.HTMLelement.classList.add("drop-down-menu");
        this.HTMLelement.textContent = options.textContent;

    }

    render (container) {

        container.appendChild(this.HTMLelement);

    }

    destroy () {

        container.removeChild(this.HTMLelement);

    }

}