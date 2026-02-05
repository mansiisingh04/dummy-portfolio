const API_URL = "https://dummyjson.com/products?limit=16";

async function getProducts() {
  const res = await fetch(API_URL);
  const data = await res.json();
  return data.products;
}
function buyNow(product) {
  localStorage.setItem(
    "buyNowProduct",
    JSON.stringify({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail   // 🔥 REQUIRED
    })
  );

  window.location.href = "order.html";
}

