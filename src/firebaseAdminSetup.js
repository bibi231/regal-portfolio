import { db } from "./firebase"; // make sure this points to your firebase.js
import { doc, setDoc } from "firebase/firestore";

/**
 * Call this after creating your admin user in Firebase Auth
 * @param {string} uid - Firebase Auth user UID
 * @param {string} email - User email
 */
export const createAdminFirestoreDoc = async (uid, email) => {
  try {
    await setDoc(doc(db, "users", uid), {
      email: email,
      role: "admin",
    });
    console.log(`Admin Firestore doc created for ${email}`);
  } catch (err) {
    console.error("Error creating admin doc:", err);
  }
};
