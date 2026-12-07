import React, { useState } from 'react';

export default function CaseStudyDemo({ animation, still, alt, nodeId }) {
  const [playOnRequest, setPlayOnRequest] = useState(false);

  return (
    <div className="w-full shrink-0">
      <picture className="testing-preview block overflow-hidden" data-node-id={nodeId}>
        {!playOnRequest && <source media="(prefers-reduced-motion: reduce)" srcSet={still} />}
        <img
          alt={alt}
          className="block aspect-video w-full object-contain bg-black"
          src={animation}
          width="800"
          height="450"
          loading="lazy"
        />
      </picture>
      <div className="mt-3 hidden motion-reduce:block">
        <button
          type="button"
          className="portfolio-button secondary-button cursor-pointer"
          onClick={() => setPlayOnRequest((playing) => !playing)}
        >
          {playOnRequest ? 'Stop demo' : 'Play demo'}
        </button>
      </div>
    </div>
  );
}
