import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle, Line } from 'react-native-svg';
import { C, mono, sans, sansBold } from '../theme';
import { tierColor } from '../theme';
import TopBar from '../components/TopBar';
import Pill from '../components/Pill';
import Mono from '../components/Mono';
import SectionHead from '../components/SectionHead';
import ConnectionRing from '../components/ConnectionRing';
import Hex from '../components/Hex';
import Icon from '../components/Icon';
import ProgressBar from '../components/ProgressBar';

function MetricBox({ label, value, unit, color }) {
  return (
    <View style={{
      flex: 1,
      backgroundColor: 'rgba(255,255,255,0.03)',
      borderWidth: 1, borderColor: C.border,
      borderRadius: 10, padding: 10, paddingHorizontal: 12,
    }}>
      <Mono>{label}</Mono>
      <Text style={{ fontFamily: mono, fontSize: 22, fontWeight: '700', color, letterSpacing: -0.4, marginTop: 2 }}>
        {value}<Text style={{ color: C.textMute, fontSize: 11, fontWeight: '400' }}>{unit}</Text>
      </Text>
    </View>
  );
}

function ActionBtn({ icon, label, xp }) {
  return (
    <TouchableOpacity style={{
      flex: 1,
      paddingVertical: 12,
      paddingBottom: 10,
      borderRadius: 12,
      backgroundColor: C.surface,
      borderWidth: 1, borderColor: C.border,
      alignItems: 'center', gap: 5,
    }}>
      <Icon name={icon} size={20} color={C.lime} />
      <Text style={{ fontFamily: mono, fontSize: 10, letterSpacing: 1, fontWeight: '600', color: C.text }}>{label}</Text>
      <Text style={{ fontFamily: mono, fontSize: 9, color: C.lime }}>{xp}</Text>
    </TouchableOpacity>
  );
}

function Timeline({ f }) {
  const ev = [
    { d: 'há 2d',  t: 'MSG',  text: 'troca de mensagens · 18min' },
    { d: 'há 12d', t: 'CALL', text: 'ligação · 23min' },
    { d: 'há 28d', t: 'MEET', text: 'jantar · 2h 10min' },
    { d: 'há 41d', t: 'MSG',  text: 'aniversário · 4 trocas' },
    { d: 'há 67d', t: 'GIFT', text: 'presente enviado' },
  ];
  return (
    <View style={{
      backgroundColor: C.surface,
      borderWidth: 1, borderColor: C.border,
      borderRadius: 14, overflow: 'hidden',
    }}>
      {ev.map((e, i) => (
        <View key={i} style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          padding: 12,
          paddingHorizontal: 14,
          borderBottomWidth: i < ev.length - 1 ? 1 : 0,
          borderBottomColor: C.border,
        }}>
          <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.lime }} />
          <Mono style={{ width: 56 }}>{e.d}</Mono>
          <Pill color={C.cyan} bg={C.cyanDim} border="transparent">
            <Text style={{ fontFamily: mono, fontSize: 8.5, color: C.cyan, textTransform: 'uppercase' }}>{e.t}</Text>
          </Pill>
          <Text style={{ fontFamily: sans, fontSize: 13, color: C.text, flex: 1 }}>{e.text}</Text>
        </View>
      ))}
    </View>
  );
}

function Sparkline({ hue }) {
  const pts = [62, 68, 72, 70, 74, 78, 80, 76, 72, 68, 64, 60, 58, 56];
  const W = 320, H = 70, min = 40, max = 90;

  const coords = pts.map((p, i) => ({
    x: (i / (pts.length - 1)) * W,
    y: H - ((p - min) / (max - min)) * H,
  }));

  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPath = linePath + ` L${W},${H} L0,${H} Z`;

  return (
    <View>
      <Svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="spk" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={C.lime} stopOpacity="0.35" />
            <Stop offset="100%" stopColor={C.lime} stopOpacity="0" />
          </LinearGradient>
        </Defs>
        {[0, 1, 2, 3].map(i => (
          <Line key={i} x1="0" x2={W} y1={(H / 3) * i} y2={(H / 3) * i} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        ))}
        <Path d={areaPath} fill="url(#spk)" />
        <Path d={linePath} fill="none" stroke={C.lime} strokeWidth="1.5" />
        {coords.map((c, i) => i === coords.length - 1 ? (
          <Circle key={i} cx={c.x} cy={c.y} r="2.5" fill={C.magenta} />
        ) : null)}
      </Svg>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 }}>
        <Mono>-90d</Mono>
        <Mono>-60d</Mono>
        <Mono>-30d</Mono>
        <Mono style={{ color: C.magenta }}>hoje</Mono>
      </View>
    </View>
  );
}

export default function FriendDetail({ route, navigation }) {
  const f = route.params.friend;
  const tc = tierColor(f.tier);

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <TopBar
        sub={`NÓ_${f.tag} · ${f.tier}`}
        title={f.name}
        onBack={() => navigation.goBack()}
        right={
          <Pill color={C.textDim} border={C.border}>
            <Icon name="dots" size={11} color={C.textDim} />
          </Pill>
        }
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={{ padding: 20, paddingTop: 16 }}>
          <View style={{
            padding: 20, borderRadius: 18,
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
          }}>
            <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
              <View style={{ width: 96, height: 96, alignItems: 'center', justifyContent: 'center' }}>
                <ConnectionRing size={96} score={f.score} decay={f.decay} strokeWidth={6} />
                <View style={{ position: 'absolute' }}>
                  <Hex size={56} hue={f.hue} label={f.emoji} glow />
                </View>
              </View>
              <View style={{ flex: 1 }}>
                <Pill color={tc.fg} bg={tc.bg} border="transparent">
                  <Text style={{ fontFamily: mono, fontSize: 9.5, color: tc.fg, textTransform: 'uppercase' }}>{f.tier} · DESDE {f.since}</Text>
                </Pill>
                <Text style={{
                  fontFamily: sansBold, fontSize: 22, color: C.text,
                  letterSpacing: -0.4, marginTop: 8, lineHeight: 26,
                }}>{f.name}</Text>
                <Mono style={{ fontSize: 11 }}>@{f.id}_{f.tag.toLowerCase()} · {f.channels.join(' / ')}</Mono>
              </View>
            </View>

            {/* Metrics */}
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
              <MetricBox label="SCORE" value={f.score} unit="/100" color={C.lime} />
              <MetricBox label="DECAY" value={f.decay} unit="%" color={f.decay > 40 ? C.magenta : C.cyan} />
              <MetricBox label="STREAK" value={f.streak || '—'} unit={f.streak ? 'd' : ''} color={C.amber} />
            </View>
          </View>
        </View>

        {/* Actions */}
        <View style={{ paddingHorizontal: 20, flexDirection: 'row', gap: 8 }}>
          <ActionBtn icon="msg"  label="MSG"   xp="+24" />
          <ActionBtn icon="call" label="LIGAR" xp="+42" />
          <ActionBtn icon="meet" label="MEET"  xp="+85" />
          <ActionBtn icon="bolt" label="BOOST" xp="2x" />
        </View>

        {/* Bond line */}
        <SectionHead title="LINHA_DO_VÍNCULO" right={<Mono>halflife: 21d</Mono>} />
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            borderRadius: 14, padding: 16,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <Mono style={{ color: C.lime }}>vínculo {f.score}/100</Mono>
              <Mono style={{ color: f.decay > 40 ? C.magenta : C.cyan }}>{f.decay}% até quebra</Mono>
            </View>
            <View style={{
              height: 28, borderRadius: 6,
              backgroundColor: 'rgba(255,255,255,0.04)',
              overflow: 'hidden', position: 'relative',
            }}>
              <View style={{
                position: 'absolute', top: 0, bottom: 0, left: 0,
                width: `${f.score}%`,
                backgroundColor: C.lime,
                opacity: 0.85,
              }} />
              <View style={{
                flexDirection: 'row', alignItems: 'center',
                justifyContent: 'space-between',
                position: 'absolute', top: 0, bottom: 0, left: 0, right: 0,
                paddingHorizontal: 10,
              }}>
                <Text style={{ fontFamily: mono, fontSize: 10, color: C.text, letterSpacing: 1, fontWeight: '600' }}>VÍNCULO</Text>
                <Text style={{ fontFamily: mono, fontSize: 10, color: C.text, letterSpacing: 1, fontWeight: '600' }}>DECAY</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
              <Mono>último contato · há {f.lastDays} dias</Mono>
              <Mono style={{ color: C.magenta }}>ação em ≤ {Math.max(1, 30 - f.lastDays)}d</Mono>
            </View>
          </View>
        </View>

        {/* Timeline */}
        <SectionHead title="HISTÓRICO_DE_INTERAÇÕES" />
        <View style={{ paddingHorizontal: 20 }}>
          <Timeline f={f} />
        </View>

        {/* Sparkline */}
        <SectionHead title="VÍNCULO_90D" right={<Mono>tendência ↘ -6</Mono>} />
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            borderRadius: 14, padding: 14,
          }}>
            <Sparkline hue={f.hue} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
