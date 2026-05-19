import React from 'react';
import { View, Text } from 'react-native';
import { C, mono } from '../theme';

export default function SectionHead({ title, right }) {
  return (
    <View style={{
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <View style={{
          width: 4, height: 4,
          backgroundColor: C.lime,
          shadowColor: C.lime,
          shadowOffset: { width: 0, height: 0 },
          shadowRadius: 6,
          shadowOpacity: 1,
          elevation: 4,
        }} />
        <Text style={{
          fontFamily: mono,
          fontSize: 10.5,
          letterSpacing: 1.5,
          color: C.text,
          fontWeight: '600',
        }}>{title}</Text>
      </View>
      {right}
    </View>
  );
}
