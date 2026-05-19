export const FRIENDS = [
  { id: 'br', name: 'Bruno Almeida',  tag: 'BRO', tier: 'INNER',  score: 92, decay:  4, lastDays:  2, since: '2014', hue: 88,  emoji: 'BA', streak: 47, channels: ['msg','call','meet'] },
  { id: 'ca', name: 'Carla Mendes',   tag: 'CRL', tier: 'INNER',  score: 88, decay:  7, lastDays:  5, since: '2017', hue: 320, emoji: 'CM', streak: 22, channels: ['msg','meet'] },
  { id: 'di', name: 'Diego Santos',   tag: 'DGO', tier: 'CLOSE',  score: 71, decay: 14, lastDays: 12, since: '2019', hue: 200, emoji: 'DS', streak:  9, channels: ['msg'] },
  { id: 'fe', name: 'Fernanda Costa', tag: 'FER', tier: 'CLOSE',  score: 64, decay: 21, lastDays: 18, since: '2016', hue: 36,  emoji: 'FC', streak:  3, channels: ['msg','call'] },
  { id: 'ga', name: 'Gabriel Lima',   tag: 'GBL', tier: 'ORBIT',  score: 41, decay: 38, lastDays: 34, since: '2020', hue: 280, emoji: 'GL', streak:  0, channels: ['msg'] },
  { id: 'he', name: 'Helena Souza',   tag: 'HEL', tier: 'ORBIT',  score: 33, decay: 52, lastDays: 47, since: '2012', hue: 160, emoji: 'HS', streak:  0, channels: ['call'] },
  { id: 'is', name: 'Isabela Rocha',  tag: 'ISA', tier: 'FADING', score: 18, decay: 74, lastDays: 71, since: '2009', hue: 350, emoji: 'IR', streak:  0, channels: ['msg'] },
  { id: 'jo', name: 'João Pereira',   tag: 'JPO', tier: 'INNER',  score: 81, decay:  9, lastDays:  6, since: '2015', hue: 110, emoji: 'JP', streak: 14, channels: ['msg','meet'] },
];

export const QUESTS = [
  { id: 'q1', title: 'Mande um áudio para 2 amigos do círculo INNER', xp: 120, progress: 1, total: 2, kind: 'daily',    icon: 'msg' },
  { id: 'q2', title: 'Reencontre alguém da camada FADING',            xp: 350, progress: 0, total: 1, kind: 'weekly',   icon: 'revive' },
  { id: 'q3', title: 'Marque um café com Diego antes que decay > 20', xp: 200, progress: 0, total: 1, kind: 'targeted', icon: 'meet' },
  { id: 'q4', title: 'Mantenha streak de 7 dias respondendo no mesmo dia', xp: 180, progress: 5, total: 7, kind: 'streak', icon: 'fire' },
];

export const ACHIEVEMENTS = [
  { id: 'a1', name: 'PRIMEIRO_CONTATO', desc: 'Iniciou rastreamento', done: true,  rarity: 'common' },
  { id: 'a2', name: 'GUARDIÃO',         desc: '10 amizades > 60',     done: true,  rarity: 'rare' },
  { id: 'a3', name: 'NECROMANCER',      desc: 'Reviveu 1 FADING',     done: true,  rarity: 'epic' },
  { id: 'a4', name: 'CONSTÂNCIA_30',    desc: 'Streak de 30 dias',    done: true,  rarity: 'rare' },
  { id: 'a5', name: 'CÍRCULO_OURO',     desc: '5 INNER > 80',         done: false, rarity: 'legendary' },
  { id: 'a6', name: 'ARQUEÓLOGO',       desc: 'Resgate de 10 anos',   done: false, rarity: 'epic' },
];

export const ACTIVITY = [
  { t: 'hoje 14:22', tag: 'MSG',   who: 'Bruno Almeida', det: 'conversa 18min',            xp: '+24' },
  { t: 'hoje 09:11', tag: 'STRK',  who: 'sistema',       det: 'streak +1 → 47 dias',       xp: '+10' },
  { t: 'ontem',      tag: 'MEET',  who: 'Carla Mendes',  det: 'almoço · 1h 40m',           xp: '+85' },
  { t: '-2d',        tag: 'QUEST', who: 'Q-2024',        det: 'reencontro concluído',       xp: '+350' },
  { t: '-2d',        tag: 'CALL',  who: 'Diego Santos',  det: 'ligação · 23min',            xp: '+42' },
  { t: '-3d',        tag: 'DECAY', who: 'Helena Souza',  det: 'score -8 · 47d sem contato', xp: '−' },
];
