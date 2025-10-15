# Drop Down Menu

TODO

## options

Options allow the customization of the Drop Down Menu, I've made sure to keep it pretty straight forward.

### options.items 

The first argument to give to the class constructor is an items array, each array item is an object containing information about the item. These bojets are allowed the following entries:

#### items.name

The name entry is pretty simple, it describes the label that is going to be used for that item.

#### items.type

The type allows the item to become a separator, it allows only two values: "item", "separator". Choosing "separator" will ignore all the item properties and append a line in the menu instead.

### options.trigger

This options specifies what triggers the DDM, it's hover by default, but it can also be set to "click".

### options.changeToPointer

This option automatically changes the parent container to show a pointer when hovered. "false" by default, can be set to true.

### options.offset

This option allows control over how far the DDM will be from the attached container. It's an object with two integer values x, y.

### options.center

This option automatically centers the DDM relative to the container. This option will disregard the 

### options.theme

This option selects a preconfigured theme, current available themes are "white" (default), "dark", "no-theme". The no theme option gives you a barren template of the ddm to for you to customize using custom style options.

### options.styles

This option accepts a styles object, the styles object is then assigned to the corresponding ddm.