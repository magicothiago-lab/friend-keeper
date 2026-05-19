import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, mono, sans, sansBold } from '../theme';
import Icon from './Icon';

export default function TopBar({ title, sub, right, onBack }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{
      flexDirection: 'row',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingTop: insets.top + 8,
      paddingBottom: 14,
      borderBottomWidth: 1,
      borderBottomColor: C.border,
      backgroundColor: C.bg,
      zIndex: 2,
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        {onBack && (
          <TouchableOpacity
            onPress={onBack}
            style={{
              width: 32, height: 32, borderRadius: 8,
              backgroundColor: C.surface,
              borderWidth: 1, borderColor: C.border,
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Icon name="back" size={16} color={C.text} />
          </TouchableOpacity>
        )}
        <View>
          {sub && (
            <Text style={{
              fontFamily: mono,
              fontSize: 10,
              color: C.lime,
              letterSpacing: 1.5,
              marginBottom: 2,
            }}>{sub}</Text>
          )}
          <Text style={{
            fontFamily: sansBold,
            fontSize: 22,
            color: C.text,
            letterSpacing: -0.4,
          }}>{title}</Text>
        </View>
      </View>
      {right && <View>{right}</View>}
    </View>
  );
}
