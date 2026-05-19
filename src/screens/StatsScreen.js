import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import Svg, { Circle, Ellipse, Line, Path, Text as SvgText, G } from 'react-native-svg';
import { C, mono, sans, sansBold } from '../theme';
import { FRIENDS, ACHIEVEMENTS } from '../data/mock';
import TopBar from '../components/TopBar';
import Mono from '../components/Mono';
import SectionHead from '../components/SectionHead';
import Icon from '../components/Icon';

const TIER_COLORS = {
  INNER: C.lime, CLOSE: C.cyan, ORBIT: C.amber, FADING: C.magenta,
};
const TIER_R = { INNER: 40, CLOSE: 75, ORBIT: 105, FADING: 130 };

function Legend({ dot, label, n }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, flex: 1 }}>
      <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: dot }} />
      <Mono style={{ fontSize: 9 }}>{label} {n}</Mono>
    </View>
  );
}

function NetworkMap() {
  const W = 300, H = 200;
  const placed = FRIENDS.map((f) => {
    const tierList = FRIENDS.filter(x => x.tier === f.tier);
    const idx = tierList.indexOf(f);
    const angle = (idx / tierList.length) * Math.PI * 2 + (f.tier === 'INNER' ? 0 : Math.PI / 4);
    const r = TIER_R[f.tier];
    return {
      ...f,
      x: W / 2 + Math.cos(angle) * r,
      y: H / 2 + Math.sin(angle) * r * 0.7,
      c: TIER_COLORS[f.tier],
    };
  });

  return (
    <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H}>
      {Object.entries(TIER_R).map(([k, r]) => (
        <Ellipse key={k} cx={W / 2} cy={H / 2} rx={r} ry={r * 0.7}
          fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="2 4" />
      ))}
      {placed.map((p, i) => (
        <Line key={i} x1={W / 2} y1={H / 2} x2={p.x} y2={p.y}
          stroke={p.c} strokeWidth="0.5" strokeOpacity="0.25" />
      ))}
      <Circle cx={W / 2} cy={H / 2} r="14" fill={C.bg} stroke={C.lime} strokeWidth="1.5" />
      <SvgText x={W / 2} y={H / 2 + 3} textAnchor="middle" fontFamily="JetBrainsMono_700Bold" fontSize="9" fill={C.lime} fontWeight="700">EU</SvgText>
      {placed.map((p, i) => (
        <G key={i}>
          <Circle cx={p.x} cy={p.y} r="6" fill={p.c} />
          <Circle cx={p.x} cy={p.y} r="9" fill="none" stroke={p.c} strokeOpacity="0.3" />
          <SvgText x={p.x} y={p.y - 11} textAnchor="middle" fontFamily="JetBrainsMono_400Regular" fontSize="7" fill={C.textDim}>{p.tag}</SvgText>
        </G>
      ))}
    </Svg>
  );
}

function Histogram() {
  const buckets = [
    { range: '0-20',   count: 1, color: C.magenta },
    { range: '21-40',  count: 2, color: C.magenta },
    { range: '41-60',  count: 1, color: C.amber },
    { range: '61-80',  count: 2, color: C.cyan },
    { range: '81-100', count: 2, color: C.lime },
  ];
  const maxVal = 4;
  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8, height: 80 }}>
        {buckets.map((b, i) => (
          <View key={i} style={{ flex: 1, alignItems: 'center', gap: 4 }}>
            <Mono style={{ fontSize: 10, color: b.color }}>{b.count}</Mono>
            <View style={{
              width: '100%',
              height: (b.count / maxVal) * 60,
              backgroundColor: b.color,
              opacity: 0.85,
              borderTopLeftRadius: 4,
              borderTopRightRadius: 4,
            }} />
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
        {buckets.map((b, i) => (
          <View key={i} style={{ flex: 1, alignItems: 'center' }}>
            <Mono style={{ fontSize: 9 }}>{b.range}</Mono>
          </View>
        ))}
      </View>
    </View>
  );
}

function Achievement({ a }) {
  const rcolor = { common: C.textDim, rare: C.cyan, epic: C.magenta, legendary: C.amber }[a.rarity];
  return (
    <View style={{
      padding: 12,
      backgroundColor: C.surface,
      borderWidth: 1,
      borderColor: a.done ? C.border : 'rgba(255,255,255,0.04)',
      borderRadius: 12,
      opacity: a.done ? 1 : 0.5,
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <View style={{
          width: 28, height: 28, borderRadius: 6,
          backgroundColor: a.done ? rcolor + '22' : 'rgba(255,255,255,0.04)',
          alignItems: 'center', justifyContent: 'center',
          borderWidth: 1,
          borderColor: a.done ? rcolor + '66' : C.border,
        }}>
          <Icon name={a.done ? 'shield' : 'lock'} size={13} color={a.done ? rcolor : C.textMute} />
        </View>
        <Mono style={{ color: rcolor, fontSize: 8.5 }}>{a.rarity.toUpperCase()}</Mono>
      </View>
      <Text style={{ fontFamily: mono, fontSize: 11, color: C.text, fontWeight: '600', letterSpacing: 0.3 }}>{a.name}</Text>
      <Mono style={{ fontSize: 9.5, marginTop: 2 }}>{a.desc}</Mono>
    </View>
  );
}

function ActivityGrid() {
  const colorFor = (i) =>
    i === 0 ? 'rgba(255,255,255,0.04)'
    : i === 1 ? C.lime + '33'
    : i === 2 ? C.lime + '88'
    : C.lime;

  return (
    <View>
      <View style={{ flexDirection: 'row', gap: 3 }}>
        {Array.from({ length: 12 }).map((_, w) => (
          <View key={w} style={{ flex: 1, gap: 3 }}>
            {Array.from({ length: 7 }).map((_, d) => {
              const seed = (w * 7 + d * 13 + 3) % 7;
              const intensity = seed > 4 ? 3 : seed > 2 ? 2 : seed > 0 ? 1 : 0;
              return (
                <View key={d} style={{
                  aspectRatio: 1,
                  backgroundColor: colorFor(intensity),
                  borderRadius: 2,
                }} />
              );
            })}
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
        <Mono>-12 sem</Mono>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Mono>menos</Mono>
          {[0, 1, 2, 3].map(i => (
            <View key={i} style={{ width: 9, height: 9, borderRadius: 2, backgroundColor: colorFor(i) }} />
          ))}
          <Mono>mais</Mono>
        </View>
        <Mono>hoje</Mono>
      </View>
    </View>
  );
}

export default function StatsScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <TopBar sub="DADOS · ANÁLISE" title="Estatísticas" />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Network map */}
        <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
          <View style={{
            padding: 16,
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            borderRadius: 14,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <Mono style={{ color: C.text, fontWeight: '600' }}>MAPA_DA_REDE</Mono>
              <Mono>{FRIENDS.length} nós · 4 camadas</Mono>
            </View>
            <NetworkMap />
            <View style={{ flexDirection: 'row', gap: 6, marginTop: 12 }}>
              <Legend dot={C.lime}    label="INNER"  n={FRIENDS.filter(f => f.tier === 'INNER').length} />
              <Legend dot={C.cyan}    label="CLOSE"  n={FRIENDS.filter(f => f.tier === 'CLOSE').length} />
              <Legend dot={C.amber}   label="ORBIT"  n={FRIENDS.filter(f => f.tier === 'ORBIT').length} />
              <Legend dot={C.magenta} label="FADING" n={FRIENDS.filter(f => f.tier === 'FADING').length} />
            </View>
          </View>
        </View>

        <SectionHead title="DISTRIBUIÇÃO_DE_VÍNCULO" />
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            borderRadius: 14, padding: 14,
          }}>
            <Histogram />
          </View>
        </View>

        <SectionHead title="CONQUISTAS" right={<Mono>4 / 18</Mono>} />
        <View style={{ paddingHorizontal: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {ACHIEVEMENTS.map((a, i) => (
            <View key={a.id} style={{ width: '48%' }}>
              <Achievement a={a} />
            </View>
          ))}
        </View>

        <SectionHead title="ATIVIDADE_84D" />
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            borderRadius: 14, padding: 14,
          }}>
            <ActivityGrid />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
