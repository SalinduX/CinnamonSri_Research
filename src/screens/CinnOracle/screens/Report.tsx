import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView,
  StatusBar, ScrollView, Alert,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { C, FONTS } from '../../../components/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function Report() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<any>();
  const { batchData } = route.params ?? { batchData: null };

  const handleDownloadPDF = async () => {
    if (!batchData) {
      Alert.alert('Error', 'No report data available.');
      return;
    }

    const html = `
      <h1 style="color:#C4622D; text-align:center;">CinnamonDry Report</h1>
      <h2>Batch ID: ${batchData.batchId}</h2>
      <p><strong>Quality:</strong> ${batchData.qualityLevel}</p>
      <p><strong>Price:</strong> ${batchData.price} LKR/kg</p>
      <p><strong>District:</strong> ${batchData.district}</p>
    `;

    try {
      const { uri } = await Print.printToFileAsync({ html });
      await Sharing.shareAsync(uri, { mimeType: 'application/pdf' });
    } catch (e) {
      Alert.alert('Error', 'Failed to generate PDF');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={C.cream} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Harvest Report</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.reportCard}>
          <Text style={styles.sectionHeaderText}>Batch Information</Text>
          <Text style={styles.label}>Batch ID: <Text style={styles.value}>{batchData?.batchId}</Text></Text>
          <Text style={styles.label}>District: <Text style={styles.value}>{batchData?.district}</Text></Text>
          <Text style={styles.label}>Quality: <Text style={styles.value}>{batchData?.qualityLevel}</Text></Text>
          <Text style={styles.label}>Price: <Text style={styles.value}>{batchData?.price} LKR/kg</Text></Text>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.downloadButton} onPress={handleDownloadPDF}>
        <MaterialIcons name="download" size={24} color={C.cream} />
        <Text style={styles.downloadButtonText}>Download PDF Report</Text>
      </TouchableOpacity>

      <View style={styles.bottomNav}>
        {/* Same bottom nav */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: C.surface, borderBottomWidth: 1, borderBottomColor: C.border },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.cream, fontFamily: FONTS.display, marginLeft: 12 },
  scrollContent: { padding: 20 },
  reportCard: { backgroundColor: C.card, borderRadius: 12, padding: 20, borderWidth: 1, borderColor: C.border },
  sectionHeaderText: { color: C.spiceLight, fontSize: 14, fontWeight: '700', marginBottom: 12, fontFamily: FONTS.body },
  label: { color: C.muted, fontSize: 13, fontFamily: FONTS.mono, marginBottom: 8 },
  value: { color: C.cream, fontFamily: FONTS.body },
  downloadButton: { backgroundColor: C.spice, borderRadius: 12, paddingVertical: 16, margin: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  downloadButtonText: { color: C.cream, fontSize: 16, fontWeight: '700', fontFamily: FONTS.display },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.border },
});