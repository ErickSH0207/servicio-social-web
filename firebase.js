// Importaciones Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Configuración Firebase
const firebaseConfig = {
  apiKey: "AIzaSyD_mIWdJspx_TVMrJvQBJcfB3ah58u0zdE",
  authDomain: "servicio-social-web.firebaseapp.com",
  projectId: "servicio-social-web",
  storageBucket: "servicio-social-web.firebasestorage.app",
  messagingSenderId: "149711669714",
  appId: "1:149711669714:web:6c29116c016248d30ea00b"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firestore
const db = getFirestore(app);
const auth = getAuth(app);

// Exportar
export {
  db,
  auth,
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
};