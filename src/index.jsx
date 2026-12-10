import React from 'react';
import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';

function App() {
  const [apiStatus, setApiStatus] = useState('確認中');

  useEffect(() => {
    fetch('/api/health')
      .then((response) => {
        if (!response.ok) throw new Error('API request failed');
        return response.json();
      })
      .then((data) => setApiStatus(data.status))
      .catch(() => setApiStatus('未接続（Spring Bootを起動してください）'));
  }, []);

  return (
    <main>
      <h1>業務マニュアルアプリ</h1>
      <p>API接続状態: {apiStatus}</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
