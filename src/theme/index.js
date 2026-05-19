export const C = {
  bg: '#0a0e14',
  bg2: '#0e131b',
  surface: '#141a24',
  surface2: '#1a2230',
  border: 'rgba(255,255,255,0.06)',
  borderStrong: 'rgba(255,255,255,0.12)',
  text: '#e6edf3',
  textDim: '#8b96a8',
  textMute: '#5b6478',
  lime: '#b4ff39',
  limeDim: 'rgba(180,255,57,0.12)',
  magenta: '#ff5dcd',
  magentaDim: 'rgba(255,93,205,0.12)',
  cyan: '#62d4ff',
  cyanDim: 'rgba(98,212,255,0.12)',
  amber: '#ffb547',
  amberDim: 'rgba(255,181,71,0.14)',
};

export const mono = 'JetBrainsMono_400Regular';
export const monoBold = 'JetBrainsMono_700Bold';
export const sans = 'Inter_400Regular';
export const sansMedium = 'Inter_500Medium';
export const sansSemiBold = 'Inter_600SemiBold';
export const sansBold = 'Inter_700Bold';

export function tierColor(tier) {
  if (tier === 'INNER')  return { fg: C.lime,    bg: C.limeDim };
  if (tier === 'CLOSE')  return { fg: C.cyan,    bg: C.cyanDim };
  if (tier === 'ORBIT')  return { fg: C.amber,   bg: C.amberDim };
  if (tier === 'FADING') return { fg: C.magenta, bg: C.magentaDim };
  return { fg: C.textDim, bg: 'transparent' };
}
