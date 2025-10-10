import "./DropDownMenu.css";

export class DropDownMenu {

    constructor (options = {}) {

        this.options = options;
        this.HTMLelement = document.createElement("ul");
        this.HTMLelement.id = "ddm";
        options.items.forEach(item => {
            const itemHTMLElement = document.createElement("li");
            itemHTMLElement.id = ("ddm_item");
            itemHTMLElement.textContent = item.name;
            this.HTMLelement.appendChild(itemHTMLElement);
        });
        


    }

    render (container) {

        this.container = container
        container.appendChild(this.HTMLelement);
        if (this.options.changeToPointer) container.style.cursor = "pointer";

        if (this.options.type === "click"){
            this.HTMLelement.parentElement.addEventListener("click", this.toggle.bind(this));
        } else if (this.options.type === "hover"){
            this.HTMLelement.parentElement.addEventListener("mouseenter", this.toggle.bind(this));

            this.HTMLelement.parentElement.addEventListener("mouseleave", this.toggle.bind(this));
        }

    }

    destroy () {

        this.container.removeChild(this.HTMLelement);

    }

    toggle() {

        this.HTMLelement.classList.toggle("visible");

    }

}