import React from 'react';

function TopProgress({ active }) {
  if (!active) return null;
  return (
    <div className="top-progress" />
  );
}

export default TopProgress;


