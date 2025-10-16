// Style Imports
import "./DropDownMenu.css";

export class DropDownMenu {
    // The constructor contains defaults
    // Current options: items, trigger, changeToPointer, offset.
    constructor({
        items = [],
        trigger = "hover",
        changeToPointer = false,
        offset = { x: 0, y: 0 },
        center = false,
        theme = "",
        customDDMStyles = {},
    } = {}) {
        // DDM Html Element
        this.options = {
            trigger,
            changeToPointer,
            offset,
            center,
            theme,
            customDDMStyles,
        }
        this.itemsHTMLelement = document.createElement("div");
        this.itemsHTMLelement.classList.add("ddm");
        if (theme === "dark") this.itemsHTMLelement.classList.add("dark");
        if (theme === "light") this.itemsHTMLelement.classList.add("light");

        // Items
        const itemsElement = document.createElement("ul");
        itemsElement.classList.add("ddm__items");
        this.itemsHTMLelement.appendChild(itemsElement);

        items.forEach((item) => {
            if (item.type === "separator") {
                const separatorHTMLElement = document.createElement("div");
                separatorHTMLElement.classList.add("ddm__separator");
                itemsElement.appendChild(separatorHTMLElement);
            } else {
                // # Item Html Element
                const itemHTMLElement = document.createElement("li");
                itemHTMLElement.classList.add("ddm__item");

                // ## Item Label
                const label = document.createElement("p");
                label.classList.add("ddm__item-label");
                label.textContent = item.name;
                itemHTMLElement.appendChild(label);

                itemsElement.appendChild(itemHTMLElement);
            }
        });

        // DDM Filler. An Element to fill the space between the container and menu to avoid weird hover behavior.
        this.bridgeHTMLelement = document.createElement("div");
        this.bridgeHTMLelement.classList.add("ddm__bridge");
    }

    render(container) {
        container.appendChild(this.itemsHTMLelement);
        container.appendChild(this.bridgeHTMLelement);


        // # Custom style setting
        if (this.options.customDDMStyles) Object.assign(this.itemsHTMLelement.style, this.options.customDDMStyles);

        // # Caching a few values
        const containerHeight = container.offsetHeight;
        const containerWidth = container.offsetWidth;
        const DDMWidth = this.itemsHTMLelement.offsetWidth;
        const yOffset = (containerWidth - DDMWidth) / 2;

        // # Setting styles
        container.style.position = "relative";

        // ## Bridge Element
        this.bridgeHTMLelement.style.width = `${DDMWidth}px`;
        this.bridgeHTMLelement.style.height = `${this.options.offset.x + 10}px`;
        if (this.options.center === true) {
            this.bridgeHTMLelement.style.left = `${yOffset}px`;
        } else {
            this.bridgeHTMLelement.style.left = `${this.options.offset.y}px`;
        }

        // ## Items Element

        if (this.options.center === true) {
            this.itemsHTMLelement.style.top = `${this.options.offset.x + containerHeight}px`;
            this.itemsHTMLelement.style.left = `${yOffset}px`;
        } else {
            this.itemsHTMLelement.style.top = `${this.options.offset.x + containerHeight}px`;
            this.itemsHTMLelement.style.left = `${this.options.offset.y}px`;
        }

        // ## Parent Cursor Style
        if (this.options.changeToPointer) container.style.cursor = "pointer";

        // ## Trigger Behavior Customization
        if (this.options.trigger === "click") {
            container.addEventListener("click", this.toggle.bind(this));
        } else {
            container.addEventListener("mouseenter", this.toggle.bind(this));
            container.addEventListener("mouseleave", this.toggle.bind(this));
        }
    }

    destroy() {
        this.container.removeChild(this.itemsHTMLelement);
    }

    toggle() {
        this.itemsHTMLelement.classList.toggle("visible");
    }
}
