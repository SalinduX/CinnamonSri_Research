import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView,
  ScrollView, StatusBar,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { checkHealth } from '../../../services/cinnOracle/api';
import { C, FONTS } from '../../../components/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function CinnOracleMain() {
  const navigation = useNavigation<NavigationProp>();
  const [backendHealthy] = useState(true);

  useEffect(() => {
    checkHealth().then(isHealthy => console.log('CinnOracle backend healthy:', isHealthy));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <View style={styles.header}>
        <TouchableOpacity><Ionicons name="menu" size={26} color={C.cream} /></TouchableOpacity>
        <Text style={styles.title}>CinnOracle</Text>
        <TouchableOpacity><Ionicons name="notifications-outline" size={24} color={C.cream} /></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity style={styles.predictButton} onPress={() => navigation.navigate('NewAnalysis')}>
          <View style={styles.predictTextWrap}>
            <Text style={styles.predictTitle}>Check New Batch</Text>
            <Text style={styles.predictSubtitle}>Predict Quality & Get Price</Text>
          </View>
          <View style={styles.predictIconWrap}>
            <MaterialIcons name="description" size={22} color={C.spiceLight} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.history} onPress={() => navigation.navigate('HistoricalTrends')}>
          <Text style={styles.historyText}>History</Text>
          <View style={styles.historyIconWrap}><Ionicons name="refresh" size={18} color={C.honey} /></View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.history} onPress={() => navigation.navigate('GradeGuide')}>
          <Text style={styles.historyText}>Cinnamon Grade Guide</Text>
          <View style={styles.historyIconWrap}><MaterialIcons name="map" size={18} color={C.honey} /></View>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Cinnamon Grades</Text>

        <View style={styles.qualityContainer}>
          <View style={styles.qualityRow}>
            <View style={styles.qualityInfo}>
              <Text style={styles.qualityTitle}>High Quality</Text>
              <Text style={styles.desc}>Alba, C5 Special, C5</Text>
            </View>
          </View>
          <View style={styles.qualityRow}>
            <View style={styles.qualityInfo}>
              <Text style={styles.qualityTitle}>Medium Quality</Text>
              <Text style={styles.desc}>C4, H1</Text>
            </View>
          </View>
          <View style={[styles.qualityRow, { borderBottomWidth: 0 }]}>
            <View style={styles.qualityInfo}>
              <Text style={styles.qualityTitle}>Low Quality</Text>
              <Text style={styles.desc}>H2, Heen, Gorosu</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomNav}>
        <View style={[styles.navItem, styles.navItemActive]}>
          <MaterialIcons name="home" size={24} color={C.cream} />
          <Text style={[styles.navLabel, styles.navLabelActive]}>Home</Text>
        </View>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('NewAnalysis')}>
          <MaterialIcons name="analytics" size={24} color={C.muted} />
          <Text style={styles.navLabel}>Analysis</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('HistoricalTrends')}>
          <MaterialIcons name="history" size={24} color={C.muted} />
          <Text style={styles.navLabel}>History</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="settings" size={24} color={C.muted} />
          <Text style={styles.navLabel}>Settings</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: C.surface, borderBottomWidth: 1, borderBottomColor: C.border },
  title: { fontSize: 18, fontWeight: '700', color: C.cream, fontFamily: FONTS.display },
  scrollContent: { padding: 20, paddingBottom: 100 },
  predictButton: { backgroundColor: C.spice, borderRadius: 12, padding: 16, marginBottom: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', shadowColor: C.spice, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 8 },
  predictTextWrap: { flex: 1 },
  predictTitle: { color: C.cream, fontSize: 18, fontWeight: '700', fontFamily: FONTS.display },
  predictSubtitle: { color: C.cream, fontSize: 13, opacity: 0.9, fontFamily: FONTS.mono },
  predictIconWrap: { backgroundColor: C.card, width: 44, height: 44, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  history: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: C.card, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: C.border },
  historyText: { fontSize: 16, fontWeight: '600', color: C.cream, fontFamily: FONTS.body },
  historyIconWrap: { backgroundColor: C.surfaceHigh, width: 32, height: 32, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  sectionTitle: { color: C.spiceLight, fontSize: 10, letterSpacing: 3, fontFamily: FONTS.mono, marginBottom: 12 },
  qualityContainer: { backgroundColor: C.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: C.border },
  qualityRow: { flexDirection: 'row', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.border },
  qualityInfo: { flex: 1 },
  qualityTitle: { color: C.cream, fontWeight: '700', fontSize: 15, fontFamily: FONTS.body },
  desc: { fontSize: 13, color: C.muted, fontFamily: FONTS.mono, marginTop: 2 },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.border },
  navItem: { padding: 8, alignItems: 'center' },
  navItemActive: { backgroundColor: C.spice, borderRadius: 24, paddingHorizontal: 16, paddingVertical: 8 },
  navLabel: { fontSize: 10, color: C.muted, fontFamily: FONTS.mono, marginTop: 2 },
  navLabelActive: { color: C.cream },
});