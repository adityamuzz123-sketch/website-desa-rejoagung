```javascript
// ===============================
// FIREBASE CONFIG
// Website Desa Rejoagung
// ===============================

// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

import {
    getAuth
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    getStorage
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-storage.js";


// Konfigurasi Firebase
const firebaseConfig = {

    apiKey: "ISI_API_KEY",

    authDomain: "nama-project.firebaseapp.com",

    projectId: "nama-project",

    storageBucket: "nama-project.firebasestorage.app",

    messagingSenderId: "123456789",

    appId: "1:123456789:web:xxxxxxxxxxxx"

};


// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);


// Database Firestore
const db = getFirestore(app);


// Authentication
const auth = getAuth(app);


// Storage
const storage = getStorage(app);


// Export agar bisa digunakan di file lain
export {

    db,

    auth,

    storage

};
```
