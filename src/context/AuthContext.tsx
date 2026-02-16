import React, { createContext, useContext, useState } from 'react';
import type { User } from '../types';

interface AuthContextType {
    user: User | null;
    login: (email: string) => void;
    register: (name: string, email: string) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(() => {
        const storedUser = localStorage.getItem('hanashi_user');
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const login = (email: string) => {
        // Mock login - in real app, verify against DB
        const storedUser = localStorage.getItem('hanashi_user_db'); // simplistic "DB"
        if (storedUser) {
            const parsed = JSON.parse(storedUser);
            if (parsed.email === email) {
                setUser(parsed);
                localStorage.setItem('hanashi_user', JSON.stringify(parsed));
            } else {
                // If not found in "DB", just create a mock user for demo
                const newUser = { id: '1', name: 'Student', email, level: 1, xp: 0, streak: 1 };
                setUser(newUser);
                localStorage.setItem('hanashi_user', JSON.stringify(newUser));
            }
        } else {
            const newUser = { id: '1', name: 'Student', email, level: 1, xp: 0, streak: 1 };
            setUser(newUser);
            localStorage.setItem('hanashi_user', JSON.stringify(newUser));
        }
    };

    const register = (name: string, email: string) => {
        const newUser: User = { id: Date.now().toString(), name, email, level: 1, xp: 0, streak: 0 };
        setUser(newUser);
        localStorage.setItem('hanashi_user', JSON.stringify(newUser));
        localStorage.setItem('hanashi_user_db', JSON.stringify(newUser)); // Update "DB"
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('hanashi_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
