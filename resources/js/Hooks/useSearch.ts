import { useState, useEffect } from "react";
import axios from "axios";

const useSearch = (query: string, page: number = 1, pageSize: number = 10) => {
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            if (!query) {
                setResults([]);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                const response = await axios.get("/api/search", {
                    params: { query, page, pageSize },
                });
                setResults(response.data);
            } catch (err) {
                setError("Error fetching search results");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [query, page, pageSize]);

    return { results, loading, error };
};

export default useSearch;
