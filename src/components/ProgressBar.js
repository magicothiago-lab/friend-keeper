import React from 'react';
import { View } from 'react-native';
import { C } from '../theme';

export default function ProgressBar({ value, max = 100, color = C.lime, height = 4, segments = 0 }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <View style={{
      width: '100%',
      height,
      backgroundColor: 'rgba(255,255,255,0.05)',
      borderRadius: height / 2,
      overflow: 'hidden',
      position: 'relative',
    }}>
      <View style={{
        position: 'absolute',
        top: 0, left: 0, bottom: 0,
        width: `${pct}%`,
        backgroundColor: color,
        borderRadius: height / 2,
      }} />
      {segments > 0 && Array.from({ length: segments - 1 }).map((_, i) => (
        <View key={i} style={{
          position: 'absolute',
          top: 0, bottom: 0,
          width: 1,
          left: `${((i + 1) / segments) * 100}%`,
          backgroundColor: C.bg,
        }} />
      ))}
    </View>
  );
}
