import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

// Helper to check dev mode
const isDevelopment = import.meta.env.DEV || !import.meta.env.VITE_FIREBASE_API_KEY;

export function useContent(collectionName, initialData = []) {
    const [data, setData] = useState(initialData);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (isDevelopment) {
                    // Try to get from localStorage first (CMS updates)
                    const local = localStorage.getItem(`admin_${collectionName}`);
                    if (local) {
                        setData(JSON.parse(local));
                    } else {
                        // If no local data, keep initialData but maybe save it?
                        // Actually, we usually want initialData to be the default if CMS is empty.
                        // But if we want to Edit existing static data, we should probably seed the CMS with it.
                        // For now, we'll just read local if exists, else static.
                    }
                    setLoading(false);
                    return;
                }

                // Production: Fetch from Firestore
                const q = query(collection(db, collectionName));
                // Note: You might want to add ordering here if your collections supports it
                const snapshot = await getDocs(q);

                if (!snapshot.empty) {
                    const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                    setData(items);
                } else {
                    // If DB is empty, use initialData (fallback)
                    setData(initialData);
                }
            } catch (err) {
                console.error(`Error fetching ${collectionName}:`, err);
                setError(err);
                // Fallback to initial data on error
                setData(initialData);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [collectionName, initialData]);

    return { data, loading, error };
}
