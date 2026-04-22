import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, StatusBar, ActivityIndicator } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { getGrades } from '../../../services/cinnOracle/api';
import { C, FONTS } from '../../../components/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function GradeGuide() {
  const navigation = useNavigation<NavigationProp>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 600);
  }, []);

  const renderGradeCard = (title: string, subtitle: string, bulletPoints: string[]) => (
    <View style={styles.gradeCard}>
      <View style={styles.gradeCardHeader}>
        <View>
          <Text style={styles.gradeTitle}>{title}</Text>
          <Text style={styles.gradeSubtitle}>{subtitle}</Text>
        </View>
      </View>
      {bulletPoints.map((point, i) => (
        <View key={i} style={styles.bulletRow}>
          <MaterialIcons name="circle" size={6} color={C.muted} />
          <Text style={styles.bulletText}>{point}</Text>
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={C.cream} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Cinnamon Grade Guide</Text>
          <Text style={styles.headerSubtitle}>Understand cinnamon quality levels</Text>
        </View>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {loading && <ActivityIndicator color={C.spice} size="large" style={{ marginTop: 80 }} />}

        {/* High Quality */}
        <View style={styles.sectionHeaderRow}>
          <View style={[styles.qualityDot, { backgroundColor: C.green }]} />
          <Text style={styles.sectionTitle}>High Quality</Text>
        </View>
        {renderGradeCard('Alba', 'Highest quality cinnamon', ['Very thin sticks (quills)', 'Light golden color', 'Very tightly rolled', 'Strong aroma'])}
        {renderGradeCard('C5 Special', 'Very good quality cinnamon', ['Thin sticks', 'Light golden color', 'Low breakage'])}
        {renderGradeCard('C5', 'Good quality cinnamon', ['Slightly thicker than premium grades', 'Good color and aroma'])}

        {/* Medium Quality */}
        <View style={styles.sectionHeaderRow}>
          <View style={[styles.qualityDot, { backgroundColor: C.honey }]} />
          <Text style={styles.sectionTitle}>Medium Quality</Text>
        </View>
        {renderGradeCard('C4', 'Medium quality cinnamon', ['Slightly thicker sticks', 'Golden brown color'])}
        {renderGradeCard('H1', 'Lower medium grade', ['Thicker sticks', 'More breakage'])}

        {/* Low Quality */}
        <View style={styles.sectionHeaderRow}>
          <View style={[styles.qualityDot, { backgroundColor: C.red }]} />
          <Text style={styles.sectionTitle}>Low Quality</Text>
        </View>
        {renderGradeCard('H2', 'Thick cinnamon sticks', ['More broken pieces', 'Lower aroma'])}
        {renderGradeCard('Heen', 'Thin broken cinnamon pieces', ['Often used for cinnamon powder production'])}
        {renderGradeCard('Gorosu', 'Very thick and rough bark', ['Lowest quality grade'])}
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
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: C.surface, borderBottomWidth: 1, borderBottomColor: C.border },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.cream, fontFamily: FONTS.display },
  headerSubtitle: { fontSize: 12, color: C.muted, fontFamily: FONTS.mono },
  scrollContent: { padding: 16 },
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 8 },
  qualityDot: { width: 10, height: 10, borderRadius: 5 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: C.cream, fontFamily: FONTS.body },
  gradeCard: { backgroundColor: C.card, borderRadius: 12, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: C.border },
  gradeCardHeader: { marginBottom: 8 },
  gradeTitle: { fontSize: 14, fontWeight: '700', color: C.cream, fontFamily: FONTS.body },
  gradeSubtitle: { fontSize: 12, color: C.muted, fontFamily: FONTS.mono },
  bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 6 },
  bulletText: { fontSize: 12, color: C.text, marginLeft: 8, flex: 1, lineHeight: 18 },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.border },
  navItem: { padding: 8, alignItems: 'center' },
  navItemActive: { backgroundColor: C.spice, borderRadius: 24, paddingHorizontal: 16, paddingVertical: 8 },
  navLabel: { fontSize: 10, color: C.muted, fontFamily: FONTS.mono, marginTop: 2 },
  navLabelActive: { color: C.cream },
});