import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { C, mono, sans } from '../theme';
import { FRIENDS } from '../data/mock';
import TopBar from '../components/TopBar';
import FriendRow from '../components/FriendRow';
import Mono from '../components/Mono';
import Icon from '../components/Icon';
import { tierColor } from '../theme';

const TIERS = ['ALL', 'INNER', 'CLOSE', 'ORBIT', 'FADING'];

export default function FriendsScreen({ navigation }) {
  const [filter, setFilter] = useState('ALL');
  const [query, setQuery] = useState('');

  const filtered = FRIENDS
    .filter(f => filter === 'ALL' || f.tier === filter)
    .filter(f => !query || f.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => b.score - a.score);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <TopBar
        sub={`REDE · ${FRIENDS.length} NÓS`}
        title="Sua rede"
        right={
          <TouchableOpacity style={{
            width: 36, height: 36, borderRadius: 10,
            backgroundColor: C.lime,
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon name="plus" size={18} color="#0a0e14" />
          </TouchableOpacity>
        }
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Search */}
        <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            padding: 10,
            paddingHorizontal: 12,
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            borderRadius: 10,
          }}>
            <Icon name="search" size={15} color={C.textMute} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="buscar por nome ou tag…"
              placeholderTextColor={C.textMute}
              style={{
                flex: 1,
                color: C.text,
                fontFamily: mono,
                fontSize: 12.5,
                letterSpacing: 0.2,
                padding: 0,
              }}
            />
            <Mono>{filtered.length} hits</Mono>
          </View>
        </View>

        {/* Tier filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 12, gap: 6 }}
        >
          {TIERS.map(t => {
            const active = filter === t;
            const tc = t === 'ALL' ? { fg: C.text, bg: 'transparent' } : tierColor(t);
            return (
              <TouchableOpacity
                key={t}
                onPress={() => setFilter(t)}
                style={{
                  paddingHorizontal: 11, paddingVertical: 6,
                  borderRadius: 8,
                  backgroundColor: active ? tc.bg : 'transparent',
                  borderWidth: 1,
                  borderColor: active ? tc.fg : C.border,
                }}
              >
                <Text style={{
                  fontFamily: mono,
                  fontSize: 10,
                  letterSpacing: 1,
                  fontWeight: '600',
                  color: active ? tc.fg : C.textDim,
                }}>
                  {t}{t !== 'ALL' && (
                    <Text style={{ color: C.textMute }}> {FRIENDS.filter(f => f.tier === t).length}</Text>
                  )}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Friend list */}
        <View style={{ paddingHorizontal: 20, paddingTop: 14, gap: 8 }}>
          {filtered.map(f => (
            <FriendRow
              key={f.id}
              f={f}
              onPress={() => navigation.navigate('FriendDetail', { friend: f })}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
