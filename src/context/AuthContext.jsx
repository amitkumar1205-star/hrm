import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const MOCK_USER = {
    id: "u1",
    name: "Amit Kumar",
    email: "amit@hrm.com",
    avatar: "https://ui-avatars.com/api/?name=Amit+Kumar&background=random",
};

export function AuthProvider({ children }) {
    const [user, setUser] = useState(MOCK_USER);
    const [role, setRole] = useState("ADMIN"); // 'ADMIN' | 'HR' | 'EMPLOYEE'

    const login = (roleType) => {
        setRole(roleType);
        
    };

    const logout = () => {
        setUser(null);
    };

    
    const switchRole = (newRole) => {
        setRole(newRole);
    };

    return (
        <AuthContext.Provider value={{ user, role, login, logout, switchRole }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
