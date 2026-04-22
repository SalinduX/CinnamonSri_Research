import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C, FONTS } from '../../components/theme';

export default function CinnMarket() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌿 CinnMarket</Text>
      <Text style={styles.sub}>Market prices coming soon...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: C.bg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: C.cream,
    fontSize: 24,
    fontFamily: FONTS.display,
    fontWeight: '700',
  },
  sub: {
    color: C.muted,
    fontSize: 13,
    fontFamily: FONTS.mono,
    marginTop: 10,
  },
});