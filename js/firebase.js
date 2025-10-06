import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getFirestore } from 'https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js';

const firebaseConfig = {
    apiKey: "AIzaSyA1qhadQd-ECsnTsmfriyhQnl3LzXWSyUc",
    authDomain: "cinestar-73151.firebaseapp.com",
    projectId: "cinestar-73151",
    storageBucket: "cinestar-73151.firebasestorage.app",
    messagingSenderId: "125683344185",
    appId: "1:125683344185:web:40c12b28f691258effbee8",
    measurementId: "G-M5D25PR4N0"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
