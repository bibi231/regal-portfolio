import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { getAuth, getUserByEmail } from "firebase/auth";

// Firebase config (same as your firebase.js)
const firebaseConfig = {
  apiKey: "AIzaSyAZpk9783hJzjMRn7CUbbcV6enURg-589o",
  authDomain: "regalportfoliocms.firebaseapp.com",
  projectId: "regalportfoliocms",
  storageBucket: "regalportfoliocms.firebasestorage.app",
  messagingSenderId: "791495838171",
  appId: "1:791495838171:web:d7da9c8c0656b47fa23ffe",
  measurementId: "G-8DT92D8QGN",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// List all admin emails here
const adminEmails = ["admin@regal.com"]; 

async function setupAdmins() {
  for (const email of adminEmails) {
    try {
      // Get user by email
      const userRecord = await getUserByEmail(auth, email);
      const uid = userRecord.uid;

      // Create Firestore doc
      await setDoc(doc(db, "users", uid), {
        email,
        role: "admin",
      });

      console.log(`✅ Admin Firestore doc created for ${email} (UID: ${uid})`);
    } catch (err) {
      console.error(`❌ Failed to create admin for ${email}:`, err.message);
    }
  }
}

setupAdmins();
