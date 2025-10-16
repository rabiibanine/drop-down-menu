# Drop Down Menu

This is a drop down menu component you can drag and drop in your project and customize to your liking. A lot more features can be implemented but I'm satisfied by it's current state :).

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

This option selects a preconfigured theme, current available themes are "white" (default), "dark". 

-- Certain custom css properties might cause the ddms to behave in a bizarre way, customize with caution! (Example: When I tried changing the font, which in the code was changed before the center offset was calculated, the code couldn't center the ddm, so I had to cut and paste the code before that executed, I haven't thoroughly tested so idk if other bugs like this exist).

### options.customDDMStyle

This options applies styles to the ddm itself. For more rigourous style setting, I recommend downloading the repository and setting the styles using the src code. (I've tried providing more customizability but my skills and priorities don't allow me to do so currently :p).
