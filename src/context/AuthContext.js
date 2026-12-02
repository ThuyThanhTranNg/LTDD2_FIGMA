import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        AsyncStorage.getItem('user').then(data => {
            if (data) setUser(JSON.parse(data));
            setLoading(false);
        });
    }, []);

    const login = async (userData) => {
        await AsyncStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    const logout = async () => {
        await AsyncStorage.removeItem('user');
        setUser(null);
    };

    const registerUsers = async (newUser) => {
        const raw = await AsyncStorage.getItem('registeredUsers');
        const list = raw ? JSON.parse(raw) : [];
        list.push(newUser);
        await AsyncStorage.setItem('registeredUsers', JSON.stringify(list));
    };

    const findUser = async (email, password) => {
        const raw = await AsyncStorage.getItem('registeredUsers');
        const list = raw ? JSON.parse(raw) : [];
        return list.find(u => u.email === email && u.password === password);
    };

    const emailExists = async (email) => {
        const raw = await AsyncStorage.getItem('registeredUsers');
        const list = raw ? JSON.parse(raw) : [];
        return list.some(u => u.email === email);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading, registerUsers, findUser, emailExists }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);