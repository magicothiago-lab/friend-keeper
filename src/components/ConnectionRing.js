import React from 'react';
import Svg, { Circle } from 'react-native-svg';
import { C } from '../theme';

export default function ConnectionRing({ size = 64, score, decay, strokeWidth = 5 }) {
  const sw = strokeWidth;
  const r1 = (size - sw) / 2;
  const c1 = 2 * Math.PI * r1;
  const scoreOffset = c1 - (score / 100) * c1;

  const r2 = r1 - sw - 2;
  const c2 = 2 * Math.PI * r2;
  const decayOffset = c2 - (decay / 100) * c2;

  const cx = size / 2;
  const cy = size / 2;

  return (
    <Svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ transform: [{ rotate: '-90deg' }] }}
    >
      {/* Score track bg */}
      <Circle cx={cx} cy={cy} r={r1} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={sw} />
      {/* Score arc */}
      <Circle
        cx={cx} cy={cy} r={r1}
        fill="none"
        stroke={C.lime}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeDasharray={`${c1} ${c1}`}
        strokeDashoffset={scoreOffset}
      />
      {/* Decay track bg */}
      <Circle cx={cx} cy={cy} r={r2} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={sw - 1} />
      {/* Decay arc */}
      <Circle
        cx={cx} cy={cy} r={r2}
        fill="none"
        stroke={C.magenta}
        strokeWidth={sw - 1}
        strokeLinecap="round"
        strokeDasharray={`${c2} ${c2}`}
        strokeDashoffset={c2 - (decay / 100) * c2}
      />
    </Svg>
  );
}
