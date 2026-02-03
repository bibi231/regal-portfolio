import { useEffect } from "react";
import { db, auth } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

const AdminSetup = () => {
  useEffect(() => {
    const setupAdmin = async () => {
      const adminEmail = "admin@regal.com";

      try {
        // Firebase Auth UID is usually only available after login
        // For simplicity, we'll create a Firestore doc with email as ID
        const adminRef = doc(db, "users", adminEmail);
        const adminSnap = await getDoc(adminRef);

        if (!adminSnap.exists()) {
          await setDoc(adminRef, {
            email: adminEmail,
            role: "admin",
          });
          console.log("✅ Admin user added to Firestore!");
        } else {
          console.log("ℹ️ Admin already exists in Firestore.");
        }
      } catch (err) {
        console.error("❌ Failed to create admin:", err.message);
      }
    };

    setupAdmin();
  }, []);

  return null; // This component does not render anything
};

export default AdminSetup;
