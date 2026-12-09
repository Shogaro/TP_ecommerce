const API_URL = "http://localhost:3000/api/teddies";

// Transforme un prix en centimes (ex : 2900) en texte (ex : "29 €")
function formatPrice(price) {
  return price / 100 + " €";
}

// Récupère le panier enregistré dans le navigateur
function getCart() {
  const cart = localStorage.getItem("cart");
  if (cart === null) {
    return []; // panier vide
  }
  return JSON.parse(cart);
}

// Enregistre le panier dans le navigateur
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}
