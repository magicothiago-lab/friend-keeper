import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { C, mono, sans, sansBold } from '../theme';
import TopBar from '../components/TopBar';
import Pill from '../components/Pill';
import Mono from '../components/Mono';
import SectionHead from '../components/SectionHead';
import Hex from '../components/Hex';
import Icon from '../components/Icon';

function ProfileStat({ label, value }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontFamily: mono, fontSize: 16, color: C.lime, fontWeight: '700' }}>{value}</Text>
      <Mono style={{ fontSize: 9 }}>{label}</Mono>
    </View>
  );
}

const SETTINGS = [
  'Notificações inteligentes',
  'Lembretes adaptativos',
  'Sincronizar contatos',
  'Modo privacidade',
  'Exportar dados',
];

export default function MeScreen({ isPremium, onOpenPro }) {
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <TopBar
        sub="OPERADOR · ID 0x4F7A"
        title="Lucas Andrade"
        right={isPremium
          ? <Pill color={C.amber} bg={C.amberDim} border="transparent">
              <Text style={{ fontFamily: mono, fontSize: 9.5, color: C.amber, letterSpacing: 0.6 }}>★ PRO</Text>
            </Pill>
          : <Pill color={C.textDim} border={C.border}>
              <Text style={{ fontFamily: mono, fontSize: 9.5, color: C.textDim, letterSpacing: 0.6 }}>FREE</Text>
            </Pill>
        }
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {!isPremium && (
          <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
            <TouchableOpacity
              onPress={onOpenPro}
              style={{
                width: '100%',
                padding: 14,
                borderRadius: 14,
                backgroundColor: C.amberDim,
                borderWidth: 1,
                borderColor: C.amber + '55',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
              }}
              activeOpacity={0.8}
            >
              <View style={{
                width: 40, height: 40, borderRadius: 10,
                backgroundColor: C.amber,
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name="bolt" size={20} color="#0a0e14" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: 'Inter_700Bold', fontSize: 14, color: C.text }}>Vire PRO · desbloqueie WhatsApp</Text>
                <Mono style={{ color: C.amber }}>sem anúncios · sincronização total</Mono>
              </View>
              <Icon name="arrow" size={16} color={C.amber} />
            </TouchableOpacity>
          </View>
        )}

        {/* Profile card */}
        <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
          <View style={{
            padding: 18, borderRadius: 16,
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            alignItems: 'center',
            gap: 10,
          }}>
            <Hex size={80} hue={88} label="LA" glow />
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontFamily: sansBold, fontSize: 20, color: C.text, letterSpacing: -0.4 }}>Lucas Andrade</Text>
              <Mono>@lucas.a · desde 2024-03</Mono>
            </View>
            <View style={{ flexDirection: 'row', gap: 24, marginTop: 4 }}>
              <ProfileStat label="NÍVEL"    value="23" />
              <ProfileStat label="XP TOTAL" value="48.7k" />
              <ProfileStat label="STREAK"   value="47d" />
            </View>
          </View>
        </View>

        {/* Settings */}
        <SectionHead title="CONFIGURAÇÃO" />
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            borderRadius: 14, overflow: 'hidden',
          }}>
            {SETTINGS.map((t, i) => (
              <TouchableOpacity
                key={t}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: 13,
                  paddingHorizontal: 14,
                  borderBottomWidth: i < SETTINGS.length - 1 ? 1 : 0,
                  borderBottomColor: C.border,
                }}
                activeOpacity={0.6}
              >
                <Text style={{ fontFamily: sans, fontSize: 13.5, color: C.text }}>{t}</Text>
                <Icon name="arrow" size={14} color={C.textMute} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Guild */}
        <SectionHead title="GUILDA" right={<Mono>top 3%</Mono>} />
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            borderRadius: 14, padding: 14,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ fontFamily: 'Inter_600SemiBold', fontSize: 14, color: C.text }}>Caçadores de Vínculo</Text>
              <Mono style={{ color: C.lime }}>#127</Mono>
            </View>
            <Mono>"jamais perca uma amizade"</Mono>
            <View style={{ flexDirection: 'row', gap: 4, marginTop: 10 }}>
              {[88, 200, 320, 36, 110].map((h, i) => (
                <Hex key={i} size={24} hue={h} label={['BR','DG','HE','FC','JP'][i]} />
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
