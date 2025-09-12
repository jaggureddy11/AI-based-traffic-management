import React from 'react';

function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <div className="navbar__brand">AI Traffic</div>
      <nav className="navbar__nav">
        <a href="#upload">Upload</a>
        <a href="#result">Results</a>
        <a href="https://github.com/ashish0kumar/AI-Based-Traffic-Management" target="_blank" rel="noreferrer">GitHub</a>
        <button type="button" className="btn-ghost" onClick={onToggleTheme} aria-label="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;


