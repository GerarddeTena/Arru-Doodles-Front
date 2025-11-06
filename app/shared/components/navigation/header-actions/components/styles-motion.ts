import React, { useEffect, useRef } from 'react';

const container: React.CSSProperties = {
  position: 'relative',
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'stretch',
  flex: 1,
  width: 500,
  maxWidth: '100%',
  height: 100,
  borderRadius: 20,
  overflow: 'hidden',
  outline: "1px solid #000",
};

const nav: React.CSSProperties = {
  width: 300,
  zIndex: 1000
};

const background: React.CSSProperties = {
  backgroundColor: '#f5f5f5',
  position: 'absolute',
  top: 0,
  left: 0,
  bottom: 0,
  width: 300,
};

const toggleContainer: React.CSSProperties = {
  outline: 'none',
  border: 'none',
  WebkitUserSelect: 'none',
  MozUserSelect: 'none',
  cursor: 'pointer',
  position: 'absolute',
  top: 18,
  left: 15,
  width: 50,
  height: 50,
  borderRadius: '50%',
  background: 'transparent',
};

const list: React.CSSProperties = {
  listStyle: 'none',
  padding: 25,
  margin: 0,
  position: 'absolute',
  top: 80,
  width: 230,
  zIndex: 1000
};

const listItem: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'flex-start',
  padding: 0,
  margin: 0,
  listStyle: 'none',
  marginBottom: 20,
  cursor: 'pointer',
  zIndex: 1000,
  gap: 20,
};

/**
 * ==============   Utils   ================
 */

// Naive implementation - in reality would want to attach
// a window or resize listener. Also use state/layoutEffect instead of ref/effect
// if this is important to know on initial client render.
// It would be safer to  return null for unmeasured states.
export const useDimensions = (ref: React.RefObject<HTMLDivElement | null>) => {
  const dimensions = useRef({ width: 0, height: 0 });

  useEffect(() => {
    if (ref.current) {
      dimensions.current.width = ref.current.offsetWidth;
      dimensions.current.height = ref.current.offsetHeight;
    }
  }, [ref]);

  return dimensions.current;
};

export { container, nav, background, toggleContainer, list, listItem };
