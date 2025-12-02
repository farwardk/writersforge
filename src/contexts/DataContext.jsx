import { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    // --- Simulated Tables ---
    const [users, setUsers] = useState(() => JSON.parse(localStorage.getItem('wf_users')) || []);
    const [poems, setPoems] = useState(() => JSON.parse(localStorage.getItem('wf_poems_v2')) || []);
    const [follows, setFollows] = useState(() => JSON.parse(localStorage.getItem('wf_follows')) || []);
    const [likes, setLikes] = useState(() => JSON.parse(localStorage.getItem('wf_likes')) || []);

    // --- Persistence ---
    useEffect(() => localStorage.setItem('wf_users', JSON.stringify(users)), [users]);
    useEffect(() => localStorage.setItem('wf_poems_v2', JSON.stringify(poems)), [poems]);
    useEffect(() => localStorage.setItem('wf_follows', JSON.stringify(follows)), [follows]);
    useEffect(() => localStorage.setItem('wf_likes', JSON.stringify(likes)), [likes]);

    // --- Helpers ---
    const generateId = () => Math.random().toString(36).substr(2, 9);

    // --- Actions: Users ---
    const createUser = (userData) => {
        const newUser = {
            id: generateId(),
            createdAt: Date.now(),
            isPremium: true, // Premium by default
            avatar: '🖋️',
            ...userData
        };
        setUsers(prev => [...prev, newUser]);
        return newUser;
    };

    const updateUser = (id, updates) => {
        setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updates } : u));
    };

    const getUser = (id) => users.find(u => u.id === id);
    const getUserByUsername = (username) => users.find(u => u.username === username);
    const getUserByEmail = (email) => users.find(u => u.email === email);

    // --- Actions: Poems ---
    const createPoem = (poemData) => {
        const newPoem = {
            id: generateId(),
            createdAt: Date.now(),
            updatedAt: Date.now(),
            likes: 0,
            visibility: 'private', // private, friends, public
            ...poemData
        };
        setPoems(prev => {
            const updated = [newPoem, ...prev];
            localStorage.setItem('wf_poems_v2', JSON.stringify(updated));
            return updated;
        });
        return newPoem;
    };

    const updatePoem = (id, updates) => {
        setPoems(prev => {
            const updated = prev.map(p => p.id === id ? { ...p, ...updates, updatedAt: Date.now() } : p);
            localStorage.setItem('wf_poems_v2', JSON.stringify(updated));
            return updated;
        });
    };

    const deletePoem = (id) => {
        setPoems(prev => prev.filter(p => p.id !== id));
    };

    const getPoem = (id) => poems.find(p => p.id === id);

    const getUserPoems = (userId) => poems.filter(p => p.authorId === userId);

    const getFeed = (userId) => {
        const followingIds = follows.filter(f => f.followerId === userId).map(f => f.followingId);
        // Show public poems from everyone + friends-only poems from people you follow
        return poems.filter(p => {
            if (p.visibility === 'public') return true;
            if (p.visibility === 'friends' && followingIds.includes(p.authorId)) return true;
            if (p.authorId === userId) return true; // Own poems
            return false;
        }).sort((a, b) => b.createdAt - a.createdAt);
    };

    const getExploreFeed = () => {
        return poems.filter(p => p.visibility === 'public').sort((a, b) => b.createdAt - a.createdAt);
    };

    // --- Actions: Social ---
    const followUser = (followerId, followingId) => {
        if (follows.some(f => f.followerId === followerId && f.followingId === followingId)) return;
        setFollows(prev => [...prev, { id: generateId(), followerId, followingId, createdAt: Date.now() }]);
    };

    const unfollowUser = (followerId, followingId) => {
        setFollows(prev => prev.filter(f => !(f.followerId === followerId && f.followingId === followingId)));
    };

    const isFollowing = (followerId, followingId) => {
        return follows.some(f => f.followerId === followerId && f.followingId === followingId);
    };

    const toggleLike = (userId, poemId) => {
        const existing = likes.find(l => l.userId === userId && l.poemId === poemId);
        if (existing) {
            setLikes(prev => prev.filter(l => l.id !== existing.id));
            // Update poem like count
            setPoems(prev => prev.map(p => p.id === poemId ? { ...p, likes: Math.max(0, (p.likes || 0) - 1) } : p));
        } else {
            setLikes(prev => [...prev, { id: generateId(), userId, poemId, createdAt: Date.now() }]);
            // Update poem like count
            setPoems(prev => prev.map(p => p.id === poemId ? { ...p, likes: (p.likes || 0) + 1 } : p));
        }
    };

    const hasLiked = (userId, poemId) => likes.some(l => l.userId === userId && l.poemId === poemId);

    return (
        <DataContext.Provider value={{
            users, poems, follows, likes,
            createUser, updateUser, getUser, getUserByUsername, getUserByEmail,
            createPoem, updatePoem, deletePoem, getPoem, getUserPoems, getFeed, getExploreFeed,
            followUser, unfollowUser, isFollowing,
            toggleLike, hasLiked
        }}>
            {children}
        </DataContext.Provider>
    );
};
