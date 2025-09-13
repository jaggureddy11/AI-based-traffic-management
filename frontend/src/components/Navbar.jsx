import React from 'react';

function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar flex items-center justify-between px-6 py-4 shadow-md bg-white dark:bg-gray-900 transition duration-300">
      {/* Brand */}
      <a
        href="/"
        className="text-2xl font-bold tracking-wide text-gray-900 dark:text-white hover:text-blue-500 transition"
      >
        AI-BASED TRAFFIC MANAGEMENT
      </a>

      {/* Navigation */}
      <nav>
        <ul className="flex items-center gap-6">
          <li>
            <a
              href="https://github.com/jaggureddy11/AI-based-traffic-management"
              target="_blank"
              rel="noreferrer"
              className="text-gray-700 dark:text-gray-300 font-medium hover:text-blue-500 dark:hover:text-blue-400 transition"
            >
              GitHub
            </a>
          </li>
          <li>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
