// Style Imports
import "./DropDownMenu.css";

// Image Imports
import Icon from "./icon.svg";

export class DropDownMenu {

    // The constructor contains defaults
    // Current options: items, trigger, changeToPointer, offset.
    constructor ({ items = [], trigger = "hover", changeToPointer = false, offset = { x: 0, y: 0 }, center = false } = {}) {

        // DDM Html Element
        this.options = { trigger, changeToPointer, offset, center },
        this.HTMLelement = document.createElement("ul");
        this.HTMLelement.id = "ddm";
        this.HTMLelement.classList.add("ddm");

        // Items
        items.forEach(item => {
            if (item.type === "separator") {

                const separatorHTMLElement = document.createElement("div");
                separatorHTMLElement.classList.add("ddm__separator");
                this.HTMLelement.appendChild(separatorHTMLElement);

            } else {

                // # Item Html Element
                const itemHTMLElement = document.createElement("li");
                itemHTMLElement.classList.add("ddm__item");

                // ## Item Icon
                if (item.icon) {
                    const icon = document.createElement("img");
                    icon.classList.add("ddm__item-icon");
                    icon.src = Icon;
                    itemHTMLElement.appendChild(icon);
                }

                // ## Item Label
                const label = document.createElement("p")
                label.classList.add("ddm__item-label");
                label.textContent = item.name;
                itemHTMLElement.appendChild(label);

                this.HTMLelement.appendChild(itemHTMLElement);
            }
        });
    }

    render (container) {

        container.appendChild(this.HTMLelement);

        // # Caching a few values
        const containerHeight = container.offsetHeight;
        const containerWidth = container.offsetWidth;

        this.toggle(); // Allows the correct width to be cached, otherwise the width will be 0.
        const DDMWidth = this.HTMLelement.offsetWidth;
        this.toggle();

        // # Setting styles

        // ## Position
        container.style.position = "relative";
        if (this.options.center === true) {
            console.log(containerWidth, DDMWidth);
            const yOffset = (containerWidth - DDMWidth) / 2;
            this.HTMLelement.style.top = `${this.options.offset.x + containerHeight}px`;
            this.HTMLelement.style.left = `${yOffset}px`;
        } else {
            this.HTMLelement.style.top = `${this.options.offset.x + containerHeight}px`;
            this.HTMLelement.style.left = `${this.options.offset.y}px`;
        }

        // ## Parent Cursor Style
        if (this.options.changeToPointer) container.style.cursor = "pointer";

        // ## Trigger Behavior Customization
        if (this.options.trigger === "click"){
            container.addEventListener("click", this.toggle.bind(this));
        } else {
            container.addEventListener("mouseenter", this.toggle.bind(this));
            container.addEventListener("mouseleave", this.toggle.bind(this));
        }


    }

    destroy () {

        this.container.removeChild(this.HTMLelement);

    }

    toggle() {

        this.HTMLelement.classList.toggle("visible");

    }

}