
let menu = document.querySelector("#menu");
let spa = document.querySelector("#spa");
let spaValueDisplay = document.querySelector("#spaValue");
let nuts = document.querySelector("#nuts");
let veg = document.querySelector("#veg");
let filter = document.querySelector("#filter");
let reset = document.querySelector("#reset");
let logout = document.querySelector("#logout");


spa.addEventListener("input", () => {
  spaValueDisplay.innerText = spa.value;
});


fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
  .then((resp) => resp.json())
  .then((data) => {
    displayProducts(data);
  });


reset.addEventListener("click", () => {
  fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
    .then((resp) => resp.json())
    .then((data) => {
      displayProducts(data);
      nuts.checked = false;
      veg.checked = false;
      spa.value = 0;
      spaValueDisplay.innerText = 0;
    });
});


filter.addEventListener("click", () => {
  fetch(
    `https://restaurant.stepprojects.ge/api/Products/GetFiltered?vegeterian=${veg.checked}&nuts=${nuts.checked}&spiciness=${spa.value}`
  )
    .then((resp) => resp.json())
    .then((data) => {
      displayProducts(data);
    });
});


function displayProducts(arr) {
  menu.innerHTML = "";
  arr.forEach((el) => {
    let card = document.createElement("div");
    card.classList.add("card", "shadow-sm");
    card.style.width = "18rem";

    card.innerHTML = `
      <img src="${el.image}" class="card-img-top p-2" alt="${el.name}" style="height: 200px; object-fit: contain;">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${el.name}</h5>
        <h6 class="text-success">${el.price} ₾</h6>
        <p class="card-text text-muted mb-1" style="font-size: 14px;">Spiciness: ${el.spiciness} | Nuts: ${el.nuts ? "Yes" : "No"} | Veg: ${el.vegeterian ? "Yes" : "No"}</p>
      </div>
    `;

    let btn = document.createElement("button");
    btn.classList.add("btn", "btn-danger", "m-3", "mt-auto");
    btn.innerHTML = "Add To Cart";

 
    btn.addEventListener("click", () => {
      fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "accept": "*/*",
          "Authorization": `Bearer ${localStorage.getItem("token")}` 
        },
        body: JSON.stringify({
          quantity: 1,
          price: el.price,
          productId: el.id
        }),
      })
      .then((resp) => {
        if (resp.ok) {
          alert(`${el.name} added to cart!`);
        } else {
          alert("Failed to add product.");
        }
      })
      .catch(err => console.log(err));
    });

    card.appendChild(btn);
    menu.appendChild(card);
  });
}

