import React from 'react';

function LoadingOverlay({ active }) {
  if (!active) return null;
  return (
    <div className="loading-overlay" role="alert" aria-busy="true" aria-live="polite">
      <div className="road">
        <div className="lane">
          <span className="vehicle car" aria-hidden>🚗</span>
          <span className="vehicle bike" aria-hidden>🏍️</span>
          <span className="vehicle bus" aria-hidden>🚌</span>
        </div>
        <div className="lane reverse">
          <span className="vehicle car" aria-hidden>🚙</span>
          <span className="vehicle bike" aria-hidden>🚴‍♂️</span>
          <span className="vehicle bus" aria-hidden>🚛</span>
        </div>
      </div>
      <div className="loading-text">Analyzing videos and optimizing signals…</div>
    </div>
  );
}

export default LoadingOverlay;
