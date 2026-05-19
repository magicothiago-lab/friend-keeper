import React from 'react';
import { View, Text } from 'react-native';
import { C, sans, mono } from '../theme';
import Icon from './Icon';
import Mono from './Mono';
import ProgressBar from './ProgressBar';

export default function QuestCard({ q, compact }) {
  const done = q.progress >= q.total;
  const ic = q.kind === 'streak' ? C.amber
    : q.kind === 'weekly'   ? C.magenta
    : q.kind === 'targeted' ? C.cyan
    : C.lime;

  return (
    <View style={{
      padding: 12,
      backgroundColor: C.surface,
      borderWidth: 1,
      borderColor: C.border,
      borderRadius: 12,
      borderLeftWidth: 2,
      borderLeftColor: ic,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    }}>
      <View style={{
        width: 36, height: 36, borderRadius: 10,
        backgroundColor: ic + '1f',
        alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon name={q.icon} size={16} color={ic} />
      </View>

      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={{ fontFamily: sans, fontSize: 13, color: C.text, lineHeight: 18, fontWeight: '500' }}>
          {q.title}
        </Text>

        {!compact && (
          <View style={{ marginTop: 8 }}>
            <ProgressBar value={q.progress} max={q.total} color={ic} height={3} segments={q.total <= 7 ? q.total : 0} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 }}>
              <Mono>{q.progress}/{q.total} · {q.kind.toUpperCase()}</Mono>
              <Mono style={{ color: ic }}>+{q.xp} XP</Mono>
            </View>
          </View>
        )}

        {compact && (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
            <Mono>{q.progress}/{q.total}</Mono>
            <Mono style={{ color: ic }}>+{q.xp} XP</Mono>
          </View>
        )}
      </View>

      {done && <Icon name="check" size={18} color={C.lime} />}
    </View>
  );
}
