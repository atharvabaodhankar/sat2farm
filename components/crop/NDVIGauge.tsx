import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text } from 'react-native-paper';
import Svg, { Path, G, Text as SvgText } from 'react-native-svg';
import { parseNDVI } from '../../utils/ndviParser';
import { Colors } from '../../constants/colors';

interface NDVIGaugeProps {
  score: number; // 0.0 to 1.0 expected usually, but NDVI can theoretically be -1 to 1
}

export default function NDVIGauge({ score }: NDVIGaugeProps) {
  const { status, color } = parseNDVI(score);
  
  // Normalize score from -1..1 strictly for visual if needed, 
  // but let's assume valid crop range 0-1 for the gauge arc.
  const normalizedScore = Math.max(0, Math.min(1, score)); 

  const radius = 100;
  const strokeWidth = 20;
  const cx = 150;
  const cy = 120; // Needs to be > radius + strokeWidth to fully show semi-circle

  // 180 degree arc
  const angle = Math.PI * normalizedScore;
  const endX = cx - radius * Math.cos(angle);
  const endY = cy - radius * Math.sin(angle);

  const BackgroundArc = () => {
    const d = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`;
    return <Path d={d} stroke={Colors.border} strokeWidth={strokeWidth} fill="none" strokeLinecap="round" />;
  };

  const ForegroundArc = () => {
    // If score is 0, just don't draw
    if (normalizedScore <= 0.01) return null;
    const d = `M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${endX} ${endY}`;
    return <Path d={d} stroke={color} strokeWidth={strokeWidth} fill="none" strokeLinecap="round" />;
  };

  return (
    <View style={styles.container}>
      <Svg width={cx * 2} height={cy + 20} style={styles.svg}>
        <BackgroundArc />
        <ForegroundArc />
        
        {/* Score Text */}
        <SvgText
          x={cx}
          y={cy - 10}
          fontSize="40"
          fontWeight="bold"
          fill={Colors.text}
          textAnchor="middle"
        >
          {score.toFixed(2)}
        </SvgText>
      </Svg>
      <Text style={[styles.statusText, { color }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 16,
  },
  svg: {
    alignSelf: 'center',
  },
  statusText: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: -16,
  },
});
