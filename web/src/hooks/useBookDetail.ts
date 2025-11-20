import { useState, useEffect } from "react";
import { libraryApi } from "../services/libraryApi";
import { Book } from "../commons/interfaces/book";

export function useBookDetail(id: number) {
    const [data, setData] = useState<Book | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        let active = true;
        setLoading(true);
        setError(null);

        libraryApi
            .getBookById(id)
            .then((book) => {
                if (active) setData(book);
            })
            .catch((err) => {
                if (active) setError(err);
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [id]);

    return { data, loading, error };
}
