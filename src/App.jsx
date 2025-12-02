import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './contexts/DataContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Pages
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import ProfileSetup from './pages/Auth/ProfileSetup';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Profile from './pages/Profile';
import EditorPage from './pages/EditorPage';
import LibraryPage from './pages/LibraryPage';
import LearnPage from './pages/LearnPage';
import SearchPage from './pages/SearchPage';
import Settings from './pages/Settings';
import Layout from './components/Layout';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const { currentUser, loading } = useAuth();
    if (loading) return <div>Loading...</div>;
    if (!currentUser) return <Navigate to="/login" />;
    return children;
};

function App() {
    return (
        <DataProvider>
            <AuthProvider>
                <Router>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />

                        {/* Protected Routes wrapped in Layout */}
                        <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                            <Route index element={<Home />} />
                            <Route path="explore" element={<Explore />} />
                            <Route path="editor" element={<EditorPage />} />
                            <Route path="editor/:id" element={<EditorPage />} />
                            <Route path="library" element={<LibraryPage />} />
                            <Route path="learn" element={<LearnPage />} />
                            <Route path="search" element={<SearchPage />} />
                            <Route path="u/:username" element={<Profile />} />
                            <Route path="profile-setup" element={<ProfileSetup />} />
                            <Route path="settings" element={<Settings />} />
                        </Route>

                        {/* Fallback */}
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </Router>
            </AuthProvider>
        </DataProvider>
    );
}

export default App;
