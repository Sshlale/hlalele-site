import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "reflected-song-429001-t7.firebaseapp.com",
  databaseURL: "https://reflected-song-429001-t7-default-rtdb.firebaseio.com",
  projectId: "reflected-song-429001-t7",
  storageBucket: "reflected-song-429001-t7.firebasestorage.app",
  messagingSenderId: "569130364078",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Realtime Database and export it
export const database = getDatabase(app);
