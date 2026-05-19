import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { C, sans, mono } from '../theme';
import { tierColor } from '../theme';
import Hex from './Hex';
import ConnectionRing from './ConnectionRing';
import Pill from './Pill';
import Mono from './Mono';
import Icon from './Icon';

export default function FriendRow({ f, onPress }) {
  const tc = tierColor(f.tier);
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
        padding: 12,
        backgroundColor: C.surface,
        borderWidth: 1,
        borderColor: C.border,
        borderRadius: 14,
      }}
      activeOpacity={0.7}
    >
      <View style={{ width: 64, height: 64, alignItems: 'center', justifyContent: 'center' }}>
        <ConnectionRing size={64} score={f.score} decay={f.decay} strokeWidth={4} />
        <View style={{ position: 'absolute' }}>
          <Hex size={36} hue={f.hue} label={f.emoji} />
        </View>
      </View>

      <View style={{ flex: 1, minWidth: 0 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text style={{ fontFamily: 'Inter_600SemiBold', fontSize: 15, color: C.text }}>{f.name}</Text>
          <Pill color={tc.fg} bg={tc.bg} border="transparent" style={{ paddingVertical: 2, paddingHorizontal: 5 }}>
            <Text style={{ fontFamily: mono, fontSize: 8.5, color: tc.fg, textTransform: 'uppercase' }}>{f.tier}</Text>
          </Pill>
        </View>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 4, alignItems: 'center' }}>
          <Mono style={{ color: C.lime }}>● {f.score}</Mono>
          <Mono style={{ color: f.decay > 40 ? C.magenta : C.textMute }}>↓ {f.decay}%</Mono>
          <Mono>· {f.lastDays}d</Mono>
        </View>
      </View>

      <View style={{ alignItems: 'flex-end', gap: 6 }}>
        {f.streak > 0 ? (
          <View style={{
            flexDirection: 'row', alignItems: 'center', gap: 3,
            backgroundColor: C.amberDim, borderRadius: 4,
            paddingHorizontal: 5, paddingVertical: 2,
          }}>
            <Icon name="fire" size={9} color={C.amber} />
            <Text style={{ fontFamily: mono, fontSize: 9, color: C.amber }}>{f.streak}d</Text>
          </View>
        ) : (
          <Mono style={{ color: C.textMute }}>—</Mono>
        )}
        <Icon name="arrow" size={14} color={C.textMute} />
      </View>
    </TouchableOpacity>
  );
}
