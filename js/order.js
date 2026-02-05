document.addEventListener("DOMContentLoaded", () => {
  const product = JSON.parse(localStorage.getItem("buyNowProduct"));

  const productDiv = document.getElementById("product");
  const form = document.getElementById("orderForm");
  const success = document.getElementById("success");

  // Show selected product
  if (product) {
    productDiv.innerHTML = `
      <img src="https://images.weserv.nl/?url=${product.thumbnail}">
      <div>
        <h3>${product.title}</h3>
        <p><strong>Price:</strong> ₹${product.price}</p>
      </div>
    `;
  } else {
    productDiv.innerHTML = "<p>No product selected.</p>";
  }

  // Handle order
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    success.style.display = "block";
    localStorage.removeItem("buyNowProduct");
  });
});
