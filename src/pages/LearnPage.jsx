import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Learn from '../components/Learn';

const LearnPage = () => {
    const location = useLocation();
    const initialExpandedId = location.hash ? location.hash.replace('#', '') : null;

    return (
        <div style={{ height: '100%', overflowY: 'auto' }}>
            <Learn initialExpandedId={initialExpandedId} />
        </div>
    );
};

export default LearnPage;
