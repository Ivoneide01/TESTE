// auth.js
import {
  auth,
  db,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  doc,
  setDoc
} from "../firebase.js";

const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const authLink = document.getElementById("auth-link");

if (loginForm) {
  loginForm.addEventListener("submit", async e => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      window.location.href = "index.html";
    } catch (err) {
      alert("Erro no login: " + err.message);
    }
  });
}

if (signupForm) {
  signupForm.addEventListener("submit", async e => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, pass);
      // salva info do usuário no Firestore
      await setDoc(doc(db, "usuarios", userCred.user.uid), {
        nome: name,
        email: email,
        createdAt: new Date().toISOString()
      });
      window.location.href = "index.html";
    } catch (err) {
      alert("Erro ao criar conta: " + err.message);
    }
  });
}

if (authLink) {
  authLink.addEventListener("click", (e) => {
    // quando estiver logado, o link vira "Sair"
    if (authLink.dataset.logged === "true") {
      e.preventDefault();
      signOut(auth).then(() => window.location.href = "index.html");
    }
  });
}

onAuthStateChanged(auth, (user) => {
  if (authLink) {
    if (user) {
      authLink.textContent = "Sair";
      authLink.dataset.logged = "true";
    } else {
      authLink.textContent = "Entrar";
      authLink.dataset.logged = "false";
    }
  }
});
