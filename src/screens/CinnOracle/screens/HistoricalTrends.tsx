import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView,
  ScrollView, StatusBar,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { getPredictions } from '../../../services/cinnOracle/api';
import { C, FONTS } from '../../../components/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HistoricalTrends() {
  const navigation = useNavigation<NavigationProp>();
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getPredictions(50, 0);
        setHistory(res.predictions || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={C.cream} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Historical Trends</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.subtitle}>Track cinnamon prices by district</Text>

        <View style={styles.trendCard}>
          <Text style={styles.trendTitle}>Price Trends (Last 6 Months)</Text>
          {/* Simple chart placeholder – you can enhance with real chart later */}
          <View style={styles.lineChart}>
            {/* Placeholder bars */}
          </View>
        </View>

        <Text style={styles.historyTitle}>Recent Predictions</Text>
        {history.map((item, i) => (
          <View key={i} style={styles.historyRow}>
            <Text style={styles.historyMonth}>{item.district}</Text>
            <Text style={styles.historyPrice}>{item.estimated_price} LKR</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.bottomNav}>
        {/* Same bottom nav as other screens */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: C.surface, borderBottomWidth: 1, borderBottomColor: C.border },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.cream, fontFamily: FONTS.display, marginLeft: 12 },
  scrollContent: { padding: 20 },
  subtitle: { color: C.muted, fontSize: 13, fontFamily: FONTS.mono, marginBottom: 16 },
  trendCard: { backgroundColor: C.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: C.border, marginBottom: 24 },
  trendTitle: { color: C.spiceLight, fontSize: 15, fontWeight: '700', fontFamily: FONTS.body },
  lineChart: { height: 140, borderRadius: 10, backgroundColor: C.surfaceHigh, borderWidth: 1, borderColor: C.border, marginTop: 12 },
  historyTitle: { color: C.spiceLight, fontSize: 15, fontWeight: '700', marginBottom: 12, fontFamily: FONTS.body },
  historyRow: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: C.surfaceHigh, padding: 14, borderRadius: 10, marginBottom: 8 },
  historyMonth: { color: C.cream, fontSize: 14, fontFamily: FONTS.body },
  historyPrice: { color: C.honey, fontSize: 14, fontWeight: '700', fontFamily: FONTS.mono },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.border },
});