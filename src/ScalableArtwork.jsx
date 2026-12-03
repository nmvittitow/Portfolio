import React from 'react';

export default function ScalableArtwork({ width, children }) {
  return (
    <div className="scalable-artwork" style={{ '--artwork-width': `${width}px` }}>
      <div className="scalable-artwork-content">{children}</div>
    </div>
  );
}
