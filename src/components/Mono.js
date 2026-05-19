import React from 'react';
import { Text } from 'react-native';
import { C, mono } from '../theme';

export default function Mono({ children, dim, style }) {
  return (
    <Text style={[{
      fontFamily: mono,
      fontSize: 11,
      letterSpacing: 0.3,
      color: dim ? C.textMute : C.textDim,
    }, style]}>
      {children}
    </Text>
  );
}
