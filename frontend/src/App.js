import React, { useState, useMemo, useEffect } from 'react';
import axios from 'axios';
import './styles.css';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import UploadPanel from './components/UploadPanel.jsx';
import ResultPanel from './components/ResultPanel.jsx';
import Footer from './components/Footer.jsx';
import LoadingOverlay from './components/LoadingOverlay.jsx';
import TopProgress from './components/TopProgress.jsx';
import FourWayIntersection from './components/FourWayIntersection.jsx';

function App() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [theme, setTheme] = useState(() => (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  const [toasts, setToasts] = useState([]);
  const [progress, setProgress] = useState(0);
  const apiBase = useMemo(() => localStorage.getItem('apiBase') || process.env.REACT_APP_API_BASE || 'http://localhost:5000', []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Settings removed: apiBase is read-only from env/localStorage

  const pushToast = (text) => {
    const id = Date.now();
    setToasts(t => [...t, { id, text }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  };

  const validateFiles = (files) => {
    const maxSizeMb = 200;
    for (const f of files) {
      const typeOk = f.type.startsWith('video/');
      const sizeOk = f.size <= maxSizeMb * 1024 * 1024;
      if (!typeOk) return `Unsupported type: ${f.name}`;
      if (!sizeOk) return `File too large (> ${maxSizeMb}MB): ${f.name}`;
    }
    return null;
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const err = validateFiles(files);
    if (err) { pushToast(err); setError(err); return; }
    setSelectedFiles(files);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    if (selectedFiles.length !== 4) {
      const msg = 'Please upload exactly 4 videos.';
      setError(msg);
      pushToast(msg);
      return;
    }
    const err = validateFiles(selectedFiles);
    if (err) { setError(err); pushToast(err); return; }

    setLoading(true);
    setProgress(0);
    const formData = new FormData();
    selectedFiles.forEach(file => formData.append('videos', file));
    try {
      const response = await axios.post(`${apiBase}/upload`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (pe) => {
          if (!pe.total) return;
          const pct = Math.round((pe.loaded * 100) / pe.total);
          setProgress(pct);
        },
      });
      setResult(response.data);
      pushToast('Optimization complete.');
    } catch (err) {
      const msg = 'Upload failed. Check API base and backend status.';
      setError(msg);
      pushToast(msg);
    } finally {
      setLoading(false);
      setProgress(0);
    }
  };

  const onToggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className="app fade-in">
      <TopProgress active={loading} />
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />
      <main className="container">
        <div className="slide-up"><Hero /></div>
        <div className="grid-2 slide-up">
          <section id="upload" className="card">
            <h2>Upload 4 Directional Videos</h2>
            <p>Choose exactly four clips representing North, South, West, East.</p>
            <form onSubmit={handleSubmit}>
              <input type="file" multiple accept="video/*" onChange={handleFileChange} />
              {selectedFiles?.length > 0 && (
                <ul className="files">
                  {selectedFiles.map((f, idx) => <li key={idx}>{f.name}</li>)}
                </ul>
              )}
              <div className="muted">{selectedFiles?.length || 0} files selected</div>
              {loading && <div className="muted">Uploading… {progress}%</div>}
              <button type="submit" disabled={loading || selectedFiles.length !== 4}>{loading ? 'Processing…' : 'Run Optimization'}</button>
            </form>
          </section>
          <section className="card">
            <h2>Results</h2>
            {loading && (
              <div className="grid">
                <div className="skeleton" />
                <div className="skeleton" />
                <div className="skeleton" />
                <div className="skeleton" />
              </div>
            )}
            {!loading && (
              <>
                <ResultPanel result={result} loading={loading} error={error} />
                <div style={{ marginTop: 12 }}>
                  <FourWayIntersection times={result} />
                </div>
              </>
            )}
          </section>
        </div>
        {/* Settings panel removed as requested */}
      </main>
      <Footer />
      <div className="toast-container">
        {toasts.map(t => <div key={t.id} className="toast">{t.text}</div>)}
      </div>
      <LoadingOverlay active={loading} />
    </div>
  );
}

export default App;
