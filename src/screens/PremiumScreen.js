import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { C, mono, sans, sansBold } from '../theme';
import TopBar from '../components/TopBar';
import Pill from '../components/Pill';
import Mono from '../components/Mono';
import SectionHead from '../components/SectionHead';
import Hex from '../components/Hex';
import Icon from '../components/Icon';

const PLANS = {
  monthly: { label: 'Mensal',   price: 'R$ 14,90', per: '/mês',   save: null,             total: 'R$ 178,80 / ano' },
  annual:  { label: 'Anual',    price: 'R$ 89,90', per: '/ano',   save: 'ECONOMIZE 49%',  total: 'R$ 7,49 / mês equivalente' },
  life:    { label: 'Vitalício',price: 'R$ 249',   per: 'único',  save: 'PAGAMENTO ÚNICO', total: 'acesso vitalício · 1 dispositivo' },
};

const FEATURES = [
  { icon: 'wa',      title: 'Integração WhatsApp',      desc: 'Detecção automática de mensagens, áudios e ligações. Score em tempo real.', highlight: true },
  { icon: 'ban',     title: 'Zero anúncios',            desc: 'Interface limpa em todas as telas. Sempre.', highlight: true },
  { icon: 'sparkle', title: 'Missões dirigidas por IA', desc: 'Sugestões personalizadas baseadas no decay de cada amizade.' },
  { icon: 'cloud',   title: 'Backup na nuvem',          desc: 'Histórico ilimitado · sincronização cross-device.' },
  { icon: 'bolt',    title: 'Boost de XP · 2×',         desc: 'O dobro de XP em todas as ações. Para sempre.' },
  { icon: 'shield',  title: 'Modo guardião',            desc: 'Lembretes inteligentes antes que o decay quebre o vínculo.' },
];

const COMPARISON = [
  ['Rastreio de amigos',    '10', '∞'],
  ['Integração WhatsApp',   false, true],
  ['Anúncios',              true,  false],
  ['Missões diárias',       '3',  '∞'],
  ['Histórico de vínculo',  '30d','∞'],
  ['Backup na nuvem',       false, true],
  ['Boost de XP',           '1×', '2×'],
];

function Cell({ v, color }) {
  if (v === true)  return <Icon name="check" size={14} color={color || C.lime} />;
  if (v === false) return <Icon name="close" size={14} color={C.textMute} />;
  return <Text style={{ fontFamily: mono, fontSize: 12, color: color || C.textDim, fontWeight: '600' }}>{v}</Text>;
}

function Counter({ label, value, color }) {
  return (
    <View>
      <Text style={{ fontFamily: mono, fontSize: 16, color, fontWeight: '700' }}>{value}</Text>
      <Mono style={{ fontSize: 9 }}>{label}</Mono>
    </View>
  );
}

export default function PremiumScreen({ isPremium, setIsPremium }) {
  const [plan, setPlan] = useState('annual');
  const cur = PLANS[plan];

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <TopBar
        sub="ASSINATURA · UPGRADE"
        title="Friend Keeper PRO"
        right={
          <Pill color={C.amber} bg={C.amberDim} border="transparent">
            <Text style={{ fontFamily: mono, fontSize: 9.5, color: C.amber, letterSpacing: 0.6 }}>★</Text>
          </Pill>
        }
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={{ paddingHorizontal: 20, paddingTop: 14 }}>
          <View style={{
            padding: 20, borderRadius: 18,
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.amber + '33',
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <Pill color={C.amber} bg={C.amberDim} border="transparent">
                <Text style={{ fontFamily: mono, fontSize: 9.5, color: C.amber, letterSpacing: 0.6 }}>★ PRO</Text>
              </Pill>
              {isPremium && (
                <Pill color={C.lime} bg={C.limeDim} border="transparent">
                  <Text style={{ fontFamily: mono, fontSize: 9.5, color: C.lime, letterSpacing: 0.6 }}>● ATIVO</Text>
                </Pill>
              )}
            </View>
            <Text style={{ fontFamily: sansBold, fontSize: 26, color: C.text, letterSpacing: -0.6, lineHeight: 32 }}>
              Nunca mais perca{'\n'}uma amizade<Text style={{ color: C.amber }}>.</Text>
            </Text>
            <Mono style={{ marginTop: 8 }}>desbloqueie tudo · cancele quando quiser</Mono>
            {!isPremium && (
              <View style={{ flexDirection: 'row', gap: 16, marginTop: 14 }}>
                <Counter label="ATIVOS"  value="42.3k" color={C.lime} />
                <Counter label="RATING"  value="4.9 ★" color={C.amber} />
                <Counter label="REVIVED" value="118k"  color={C.magenta} />
              </View>
            )}
          </View>
        </View>

        {/* Features */}
        <SectionHead title="DESBLOQUEIE" right={<Mono>{FEATURES.length} recursos</Mono>} />
        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {FEATURES.map((f, i) => (
            <View key={i} style={{
              padding: 14, borderRadius: 12,
              backgroundColor: C.surface,
              borderWidth: 1,
              borderColor: f.highlight ? C.amber + '44' : C.border,
              borderLeftWidth: 2,
              borderLeftColor: f.highlight ? C.amber : C.lime + '55',
              flexDirection: 'row', gap: 12, alignItems: 'flex-start',
            }}>
              <View style={{
                width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                backgroundColor: f.highlight ? C.amberDim : C.limeDim,
                alignItems: 'center', justifyContent: 'center',
                borderWidth: 1,
                borderColor: (f.highlight ? C.amber : C.lime) + '44',
              }}>
                <Icon name={f.icon} size={18} color={f.highlight ? C.amber : C.lime} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={{ fontFamily: 'Inter_600SemiBold', fontSize: 14, color: C.text }}>{f.title}</Text>
                  {f.highlight && (
                    <Pill color={C.amber} bg={C.amberDim} border="transparent">
                      <Text style={{ fontFamily: mono, fontSize: 8, color: C.amber, textTransform: 'uppercase' }}>DESTAQUE</Text>
                    </Pill>
                  )}
                </View>
                <Text style={{ fontFamily: sans, fontSize: 12, color: C.textDim, marginTop: 3, lineHeight: 17 }}>{f.desc}</Text>
              </View>
              {isPremium
                ? <Icon name="check" size={18} color={C.lime} />
                : <Icon name="lock"  size={16} color={C.textMute} />}
            </View>
          ))}
        </View>

        {/* Comparison */}
        <SectionHead title="COMPARAÇÃO" />
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            borderRadius: 14, overflow: 'hidden',
          }}>
            <View style={{ flexDirection: 'row', padding: 10, paddingHorizontal: 14, borderBottomWidth: 1, borderBottomColor: C.border }}>
              <View style={{ flex: 1.4 }}><Mono style={{ color: C.text }}>RECURSO</Mono></View>
              <View style={{ flex: 0.7, alignItems: 'center' }}><Mono>FREE</Mono></View>
              <View style={{ flex: 0.7, alignItems: 'center' }}><Mono style={{ color: C.amber }}>PRO</Mono></View>
            </View>
            {COMPARISON.map(([k, free, pro], i) => (
              <View key={i} style={{
                flexDirection: 'row',
                padding: 10, paddingHorizontal: 14,
                borderBottomWidth: i < COMPARISON.length - 1 ? 1 : 0,
                borderBottomColor: C.border,
                alignItems: 'center',
              }}>
                <View style={{ flex: 1.4 }}>
                  <Text style={{ fontFamily: sans, fontSize: 12.5, color: C.text }}>{k}</Text>
                </View>
                <View style={{ flex: 0.7, alignItems: 'center' }}>
                  <Cell v={free} color={C.textMute} />
                </View>
                <View style={{ flex: 0.7, alignItems: 'center' }}>
                  <Cell v={pro} color={C.amber} />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Plan picker */}
        <SectionHead title="ESCOLHA_SEU_PLANO" right={<Mono>cancele qd. quiser</Mono>} />
        <View style={{ paddingHorizontal: 20, gap: 8 }}>
          {Object.entries(PLANS).map(([key, p]) => {
            const sel = plan === key;
            return (
              <TouchableOpacity
                key={key}
                onPress={() => setPlan(key)}
                style={{
                  padding: 14, borderRadius: 12,
                  backgroundColor: sel ? C.amber + '10' : C.surface,
                  borderWidth: sel ? 1.5 : 1,
                  borderColor: sel ? C.amber : C.border,
                  flexDirection: 'row', alignItems: 'center', gap: 12,
                }}
                activeOpacity={0.7}
              >
                <View style={{
                  width: 18, height: 18, borderRadius: 9,
                  borderWidth: 1.5,
                  borderColor: sel ? C.amber : C.borderStrong,
                  alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {sel && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: C.amber }} />}
                </View>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Text style={{ fontFamily: 'Inter_600SemiBold', fontSize: 15, color: C.text }}>{p.label}</Text>
                    {p.save && (
                      <Pill color={C.lime} bg={C.limeDim} border="transparent">
                        <Text style={{ fontFamily: mono, fontSize: 8, color: C.lime, textTransform: 'uppercase' }}>{p.save}</Text>
                      </Pill>
                    )}
                  </View>
                  <Mono style={{ fontSize: 10 }}>{p.total}</Mono>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ fontFamily: mono, fontSize: 17, color: C.text, fontWeight: '700' }}>{p.price}</Text>
                  <Mono style={{ fontSize: 9.5 }}>{p.per}</Mono>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* CTA */}
        <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
          <TouchableOpacity
            onPress={() => setIsPremium(!isPremium)}
            style={{
              width: '100%',
              padding: 16,
              borderRadius: 14,
              backgroundColor: isPremium ? C.surface : C.amber,
              borderWidth: isPremium ? 1 : 0,
              borderColor: C.borderStrong,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
            activeOpacity={0.8}
          >
            {isPremium ? (
              <>
                <Icon name="check" size={16} color={C.text} />
                <Text style={{ fontFamily: 'Inter_700Bold', fontSize: 15, color: C.text, letterSpacing: -0.2 }}>PRO ativo · gerenciar</Text>
              </>
            ) : (
              <>
                <Icon name="bolt" size={16} color="#0a0e14" />
                <Text style={{ fontFamily: 'Inter_700Bold', fontSize: 15, color: '#0a0e14', letterSpacing: -0.2 }}>
                  Assinar · {cur.price}{cur.per}
                </Text>
              </>
            )}
          </TouchableOpacity>
          <Mono style={{ fontSize: 10, textAlign: 'center', marginTop: 10 }}>
            renovação automática · pague com Pix, cartão ou App Store
          </Mono>
        </View>

        {/* Testimonial */}
        <SectionHead title="REVIEWS" />
        <View style={{ paddingHorizontal: 20 }}>
          <View style={{
            backgroundColor: C.surface,
            borderWidth: 1, borderColor: C.border,
            borderRadius: 14, padding: 14,
          }}>
            <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
              <Hex size={36} hue={36} label="MR" />
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={{ fontFamily: 'Inter_600SemiBold', fontSize: 13, color: C.text }}>Marina R.</Text>
                  <Mono style={{ fontSize: 9 }}>· PRO há 9 meses</Mono>
                </View>
                <Text style={{ fontFamily: mono, fontSize: 10, color: C.amber, letterSpacing: 2, marginTop: 2 }}>★★★★★</Text>
                <Text style={{ fontFamily: sans, fontSize: 12.5, color: C.textDim, marginTop: 6, lineHeight: 18 }}>
                  "Reencontrei 3 amigas de faculdade que eu não falava há anos. A integração com WhatsApp é mágica — ele sabe quem eu preciso ligar antes de eu mesmo."
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
