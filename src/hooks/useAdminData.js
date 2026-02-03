import { useState, useEffect, useCallback } from "react";
import { db } from "../firebase";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy } from "firebase/firestore";

const isDevelopment = import.meta.env.DEV || !import.meta.env.VITE_FIREBASE_API_KEY;

export const useAdminData = (collectionName, initialData) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = useCallback(async () => {
        setLoading(true);
        if (isDevelopment) {
            const local = localStorage.getItem(`admin_${collectionName}`);
            setData(local ? JSON.parse(local) : initialData);
            setLoading(false);
            return;
        }
        try {
            // Try to order by 'order' field if it exists, otherwise default
            // Note: This requires an index in Firestore for complex queries, but simple getDocs is safer without setup
            let q = collection(db, collectionName);
            // We'll sort text-side for simplicity to avoid "Missing Index" errors during quick setup
            const snapshot = await getDocs(q);
            let items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

            // Simple client-side sort by 'order' if it exists
            items.sort((a, b) => (a.order || 0) - (b.order || 0));

            setData(items);
        } catch (err) {
            console.error(`Error fetching ${collectionName}:`, err);
        } finally {
            setLoading(false);
        }
    }, [collectionName, initialData]);

    useEffect(() => { fetchData(); }, [fetchData]);

    const add = async (item) => {
        if (isDevelopment) {
            const newItem = { ...item, id: Date.now().toString() };
            const newData = [...data, newItem];
            setData(newData);
            localStorage.setItem(`admin_${collectionName}`, JSON.stringify(newData));
            return newItem;
        }
        const docRef = await addDoc(collection(db, collectionName), item);
        const newItem = { ...item, id: docRef.id };
        setData([...data, newItem]);
        return newItem;
    };

    const update = async (id, updates) => {
        if (isDevelopment) {
            const newData = data.map(i => i.id === id ? { ...i, ...updates } : i);
            setData(newData);
            localStorage.setItem(`admin_${collectionName}`, JSON.stringify(newData));
            return;
        }
        await updateDoc(doc(db, collectionName, id), updates);
        setData(data.map(i => i.id === id ? { ...i, ...updates } : i));
    };

    const remove = async (id) => {
        if (isDevelopment) {
            const newData = data.filter(i => i.id !== id);
            setData(newData);
            localStorage.setItem(`admin_${collectionName}`, JSON.stringify(newData));
            return;
        }
        await deleteDoc(doc(db, collectionName, id));
        setData(data.filter(i => i.id !== id));
    };

    const reorder = async (newData) => {
        setData(newData);
        if (isDevelopment) {
            localStorage.setItem(`admin_${collectionName}`, JSON.stringify(newData));
            return;
        }
        // Batch update order in Real Firestore could be added here
    };

    return { data, loading, add, update, remove, reorder };
};
