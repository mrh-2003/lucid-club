// src/firebase.ts

import { initializeApp, FirebaseApp } from "firebase/app";
import { getAnalytics, Analytics } from "firebase/analytics";
import { getFirestore, Firestore } from "firebase/firestore";

// Tu configuración de Firebase
// NOTA: Para producción, considera almacenar estas variables en un archivo .env
// y acceder a ellas a través de import.meta.env.* (e.g., import.meta.env.VITE_FIREBASE_API_KEY)
const firebaseConfig = {
  apiKey: "AIzaSyBmyFf0BOunOihm-SXRSdbIWnuAcHcGpwg",
  authDomain: "lucid-club.firebaseapp.com",
  projectId: "lucid-club",
  storageBucket: "lucid-club.firebasestorage.app",
  messagingSenderId: "878410025919",
  appId: "1:878410025919:web:41467e9305a6779443ef0a",
  measurementId: "G-F8RSTJWTDF"
};

// Inicializar Firebase
const app: FirebaseApp = initializeApp(firebaseConfig);

// Inicializar servicios
let analytics: Analytics | null = null;
if (typeof window !== "undefined") {
  // Inicializar Analytics solo en el lado del cliente (navegador)
  analytics = getAnalytics(app);
}

const db: Firestore = getFirestore(app);

// Exportar la instancia de la app y los servicios que necesitarás
export { app, analytics, db };