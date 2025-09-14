import axios from "axios";

const API_BASE_URL = "https://127.0.0.1/api";

export const searchItems = async (
    query: string,
    filters: Record<string, any>
) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/search`, {
            params: {
                query,
                ...filters,
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error fetching search results:", error);
        throw error;
    }
};

export const fetchFilters = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/filters`);
        return response.data;
    } catch (error) {
        console.error("Error fetching filters:", error);
        throw error;
    }
};
