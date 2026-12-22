import { useState } from "react";
import { AuthContext } from "./AuthContext.js";

function getRoleFromToken(token) {
    if (!token) {
        return null;
    }

    try {
        const payload = token.split(".")[1];

        const base64 = payload
            .replace(/-/g, "+")
            .replace(/_/g, "/");

        const decoded = JSON.parse(atob(base64));

        if (!decoded.exp || decoded.exp * 1000 <= Date.now()) {
            return null;
        }

        return decoded.role?.toLowerCase() || null;

    } catch {
        return null;
    }
}

export function AuthProvider({ children }) {
    const [token, setToken] = useState(
        () => sessionStorage.getItem("token")
    );

    const role = getRoleFromToken(token);

    const login = (newToken) => {
        sessionStorage.setItem("token", newToken);
        setToken(newToken);
    };

    const logout = () => {
        sessionStorage.removeItem("token");
        setToken(null);
    };

    return (
        <AuthContext.Provider
            value={{
                token,
                role,
                isAuthenticated: Boolean(token && role),
                isAdmin: role === "admin",
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// export function useAuth() {
//     const context = useContext(AuthContext);

//     if (!context) {
//         throw new Error("useAuth must be used inside AuthProvider");
//     }

//     return context;
// }