import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div>© {new Date().getFullYear()} AI Traffic</div>
      <div className="muted">Built with Flask, OpenCV, and React</div>
    </footer>
  );
}

export default Footer;


