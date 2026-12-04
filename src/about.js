export function loadAbout() {
  const content = document.querySelector("#content");
  content.innerHTML = "";

  const header = document.createElement("header");

  const h1 = document.createElement("h1");
  h1.textContent = "About Us";

  const tagline = document.createElement("p");
  tagline.textContent = "A family kitchen, open since 1998";

  header.append(h1, tagline);

  const story = document.createElement("section");

  const h2 = document.createElement("h2");
  h2.textContent = "Our Story";

  const p1 = document.createElement("p");
  p1.textContent =
    "The Golden Spoon started as a small family kitchen with a simple idea: cook honest food from ingredients grown nearby. More than twenty years later, that idea still guides everything we do.";

  const p2 = document.createElement("p");
  p2.textContent =
    "We work with local farms and bakers, change our menu with the seasons, and prepare every dish to order. Our team treats every guest like family.";

  story.append(h2, p1, p2);

  const values = document.createElement("section");
  values.className = "values";

  const items = [
    { title: "Local", text: "Ingredients from farms within 50 miles." },
    { title: "Seasonal", text: "A menu that changes four times a year." },
    { title: "Fresh", text: "Everything is made to order, never reheated." },
  ];

  items.forEach((item) => {
    const block = document.createElement("div");

    const h3 = document.createElement("h3");
    h3.textContent = item.title;

    const p = document.createElement("p");
    p.textContent = item.text;

    block.append(h3, p);
    values.append(block);
  });

  content.append(header, story, values);
}