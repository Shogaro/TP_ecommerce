function displayCart() {
  const cart = getCart();
  const list = document.getElementById("cart");
  let total = 0;

  if (cart.length === 0) {
    list.innerHTML = "<p>Votre panier est vide.</p>";
    document.getElementById("order-form").style.display = "none";
    return;
  }

  for (const item of cart) {
    list.innerHTML += `<p>${item.name} (${item.color}) : ${formatPrice(item.price)}</p>`;
    total += item.price;
  }

  document.getElementById("total").textContent = formatPrice(total);
}

function emptyCart() {
  localStorage.removeItem("cart");
  location.reload(); // on recharge la page
}

function checkForm(contact) {
  const textRegex = /^[a-zA-ZÀ-ÿ '-]+$/;
  const emailRegex = /^[^@\s]+@[^@\s]+\.[a-z]+$/;

  if (!textRegex.test(contact.firstName)) {
    alert("Prénom invalide");
    return false;
  }
  if (!textRegex.test(contact.lastName)) {
    alert("Nom invalide");
    return false;
  }
  if (contact.address.length < 5) {
    alert("Adresse invalide");
    return false;
  }
  if (!textRegex.test(contact.city)) {
    alert("Ville invalide");
    return false;
  }
  if (!emailRegex.test(contact.email)) {
    alert("Email invalide");
    return false;
  }
  return true;
}

function sendOrder(event) {
  event.preventDefault();

  const contact = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    address: document.getElementById("address").value,
    city: document.getElementById("city").value,
    email: document.getElementById("email").value
  };

  if (!checkForm(contact)) {
    return
  }

  const cart = getCart();
  const products = [];
  let total = 0;
  for (const item of cart) {
    products.push(item.id);
    total += item.price;
  }

  fetch(API_URL + "/order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contact: contact, products: products })
  })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {

      localStorage.setItem("orderId", data.orderId);
      localStorage.setItem("total", total);
      localStorage.removeItem("cart");
      window.location.href = "confirmation.html";
    })
    .catch(function () {
      alert("Erreur lors de l'envoi de la commande");
    });
}

displayCart();
document.getElementById("empty-button").addEventListener("click", emptyCart);
document.getElementById("order-form").addEventListener("submit", sendOrder);
