'use client';

import { useEffect, useState } from 'react';

export default function TvIntro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShow(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  if (!show) return null;
  return <div className="tv-intro" aria-hidden="true"><span className="tv-intro-glow"/><span className="tv-intro-scanlines"/></div>;
}

