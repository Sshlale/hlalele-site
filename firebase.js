import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCichKFVnUIgPn6ix5hvG-MYHzrAZPVyyI",
  authDomain: "reflected-song-429001-t7.firebaseapp.com",
  databaseURL: "https://reflected-song-429001-t7-default-rtdb.firebaseio.com",
  projectId: "reflected-song-429001-t7",
  storageBucket: "reflected-song-429001-t7.firebasestorage.app",
  messagingSenderId: "569130364078",
  appId: "1:569130364078:web:1814a748366160bcc5913f",
  measurementId: "G-KVPB2Z3R7W"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
