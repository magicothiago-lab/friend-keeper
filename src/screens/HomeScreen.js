import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { C, mono, sans, sansBold } from '../theme';
import { FRIENDS, QUESTS, ACTIVITY } from '../data/mock';
import TopBar from '../components/TopBar';
import Pill from '../components/Pill';
import Mono from '../components/Mono';
import SectionHead from '../components/SectionHead';
import StatTile from '../components/StatTile';
import QuestCard from '../components/QuestCard';
import ProgressBar from '../components/ProgressBar';
import Hex from '../components/Hex';
import { tierColor } from '../theme';

const xp = 8742, xpMax = 10000, level = 23;

function AdBanner({ onPress }) {
  return (
    <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
      <View style={{
        padding: 10,
        paddingHorizontal: 12,
        borderRadius: 10,
        backgroundColor: 'rgba(255,255,255,0.04)',
        borderWidth: 1,
        borderColor: C.borderStrong,
        borderStyle: 'dashed',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
      }}>
        <Pill color={C.textMute} border={C.border}>
          <Text style={{ fontFamily: mono, fontSize: 8, color: C.textMute, textTransform: 'uppercase' }}>ANÚNCIO</Text>
        </Pill>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: sans, fontSize: 12.5, color: C.textDim, lineHeight: 16 }}>
            Compre seu próximo café no <Text style={{ color: C.text }}>Café Tech ☕</Text>
          </Text>
          <Mono style={{ fontSize: 9 }}>patrocinado · ads.friendkeeper.io</Mono>
        </View>
        <TouchableOpacity
          onPress={onPress}
          style={{
            paddingHorizontal: 9, paddingVertical: 5,
            borderRadius: 6,
            backgroundColor: C.amberDim,
            borderWidth: 1,
            borderColor: C.amber + '55',
          }}
        >
          <Text style={{ fontFamily: mono, fontSize: 9, color: C.amber, fontWeight: '700', letterSpacing: 1 }}>REMOVER</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function HomeScreen({ navigation, isPremium, onOpenPro }) {
  const fading = FRIENDS.filter(f => f.tier === 'FADING' || f.decay > 40);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <TopBar
        sub="OPERADOR · LV 23"
        title="Olá, Lucas"
        right={
          <Pill color={C.lime} border="rgba(180,255,57,0.3)" bg={C.limeDim}>
            <Text style={{ fontFamily: mono, fontSize: 9.5, color: C.lime, letterSpacing: 0.6 }}>● ONLINE</Text>
          </Pill>
        }
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {!isPremium && <AdBanner onPress={onOpenPro} />}

        {/* XP Card */}
        <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
          <View style={{
            padding: 16, borderRadius: 16,
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <View>
                <Mono>NÍVEL · LV{String(level).padStart(2, '0')}</Mono>
                <Text style={{ fontFamily: sansBold, fontSize: 26, color: C.text, letterSpacing: -0.6, marginTop: 4 }}>
                  Guardião <Text style={{ color: C.lime }}>★★★</Text>
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Mono dim>XP</Mono>
                <Text style={{ fontFamily: mono, fontSize: 18, color: C.lime, fontWeight: '600' }}>
                  {xp.toLocaleString('pt-BR')}
                  <Text style={{ color: C.textMute, fontSize: 12, fontWeight: '400' }}>/{xpMax.toLocaleString('pt-BR')}</Text>
                </Text>
              </View>
            </View>
            <ProgressBar value={xp} max={xpMax} color={C.lime} height={6} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
              <Mono>+1258 XP esta semana</Mono>
              <Mono>1258 p/ próximo nível</Mono>
            </View>
          </View>
        </View>

        {/* Stats row */}
        <View style={{ paddingHorizontal: 20, paddingTop: 12, flexDirection: 'row', gap: 10 }}>
          <StatTile icon="fire"   value="47" label="STREAK"   color={C.amber}   unit="dias" />
          <StatTile icon="shield" value="14" label="ATIVAS"   color={C.lime}    unit="amizades" />
          <StatTile icon="skull"  value="3"  label="EM RISCO" color={C.magenta} unit="amigos" />
        </View>

        {/* Daily quests */}
        <SectionHead title="MISSÕES_DIÁRIAS" right={<Mono>3/4 ativas</Mono>} />
        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {QUESTS.slice(0, 2).map(q => <QuestCard key={q.id} q={q} compact />)}
        </View>

        {/* Fading alert */}
        <SectionHead
          title="RISCO_DE_PERDA"
          right={
            <Pill color={C.magenta} border="rgba(255,93,205,0.3)" bg={C.magentaDim}>
              <Text style={{ fontFamily: mono, fontSize: 9, color: C.magenta, letterSpacing: 0.6 }}>● ALERTA</Text>
            </Pill>
          }
        />
        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {fading.slice(0, 2).map(f => {
            const tc = tierColor(f.tier);
            return (
              <TouchableOpacity
                key={f.id}
                onPress={() => navigation.navigate('FriendDetail', { friend: f })}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  padding: 14,
                  borderRadius: 14,
                  backgroundColor: C.surface,
                  borderWidth: 1,
                  borderColor: C.border,
                  borderLeftWidth: 2,
                  borderLeftColor: C.magenta,
                }}
                activeOpacity={0.7}
              >
                <Hex size={42} hue={f.hue} label={f.emoji} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={{ fontFamily: 'Inter_600SemiBold', fontSize: 15, color: C.text }}>{f.name}</Text>
                  <Mono>último contato · {f.lastDays}d · decay {f.decay}%</Mono>
                </View>
                <Pill color={tc.fg} bg={tc.bg} border="transparent">
                  <Text style={{ fontFamily: mono, fontSize: 8.5, color: tc.fg, textTransform: 'uppercase' }}>{f.tier}</Text>
                </Pill>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Activity log */}
        <SectionHead title="LOG_RECENTE" />
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            borderRadius: 14, overflow: 'hidden',
          }}>
            {ACTIVITY.slice(0, 4).map((a, i) => (
              <View key={i} style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                padding: 11,
                paddingHorizontal: 14,
                borderBottomWidth: i < 3 ? 1 : 0,
                borderBottomColor: C.border,
              }}>
                <Mono style={{ width: 54 }}>{a.t}</Mono>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Pill
                      color={a.tag === 'DECAY' ? C.magenta : C.cyan}
                      bg={a.tag === 'DECAY' ? C.magentaDim : C.cyanDim}
                      border="transparent"
                    >
                      <Text style={{ fontFamily: mono, fontSize: 8.5, color: a.tag === 'DECAY' ? C.magenta : C.cyan, textTransform: 'uppercase' }}>{a.tag}</Text>
                    </Pill>
                    <Text style={{ fontFamily: sans, fontSize: 13, color: C.text }}>{a.who}</Text>
                  </View>
                  <Mono style={{ fontSize: 10.5 }}>{a.det}</Mono>
                </View>
                <Text style={{
                  fontFamily: mono, fontSize: 12,
                  color: a.xp.startsWith('+') ? C.lime : C.textMute,
                  fontWeight: '600',
                }}>{a.xp}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
