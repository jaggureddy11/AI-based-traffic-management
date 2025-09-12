import React, { useState, useCallback } from 'react';

function UploadPanel({ selectedFiles, onFileChange, onSubmit, loading }) {
  const [drag, setDrag] = useState(false);

  const onDragOver = (e) => { e.preventDefault(); setDrag(true); };
  const onDragLeave = (e) => { e.preventDefault(); setDrag(false); };
  const onDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    const dtFiles = Array.from(e.dataTransfer.files || []);
    const input = { target: { files: dtFiles } };
    onFileChange(input);
  };

  return (
    <section id="upload" className="card">
      <h2>Upload 4 Directional Videos</h2>
      <p>Choose exactly four clips representing North, South, West, East.</p>
      <form onSubmit={onSubmit}>
        <div
          className={`dropzone ${drag ? 'drag' : ''}`}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
        >
          Drag & drop videos here or use the file picker below
        </div>
        <input type="file" multiple accept="video/*" onChange={onFileChange} />
        <div className="muted">{selectedFiles?.length || 0} files selected</div>
        <button type="submit" disabled={loading}> {loading ? 'Processing…' : 'Run Optimization'} </button>
      </form>
    </section>
  );
}

export default UploadPanel;


