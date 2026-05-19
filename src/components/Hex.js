import React, { useMemo } from 'react';
import { View } from 'react-native';
import Svg, { Polygon, Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';
import { oklchToHex } from '../utils/color';

export default function Hex({ size = 36, hue = 200, label, glow = false }) {
  const colors = useMemo(() => ({
    from:   oklchToHex(0.72, 0.2,  hue),
    to:     oklchToHex(0.45, 0.15, hue),
    stroke: oklchToHex(0.85, 0.15, hue),
  }), [hue]);

  const gradId = `hex-${hue}-${size}`;
  const points = '50,4 92,27 92,73 50,96 8,73 8,27';

  return (
    <View style={{ width: size, height: size, flexShrink: 0 }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <LinearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor={colors.from} />
            <Stop offset="100%" stopColor={colors.to} />
          </LinearGradient>
        </Defs>
        <Polygon
          points={points}
          fill={`url(#${gradId})`}
          stroke={colors.stroke}
          strokeWidth="1.5"
          strokeOpacity="0.4"
        />
        <Polygon
          points={points}
          fill="none"
          stroke="rgba(0,0,0,0.3)"
          strokeWidth="0.5"
        />
        {label && (
          <SvgText
            x="50"
            y="56"
            textAnchor="middle"
            fontFamily="JetBrainsMono_700Bold"
            fontSize={size * 0.28}
            fill="#0a0e14"
            fontWeight="700"
          >
            {label}
          </SvgText>
        )}
      </Svg>
    </View>
  );
}
