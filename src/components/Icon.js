import React from 'react';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';

const p = (size, color) => ({
  width: size, height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: color,
  strokeWidth: '1.8',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
});

export default function Icon({ name, size = 16, color = 'currentColor' }) {
  const props = p(size, color);

  switch (name) {
    case 'home':
      return <Svg {...props}><Path d="M3 11l9-7 9 7v9a2 2 0 01-2 2h-4v-6h-6v6H5a2 2 0 01-2-2z"/></Svg>;
    case 'people':
      return <Svg {...props}><Circle cx="9" cy="8" r="3.5"/><Circle cx="17" cy="9" r="2.5"/><Path d="M2.5 19c.5-3 3-5 6.5-5s6 2 6.5 5M16 14c2.5 0 4.5 1.5 5 4"/></Svg>;
    case 'quest':
      return <Svg {...props}><Path d="M12 2l2.5 6 6.5.5-5 4.5 1.5 6.5-5.5-3.5-5.5 3.5 1.5-6.5-5-4.5 6.5-.5z"/></Svg>;
    case 'chart':
      return <Svg {...props}><Path d="M3 20h18M6 16V9m5 7V5m5 11v-7"/></Svg>;
    case 'me':
      return <Svg {...props}><Circle cx="12" cy="8" r="4"/><Path d="M4 20c1-4 4.5-6 8-6s7 2 8 6"/></Svg>;
    case 'msg':
      return <Svg {...props}><Path d="M4 5h16v11H8l-4 4z"/></Svg>;
    case 'call':
      return <Svg {...props}><Path d="M5 4l3 1 1 4-2 1.5a11 11 0 006.5 6.5L15 15l4 1 1 3-2 2c-9 0-15-6-15-15z"/></Svg>;
    case 'meet':
      return <Svg {...props}><Rect x="3" y="6" width="13" height="12" rx="2"/><Path d="M16 10l5-3v10l-5-3z"/></Svg>;
    case 'fire':
      return <Svg {...props}><Path d="M12 22c4 0 7-3 7-7 0-3-2-5-3-7-1 2-3 3-3 1 0-3-2-5-3-7-1 4-5 6-5 11 0 5 3 9 7 9z"/></Svg>;
    case 'plus':
      return <Svg {...props}><Path d="M12 5v14M5 12h14"/></Svg>;
    case 'bolt':
      return <Svg {...props}><Path d="M13 2L4 14h7l-1 8 9-12h-7z"/></Svg>;
    case 'shield':
      return <Svg {...props}><Path d="M12 2l8 3v7c0 5-3.5 9-8 10-4.5-1-8-5-8-10V5z"/></Svg>;
    case 'skull':
      return <Svg {...props}><Path d="M5 11a7 7 0 0114 0c0 3-2 4-2 6v2H7v-2c0-2-2-3-2-6z"/><Circle cx="9" cy="11" r="1.5"/><Circle cx="15" cy="11" r="1.5"/></Svg>;
    case 'revive':
      return <Svg {...props}><Path d="M21 12a9 9 0 11-3-6.7M21 4v5h-5"/></Svg>;
    case 'search':
      return <Svg {...props}><Circle cx="11" cy="11" r="6"/><Path d="M20 20l-4.5-4.5"/></Svg>;
    case 'arrow':
      return <Svg {...props}><Path d="M5 12h14M13 6l6 6-6 6"/></Svg>;
    case 'check':
      return <Svg {...props}><Path d="M5 12l5 5L20 7"/></Svg>;
    case 'lock':
      return <Svg {...props}><Rect x="5" y="11" width="14" height="10" rx="2"/><Path d="M8 11V8a4 4 0 018 0v3"/></Svg>;
    case 'back':
      return <Svg {...props}><Path d="M19 12H5M11 6l-6 6 6 6"/></Svg>;
    case 'dots':
      return <Svg {...props}><Circle cx="5" cy="12" r="1.5" fill={color} stroke="none"/><Circle cx="12" cy="12" r="1.5" fill={color} stroke="none"/><Circle cx="19" cy="12" r="1.5" fill={color} stroke="none"/></Svg>;
    case 'wa':
      return <Svg {...props}><Path d="M3 21l1.7-4.5A8.5 8.5 0 1112 20.5a8.5 8.5 0 01-4.2-1.1L3 21z"/><Path d="M8 10c.5 2.5 3.5 5.5 6 6 1 .2 1.7-.3 2-1l-2-1-1.5 1c-1-.3-2.5-1.8-2.8-2.8l1-1.5-1-2c-.7.3-1.2 1-1 2z" fill={color} stroke="none"/></Svg>;
    case 'close':
      return <Svg {...props}><Path d="M6 6l12 12M18 6L6 18"/></Svg>;
    case 'sparkle':
      return <Svg {...props}><Path d="M12 3v6m0 6v6M3 12h6m6 0h6M6 6l3 3m6 6l3 3M18 6l-3 3M9 15l-3 3"/></Svg>;
    case 'ban':
      return <Svg {...props}><Circle cx="12" cy="12" r="9"/><Path d="M5.5 5.5l13 13"/></Svg>;
    case 'cloud':
      return <Svg {...props}><Path d="M7 18a5 5 0 010-10 6 6 0 0111.5 1A4 4 0 0118 18H7z"/></Svg>;
    default:
      return null;
  }
}
