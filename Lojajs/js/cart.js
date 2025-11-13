// cart.js
import { auth, db, onAuthStateChanged, addDoc, collection, serverTimestamp } from "../firebase.js";

const cartItemsEl = document.getElementById("cart-items");
const cartSummaryEl = document.getElementById("cart-summary");
const checkoutBtn = document.getElementById("checkout-btn");

function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function renderCart() {
  const cart = getCart();
  if(!cart.length){
    cartItemsEl.innerHTML = "<p>Carrinho vazio</p>";
    cartSummaryEl.innerHTML = "";
    checkoutBtn.disabled = true;
    return;
  }
  checkoutBtn.disabled = false;
  cartItemsEl.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<strong>${item.name}</strong> — ${item.qty} x R$ ${item.price.toFixed(2)} = R$ ${(item.qty*item.price).toFixed(2)}`;
    cartItemsEl.appendChild(div);
  });
  cartSummaryEl.innerHTML = `<h3>Total: R$ ${total.toFixed(2)}</h3>`;
}

async function checkout() {
  const cart = getCart();
  if(!cart.length) return alert("Carrinho vazio");
  // verificar usuário logado
  const user = auth.currentUser;
  if(!user) return alert("Você precisa estar logado para finalizar a compra.");
  // criar pedido no Firestore
  try {
    const order = {
      userId: user.uid,
      itens: cart,
      valor_total: cart.reduce((s,i)=>s+i.price*i.qty,0),
      status: "PENDENTE",
      createdAt: serverTimestamp()
    };
    await addDoc(collection(db, "pedidos"), order);
    localStorage.removeItem("cart");
    renderCart();
    alert("Pedido criado com sucesso!");
    window.location.href = "index.html";
  } catch (err) {
    alert("Erro ao criar pedido: " + err.message);
  }
}

checkoutBtn && checkoutBtn.addEventListener("click", checkout);

renderCart();
