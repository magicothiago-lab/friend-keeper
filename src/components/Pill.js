import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C, mono } from '../theme';

export default function Pill({ children, color = C.textDim, bg = 'transparent', border = C.border, style }) {
  return (
    <View style={[styles.pill, { backgroundColor: bg, borderColor: border }, style]}>
      {typeof children === 'string' ? (
        <Text style={[styles.text, { color }]}>{children}</Text>
      ) : children}
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
    borderWidth: 1,
  },
  text: {
    fontFamily: mono,
    fontSize: 9.5,
    fontWeight: '500',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
});
