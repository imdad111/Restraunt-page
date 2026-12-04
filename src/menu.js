export function loadMenu() {
    const content = document.querySelector("#content");
    content.innerHTML = "";


    const header = document.createElement("header");

    const h1 = document.createElement("h1");
    h1.textContent = "Our Menu"

    const tagline = document.createElement("p");
    tagline.textContent = "Seasonal dishes, prepared fresh to order";

    header.append(h1, tagline);

    const dishes = [
        {
            name: "Wood-Fried Margherita",
            description: "Tomato, fresh mozzarella, basil, olive oil.",
            price: "$15",
        },
        {
            name: "Slow-Cooked Beef Stew",
            description: "Tender beef, root vegetables, rosemary, crusty bread.",
            price: "$18",
        },
        {
            name: "Roasted Seasonal Vegetables",
            description: "Local vegetables, herb butter, toasted almonds.",
            price: "$13",
        },
        {
            name: "Lemon Herb Chicken",
            description: "Free-range chicken, lemon, thyme, garlic potatoes.",
            price: "$19",
        },
    ]

    const list=document.createElement("section");
    list.className="menu-list";

    dishes.forEach((dish)=>{
        const item = document.createElement("div");
    item.className = "menu-item";

    const top = document.createElement("div");
    top.className = "menu-item-top";

    const name = document.createElement("h3");
    name.textContent = dish.name;

    const price = document.createElement("span");
    price.textContent = dish.price;

    top.append(name, price);

    const description = document.createElement("p");
    description.textContent = dish.description;

    item.append(top, description);
    list.append(item);

    });

    content.append(header,list);

}