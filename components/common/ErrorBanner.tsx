import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Animated } from 'react-native';
import { Text } from 'react-native-paper';
import { Colors } from '../../constants/colors';
import { AlertTriangle, Wifi } from 'lucide-react-native';

interface ErrorBannerProps {
  message: string;
  type?: 'error' | 'warning' | 'offline';
  duration?: number; // Auto-dismiss after ms. 0 = persistent.
  onDismiss?: () => void;
}

export default function ErrorBanner({
  message,
  type = 'error',
  duration = 4000,
  onDismiss,
}: ErrorBannerProps) {
  const opacity = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    if (duration > 0) {
      const timer = setTimeout(() => {
        Animated.timing(opacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => onDismiss?.());
      }, duration);
      return () => clearTimeout(timer);
    }
  }, []);

  const bannerColor =
    type === 'offline' ? Colors.accent : type === 'warning' ? Colors.warning : Colors.error;

  const Icon = type === 'offline' ? Wifi : AlertTriangle;

  return (
    <Animated.View style={[styles.banner, { backgroundColor: bannerColor, opacity }]}>
      <Icon color="#fff" size={16} />
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
  },
  text: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 13,
    flex: 1,
  },
});
