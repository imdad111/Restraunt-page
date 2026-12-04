

export function loadhome() {
    const content = document.querySelector("#content");
     content.innerHTML = "";   // ← add this
    const header = document.createElement("header");

    const h1 = document.createElement("h1");
    h1.textContent = "The Spider Web";

    const tagline = document.createElement("p");
    tagline.textContent = "Fresh, seasonal food made with love since 1998";


    header.appendChild(h1);
    header.appendChild(tagline);

    const img = document.createElement("img");
    img.src = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800";
    img.alt = "Cozy dining room at The Spider Web";

    const section = document.createElement("section");

    const h2 = document.createElement("h2");
    h2.textContent = "Welcome to The Spider Web";

    const p1 = document.createElement("p");
    p1.textContent =
        "Nestled in the heart of town, The Golden Spoon serves handcrafted dishes made from locally sourced ingredients.";

    const p2 = document.createElement("p");
    p2.textContent =
        "Whether you're here for a quick lunch, a family dinner, or a special celebration, our warm atmosphere will make you feel right at home.";


    section.append(h2,p1,p2);
    content.append(header, img, section);









}