const id = new URLSearchParams(window.location.search).get("id");


function displayTeddy(teddy) {
  document.getElementById("image").src = teddy.imageUrl;
  document.getElementById("name").textContent = teddy.name;
  document.getElementById("price").textContent = formatPrice(teddy.price);
  document.getElementById("description").textContent = teddy.description;


  const select = document.getElementById("color");
  for (const color of teddy.colors) {
    select.innerHTML += `<option>${color}</option>`;
  }


  document.getElementById("add-button").addEventListener("click", function () {
    addToCart(teddy);
  });
}


function addToCart(teddy) {
  const cart = getCart();
  cart.push({
    id: teddy._id,
    name: teddy.name,
    price: teddy.price,
    color: document.getElementById("color").value
  });
  saveCart(cart);
  alert(teddy.name + " a été ajouté au panier !");
}


fetch(API_URL + "/" + id)
  .then(function (response) {
    return response.json();
  })
  .then(function (teddy) {
    displayTeddy(teddy);
  })
  .catch(function () {
    document.getElementById("product").innerHTML = "<p>Erreur : produit introuvable.</p>";
  });
