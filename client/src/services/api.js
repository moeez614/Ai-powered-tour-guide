
const API_URL = "/api/v1";

let accessToken = null;

export const setAccessToken = (token) => {
    accessToken = token;
};

export const apiRequest = async (endpoint, options = {}) => {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        credentials: "include",

        headers: {
            "Content-Type": "application/json",
            ...(accessToken
                ? { Authorization: `Bearer ${accessToken}` }
                : {}),
            ...options.headers
        }
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const error = new Error(
            data.message || "Something went wrong"
        );

        error.code = data.code || "REQUEST_FAILED";
        error.status = response.status;

        throw error;
    }

    return data;
};
