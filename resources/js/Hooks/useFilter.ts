import { useState, useEffect } from "react";

const useFilter = (initialFilters = {}, fetchData) => {
    const [filters, setFilters] = useState(initialFilters);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [data, setData] = useState([]);

    const applyFilters = async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await fetchData(filters);
            setData(result);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        applyFilters();
    }, [filters]);

    const updateFilter = (filterKey, value) => {
        setFilters((prevFilters) => ({
            ...prevFilters,
            [filterKey]: value,
        }));
    };

    return {
        filters,
        loading,
        error,
        data,
        updateFilter,
    };
};

export default useFilter;
