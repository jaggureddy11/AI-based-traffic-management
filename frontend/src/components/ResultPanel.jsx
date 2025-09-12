import React from 'react';

function ResultPanel({ result, loading, error }) {
  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
      alert('Results copied to clipboard');
    } catch (e) {
      alert('Copy failed.');
    }
  };

  const handleDownloadCsv = () => {
    if (!result) return;
    const headers = ['direction', 'seconds'];
    const rows = Object.entries(result)
      .filter(([k]) => ['north','south','west','east'].includes(k))
      .map(([k, v]) => `${k},${v}`);
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'traffic_results.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="result" className="card">
      <h2>Results</h2>
      {!loading && !result && !error && (
        <p className="muted">Waiting for inputs. Upload files to begin.</p>
      )}
      {loading && <p>Processing videos. This can take a few minutes…</p>}
      {error && (
        <div className="error">{String(error)}</div>
      )}
      {result && !result.error && (
        <>
          <ul className="grid">
            <li><span>North</span><strong>{result.north} s</strong></li>
            <li><span>South</span><strong>{result.south} s</strong></li>
            <li><span>West</span><strong>{result.west} s</strong></li>
            <li><span>East</span><strong>{result.east} s</strong></li>
          </ul>
          <div className="row gap">
            <button type="button" onClick={handleCopy}>Copy JSON</button>
            <button type="button" onClick={handleDownloadCsv}>Download CSV</button>
          </div>
        </>
      )}
      {result && result.error && (
        <div className="error">{result.error}</div>
      )}
    </section>
  );
}

export default ResultPanel;


