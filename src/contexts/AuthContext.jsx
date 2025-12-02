import { createContext, useContext, useState, useEffect } from 'react';
import { useData } from './DataContext';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const { getUserByEmail, createUser, getUserByUsername } = useData();
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load session from localStorage on mount
    useEffect(() => {
        const storedUserId = localStorage.getItem('wf_current_user_id');
        if (storedUserId) {
            // We need to fetch the full user object from DataContext
            // Since DataContext might not be ready immediately, we might need a better way.
            // But for this simulation, we can just rely on the fact that DataContext initializes from localStorage too.
            // However, we can't access `getUser` inside this effect easily if it depends on `users` state which might be initial.
            // Let's just store the ID and resolve it when needed, or rely on the `users` list being available.
        }
        setLoading(false);
    }, []);

    // We need to sync currentUser with the users list from DataContext
    // whenever the users list changes (e.g. profile update)
    const { users } = useData();
    useEffect(() => {
        const storedUserId = localStorage.getItem('wf_current_user_id');
        if (storedUserId) {
            const user = users.find(u => u.id === storedUserId);
            if (user) setCurrentUser(user);
        }
    }, [users]);

    const login = (email, password) => {
        // Simple mock login - in real app, verify password
        const user = getUserByEmail(email);
        if (user) {
            if (user.password === password) {
                setCurrentUser(user);
                localStorage.setItem('wf_current_user_id', user.id);
                return { success: true };
            }
            return { success: false, error: 'Invalid password' };
        }
        return { success: false, error: 'User not found' };
    };

    const signup = (email, password, username) => {
        if (getUserByEmail(email)) return { success: false, error: 'Email already exists' };
        if (getUserByUsername(username)) return { success: false, error: 'Username already taken' };

        const newUser = createUser({ email, password, username });
        setCurrentUser(newUser);
        localStorage.setItem('wf_current_user_id', newUser.id);
        return { success: true };
    };

    const logout = () => {
        setCurrentUser(null);
        localStorage.removeItem('wf_current_user_id');
    };

    return (
        <AuthContext.Provider value={{ currentUser, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
