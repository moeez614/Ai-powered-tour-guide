import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState
} from "react";

import {
    apiRequest,
    setAccessToken
} from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const refreshPromise = useRef(null);
    const initialized = useRef(false);
    const bootstrapPromise = useRef(null);

    const applyAuth = (data) => {
        setAccessToken(data.accessToken);
        setUser(data.user);
    };

    const login = async (email, password) => {
        const data = await apiRequest("/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password })
        });

        applyAuth(data);
        return data.user;
    };

    const googleLogin = async (credential) => {
        const data = await apiRequest("/auth/google", {
            method: "POST",
            body: JSON.stringify({ credential })
        });

        applyAuth(data);
        return data.user;
    };

    const logout = async () => {
        try {
            await apiRequest("/auth/logout", {
                method: "POST"
            });
        } finally {
            setAccessToken(null);
            setUser(null);
        }
    };

    const refresh = async () => {
        // Reuse an ongoing refresh request
        if (refreshPromise.current) {
            return refreshPromise.current;
        }

        refreshPromise.current = (async () => {
            const data = await apiRequest("/auth/refresh", {
                method: "POST"
            });

            applyAuth(data);

            return data.user;
        })();

        try {
            return await refreshPromise.current;
        } finally {
            refreshPromise.current = null;
        }
    };

    const completeProfile = async (profile) => {
        const data = await apiRequest(
            "/account/complete-profile",
            {
                method: "PUT",
                body: JSON.stringify(profile)
            }
        );

        setUser(data.user);

        return data.user;
    };


    useEffect(() => {
        if (initialized.current) return;

        initialized.current = true;

        refresh()
            .catch(() => {
                setAccessToken(null);
                setUser(null);
            })
            .finally(() => {
                setLoading(false);
            });

    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                googleLogin,
                logout,
                refresh,
                completeProfile
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
};

