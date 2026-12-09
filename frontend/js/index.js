function displayTeddy(teddy) {
  const list = document.getElementById("products");
  list.innerHTML += `
    <a class="card" href="produit.html?id=${teddy._id}">
      <img src="${teddy.imageUrl}" alt="${teddy.name}">
      <h2>${teddy.name}</h2>
      <p>${formatPrice(teddy.price)}</p>
    </a>
  `;
}

fetch(API_URL)
  .then(function (response) {
    return response.json();
  })
  .then(function (teddies) {
    for (const teddy of teddies) {
      displayTeddy(teddy);
    }
  })
  .catch(function () {
    document.getElementById("products").innerHTML = "<p>Erreur : le serveur ne répond pas.</p>";
  });
