// seed-products.js
// execute no console do navegador após importar firebase.js (somente dev)
import { db, collection, addDoc } from "../firebase.js";

const products = [
  { nome: "Camiseta Azul", preco: 59.9, imagem: "", descricao: "Camiseta confortável", estoque: 20 },
  { nome: "Caneca", preco: 29.9, imagem: "", descricao: "Caneca personalizada", estoque: 50 },
  { nome: "Boné", preco: 49.9, imagem: "", descricao: "Boné estiloso", estoque: 15 }
];

async function seed() {
  for(const p of products){
    await addDoc(collection(db, "produtos"), p);
  }
  alert('Seed finalizado');
}
seed();
