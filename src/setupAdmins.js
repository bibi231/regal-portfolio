import { db } from "./firebase"; // make sure this points to your firebase.js
import { doc, setDoc } from "firebase/firestore";
import { getAuth, listUsers } from "firebase/auth";
import { initializeApp } from "firebase/app";

// Your Firebase config (same as in firebase.js)
const firebaseConfig = {
  apiKey: "AIzaSyAZpk9783hJzjMRn7CUbbcV6enURg-589o",
  authDomain: "regalportfoliocms.firebaseapp.com",
  projectId: "regalportfoliocms",
  storageBucket: "regalportfoliocms.firebasestorage.app",
  messagingSenderId: "791495838171",
  appId: "1:791495838171:web:d7da9c8c0656b47fa23ffe",
  measurementId: "G-8DT92D8QGN",
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

async function setupAdmins() {
  try {
    // Replace this with the UIDs of the admin users you already created
    const adminEmails = ["admin@regal.com"]; 

    adminEmails.forEach(async (email) => {
      // This assumes you already know the UID of the user. 
      // If not, you can get UID from Firebase Console Auth section.
      const uid = "PUT_ADMIN_UID_HERE"; // Replace with actual UID
      await setDoc(doc(db, "users", uid), {
        email,
        role: "admin",
      });
      console.log(`Admin Firestore doc created for ${email}`);
    });
  } catch (err) {
    console.error("Error setting up admin:", err);
  }
}

setupAdmins();
