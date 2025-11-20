import { useState, useEffect } from "react";
import { libraryApi } from "../services/libraryApi";

export function useBookPage(id: number, page: number, format?: string) {
    const [data, setData] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        let active = true;
        setLoading(true);
        setError(null);

        libraryApi
            .getPage(id, page, format)
            .then((content) => {
                if (active) setData(content);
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
    }, [id, page, format]);

    return { data, loading, error };
}
