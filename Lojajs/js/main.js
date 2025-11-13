// main.js
import { db, collection, getDocs } from "../firebase.js";

const productsEl = document.getElementById("products");
const cartCountEl = document.getElementById("cart-count");

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  cartCountEl.textContent = cart.reduce((s,i) => s + i.qty, 0);
}

async function fetchProducts() {
  const snap = await getDocs(collection(db, "produtos"));
  const products = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  renderProducts(products);
}

function renderProducts(products) {
  productsEl.innerHTML = "";
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${p.imagem || 'https://via.placeholder.com/300'}" style="width:100%;height:150px;object-fit:cover;border-radius:6px"/>
      <h3>${p.nome}</h3>
      <p>R$ ${Number(p.preco).toFixed(2)}</p>
      <button data-id="${p.id}" data-name="${p.nome}" data-price="${p.preco}">Adicionar</button>
    `;
    productsEl.appendChild(div);
  });

  productsEl.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);
      addToCart({ id, name, price });
      updateCartCount();
      alert("Adicionado ao carrinho");
    });
  });
}

function addToCart(item) {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]");
  const found = cart.find(i => i.id === item.id);
  if (found) found.qty++;
  else cart.push({ ...item, qty: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
}

updateCartCount();
fetchProducts();
