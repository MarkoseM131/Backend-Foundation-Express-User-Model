import React, { useState, useEffect } from 'react';

const ConnectionTest = () => {
    const [status, setStatus] = useState('Checking connection...');
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    const testConnection = async () => {
        try {
            setStatus('Connecting to backend...');
            // Using VITE_API_BASE_URL for production compatibility
            const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";
            const response = await fetch(`${API_BASE_URL}/api/health`);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            setData(result);
            setStatus('Success! Connected to Backend.');
            setError(null);
        } catch (err) {
            console.error('Connection failed:', err);
            setStatus('Connection Failed!');
            setError(err.message);
            setData(null);
        }
    };

    useEffect(() => {
        testConnection();
    }, []);

    return (
        <div style={{ padding: '20px', margin: '20px', border: '2px solid #ddd', borderRadius: '10px', textAlign: 'center' }}>
            <h2>Backend Connectivity Test</h2>
            <p style={{ fontWeight: 'bold' }}>Status:
                <span style={{ color: status.includes('Success') ? 'green' : (status.includes('Failed') ? 'red' : 'blue') }}>
                    {status}
                </span>
            </p>

            {data && (
                <div style={{ backgroundColor: '#f0f9f0', padding: '10px', borderRadius: '5px' }}>
                    <p><strong>Message:</strong> {data.message}</p>
                    <p><strong>Timestamp:</strong> {new Date(data.timestamp).toLocaleString()}</p>
                    <p><strong>Database:</strong> {data.database}</p>
                </div>
            )}

            {error && (
                <div style={{ backgroundColor: '#fff0f0', padding: '10px', borderRadius: '5px', color: 'red' }}>
                    <p><strong>Error:</strong> {error}</p>
                    <p>Make sure the backend server is running on port 5000 and CORS/Proxy is configured correctly.</p>
                </div>
            )}

            <button
                onClick={testConnection}
                style={{ marginTop: '15px', padding: '10px 20px', cursor: 'pointer', borderRadius: '5px', border: 'none', backgroundColor: '#3b82f6', color: 'white' }}
            >
                Retry Test
            </button>
        </div>
    );
};

export default ConnectionTest;
