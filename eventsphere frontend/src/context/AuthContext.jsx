import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState({
        token: null,
        role: null,
        name: null,
        email: null,
        isAuthenticated: false
    });

    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");
        const name = localStorage.getItem("name");
        const email = localStorage.getItem("email");

        if (token) {
            setUser({
                token,
                role,
                name,
                email,
                isAuthenticated: true
            });
        }
    }, []);

    // Login Function
    const login = (data) => {
        if (data.token) localStorage.setItem("token", data.token);
        if (data.role) localStorage.setItem("role", data.role);
        if (data.name) localStorage.setItem("name", data.name);
        if (data.email) localStorage.setItem("email", data.email);
        localStorage.setItem("user", JSON.stringify(data));

        setUser({
            token: data.token,
            role: data.role,
            name: data.name,
            email: data.email,
            isAuthenticated: true
        });
    };

    // Logout Function
    const logout = () => {
        localStorage.clear();

        setUser({
            token: null,
            role: null,
            name: null,
            email: null,
            isAuthenticated: false
        });
    };

    return (

        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>

    );

};

// Custom Hook
export const useAuth = () => {

    return useContext(AuthContext);

};

export default AuthContext;