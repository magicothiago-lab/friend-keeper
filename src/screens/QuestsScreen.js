import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { C, mono, sans, sansBold } from '../theme';
import { QUESTS } from '../data/mock';
import TopBar from '../components/TopBar';
import Pill from '../components/Pill';
import Mono from '../components/Mono';
import SectionHead from '../components/SectionHead';
import QuestCard from '../components/QuestCard';
import ProgressBar from '../components/ProgressBar';

export default function QuestsScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <TopBar
        sub="MISSÕES · 4 ATIVAS"
        title="Missões"
        right={
          <Pill color={C.lime} bg={C.limeDim} border="transparent">
            <Text style={{ fontFamily: mono, fontSize: 9.5, color: C.lime, letterSpacing: 0.6 }}>+850 XP DISP.</Text>
          </Pill>
        }
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Season banner */}
        <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
          <View style={{
            padding: 14, borderRadius: 14,
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <View>
                <Mono style={{ color: C.magenta }}>TEMPORADA_07</Mono>
                <Text style={{ fontFamily: sansBold, fontSize: 18, color: C.text, marginTop: 4 }}>Inverno do Reencontro</Text>
                <Mono>termina em 12d 04h</Mono>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Mono>BÔNUS</Mono>
                <Text style={{ fontFamily: mono, fontSize: 22, color: C.magenta, fontWeight: '700' }}>2x XP</Text>
              </View>
            </View>
            <View style={{ marginTop: 10 }}>
              <ProgressBar value={62} max={100} color={C.magenta} height={4} />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
                <Mono>62 / 100 pts</Mono>
                <Mono>recompensa: emblema RAVEN</Mono>
              </View>
            </View>
          </View>
        </View>

        <SectionHead title="DIÁRIAS" right={<Mono>reset em 9h 22m</Mono>} />
        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {QUESTS.filter(q => q.kind === 'daily' || q.kind === 'streak').map(q => <QuestCard key={q.id} q={q} />)}
        </View>

        <SectionHead title="SEMANAIS" />
        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {QUESTS.filter(q => q.kind === 'weekly').map(q => <QuestCard key={q.id} q={q} />)}
        </View>

        <SectionHead title="MISSÕES_DIRIGIDAS" right={<Mono>IA</Mono>} />
        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {QUESTS.filter(q => q.kind === 'targeted').map(q => <QuestCard key={q.id} q={q} />)}
        </View>
      </ScrollView>
    </View>
  );
}
