import React from 'react';
/** Lucide icon (lucide-static@0.460.0) drawn with a CSS mask so it takes currentColor — same technique as DisWeb. */
export function Icon({ name, size = 16, style, title }) {
  return <span role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} style={{ display: 'inline-block', flex: 'none', width: size, height: size, backgroundColor: 'currentColor', WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + name + '.svg) center / contain no-repeat', mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + name + '.svg) center / contain no-repeat', ...style }} />;
}
