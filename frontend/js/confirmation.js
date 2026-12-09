document.getElementById("order-id").textContent = localStorage.getItem("orderId");
document.getElementById("total").textContent = formatPrice(localStorage.getItem("total"));
