// Generic list-of-records hook, persisted to AsyncStorage.
//
// This is the "state hook" starting point: local state + load on mount +
// save on change + a set of mutators. Swap the mutators for whatever your
// domain needs and the persistence wiring keeps working.
//
// Usage:
//   const collection = useCollection({ storageKey: 'items', initialData: seed.items });
//   const { items, addItem, updateItem, removeItem, isLoading } = collection;

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useRef, useState } from "react";

export function useCollection({ storageKey, initialData = [] }) {
    const [items, setItems] = useState([]);
    const [isLoading, setLoading] = useState(true);

    // guards the save effect so the empty initial state never overwrites storage
    const isLoaded = useRef(false);

    // load once on mount, falling back to initialData when storage is empty
    useEffect(() => {
        const load = async () => {
            const stored = await AsyncStorage.getItem(storageKey);
            const parsed = stored ? JSON.parse(stored) : [];

            setItems(parsed.length > 0 ? parsed : initialData);

            isLoaded.current = true;
            setLoading(false);
        };
        load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [storageKey]);

    // persist on every change once the initial load has finished
    useEffect(() => {
        if (!isLoaded.current) return;
        AsyncStorage.setItem(storageKey, JSON.stringify(items));
    }, [items, storageKey]);

    // add a record, generating an id if the caller did not supply one
    const addItem = (fields) => {
        const item = { id: Date.now().toString(), ...fields };
        setItems(prev => [...prev, item]);
        return item;
    };

    // merge changes into the record with the matching id
    const updateItem = (id, changes) => {
        setItems(prev =>
            prev.map(item => item.id === id ? { ...item, ...changes } : item)
        );
    };

    // drop the record with the matching id
    const removeItem = (id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    // replace the whole collection (bulk import, reset, sync response)
    const replaceAll = (next) => {
        setItems(next);
    };

    return { items, isLoading, addItem, updateItem, removeItem, replaceAll };
}
