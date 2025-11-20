// Este hook crea un estado que se guarda y se recupera automáticamente desde localStorage,
// manteniendo los datos persistentes aunque se recargue la página.
import { useState, useEffect } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
    const [storedValue, setStoredValue] = useState<T>(initialValue);

    // Función "useEffect" para cargar valores desde localStorage. Cuando se monta el componente: 
    //      lee desde localStorage usando la clave
    //      si existe un valor, lo convierte de JSON a objeto
    //      y lo coloca en el estado (storedValue)
    // 
    // Esto asegura que cuando recargas la página, los datos persisten.
    useEffect(() => {
        const item = localStorage.getItem(key);
        if (item) setStoredValue(JSON.parse(item));
    }, [key]);

    // Función "setValue" para actualizar estado y localStorage
    // Cada vez que actualizamos el valor React actualiza el estado
    //      localStorage guarda el nuevo valor en JSON
    //      Mantiene todo sincronizado.    
    const setValue = (value: T) => {
        setStoredValue(value);
        localStorage.setItem(key, JSON.stringify(value));
    };

    return [storedValue, setValue] as const;    // Devuelve un arreglo igual que useState:
}
