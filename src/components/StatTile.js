import React from 'react';
import { View, Text } from 'react-native';
import { C, mono } from '../theme';
import Icon from './Icon';

export default function StatTile({ icon, value, label, color, unit }) {
  return (
    <View style={{
      backgroundColor: C.surface,
      borderWidth: 1,
      borderColor: C.border,
      borderRadius: 14,
      padding: 12,
      paddingBottom: 10,
      flex: 1,
      position: 'relative',
    }}>
      <View style={{ position: 'absolute', top: 8, right: 8, opacity: 0.5 }}>
        <Icon name={icon} size={14} color={color} />
      </View>
      <Text style={{
        fontFamily: mono,
        fontSize: 26,
        fontWeight: '700',
        color,
        letterSpacing: -0.5,
        lineHeight: 30,
        marginBottom: 4,
      }}>{value}</Text>
      <Text style={{ fontFamily: mono, fontSize: 9, letterSpacing: 1, color: C.text, fontWeight: '600' }}>{label}</Text>
      <Text style={{ fontFamily: mono, fontSize: 9.5, color: C.textDim, marginTop: 1 }}>{unit}</Text>
    </View>
  );
}
