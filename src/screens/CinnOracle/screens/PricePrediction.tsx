import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView,
  StatusBar, ScrollView, TextInput, Modal, Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import {
  predictPrice, PriceInput, PricePredictionResponse,
} from '../../../services/cinnOracle/api';
import { C, FONTS } from '../../../components/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'PricePrediction'>;
type PricePredictionRouteProp = RouteProp<RootStackParamList, 'PricePrediction'>;

const AVAILABLE_DISTRICTS = [
  'Badulla', 'Colombo', 'Galle', 'Gampaha', 'Hambantota',
  'Kalutara', 'Kurunegala', 'Matara', 'Monaragala', 'Ratnapura',
];

export default function PricePrediction() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<PricePredictionRouteProp>();
  const { result } = route.params ?? { result: null };

  const [districtInput, setDistrictInput] = useState(result?.district || 'Galle');
  const [harvestDateInput, setHarvestDateInput] = useState(
    result?.harvestDate ? new Date(result.harvestDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
  );
  const [hasEstimated, setHasEstimated] = useState(false);
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  const [markets, setMarkets] = useState<{ name: string; description: string }[]>([]);
  const [reason, setReason] = useState('');

  const [showDistrictModal, setShowDistrictModal] = useState(false);
  const [datePickerVisible, setDatePickerVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleEstimatePrice = async () => {
    if (!districtInput || !harvestDateInput) return;

    try {
      const payload: PriceInput = {
        quality_grade: result?.standardGrade || 'C5',
        district: districtInput,
        weight_loss_percent: result?.weight_loss_percent,
        harvest_date: harvestDateInput,
        quality_level: result?.quality,
        standard_grade: result?.standardGrade,
      };

      const response: PricePredictionResponse = await predictPrice(payload);
      setEstimatedPrice(response.price);
      setMarkets(response.market_suggestions || []);
      setReason(response.reason || 'High-quality cinnamon gets better export prices.');
      setHasEstimated(true);
    } catch (error) {
      console.error('Price prediction failed:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={C.cream} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Harvest Result</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="close" size={24} color={C.cream} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.analysisCard}>
          <Text style={styles.analysisTitle}>Quality comes first</Text>
          <View style={styles.analysisQualityRow}>
            <View style={styles.qualityPill}>
              <Text style={styles.qualityPillText}>{result?.quality || 'High Quality'}</Text>
            </View>
            <Text style={styles.estimatedGradeText}>
              Standard grade: {result?.standardGrade || 'C5'}
            </Text>
          </View>
        </View>

        <View style={styles.sellingCard}>
          <Text style={styles.sellingTitle}>Selling details</Text>

          <View style={styles.sellingField}>
            <Text style={styles.sellingLabel}>District</Text>
            <TouchableOpacity style={styles.sellingInputBox} onPress={() => setShowDistrictModal(true)}>
              <Text style={styles.dropdownText}>{districtInput}</Text>
              <MaterialIcons name="arrow-drop-down" size={24} color={C.muted} />
            </TouchableOpacity>
          </View>

          <View style={styles.sellingField}>
            <Text style={styles.sellingLabel}>Harvest date</Text>
            <TouchableOpacity style={styles.sellingInputBox} onPress={() => setDatePickerVisible(true)}>
              <Text style={styles.dropdownText}>{harvestDateInput}</Text>
              <MaterialIcons name="calendar-today" size={20} color={C.muted} />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.estimateButton} onPress={handleEstimatePrice}>
          <Text style={styles.estimateButtonText}>Estimate Price</Text>
        </TouchableOpacity>

        {hasEstimated && (
          <>
            <View style={styles.estimatedSection}>
              <Text style={styles.estimatedTitle}>Estimated result</Text>
              <View style={styles.estimatedCard}>
                <Text style={styles.priceValue}>
                  {estimatedPrice?.toLocaleString()} LKR
                </Text>
                <Text style={styles.priceLabel}>per kg</Text>
              </View>
            </View>

            <View style={styles.marketSection}>
              <Text style={styles.marketTitle}>Marketplace Suggestions</Text>
              {markets.map((m, i) => (
                <View key={i} style={styles.marketRow}>
                  <MaterialIcons name="place" size={16} color={C.honey} />
                  <Text style={styles.marketText}>{m.name}</Text>
                </View>
              ))}
              <View style={styles.infoRow}>
                <Text style={styles.infoText}>{reason}</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('CinnOracleMain')}>
          <MaterialIcons name="home" size={24} color={C.muted} />
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        <View style={[styles.navItem, styles.navItemActive]}>
          <MaterialIcons name="analytics" size={24} color={C.cream} />
          <Text style={[styles.navLabel, styles.navLabelActive]}>Analysis</Text>
        </View>
        <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('HistoricalTrends')}>
          <MaterialIcons name="history" size={24} color={C.muted} />
          <Text style={styles.navLabel}>History</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="settings" size={24} color={C.muted} />
          <Text style={styles.navLabel}>Settings</Text>
        </TouchableOpacity>
      </View>

      {/* District Modal */}
      <Modal visible={showDistrictModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView>
              {AVAILABLE_DISTRICTS.map(d => (
                <TouchableOpacity
                  key={d}
                  style={[styles.modalOption, districtInput === d && styles.modalOptionSelected]}
                  onPress={() => { setDistrictInput(d); setShowDistrictModal(false); }}
                >
                  <Text style={[styles.modalOptionText, districtInput === d && styles.modalOptionTextSelected]}>{d}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Date Picker Modal (simplified) */}
      <Modal visible={datePickerVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Harvest Date</Text>
            {/* Simplified date picker – you can enhance later */}
            <TouchableOpacity onPress={() => setDatePickerVisible(false)}>
              <Text style={styles.confirmButtonText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: C.surface, borderBottomWidth: 1, borderBottomColor: C.border },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.cream, fontFamily: FONTS.display },
  scrollContent: { padding: 20, paddingBottom: 100 },
  analysisCard: { backgroundColor: C.card, borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: C.border },
  analysisTitle: { color: C.spiceLight, fontSize: 16, fontFamily: FONTS.body },
  analysisQualityRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10, gap: 10 },
  qualityPill: { backgroundColor: C.spiceDim, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6, alignSelf: 'flex-start' },
  qualityPillText: { color: C.spiceLight, fontSize: 13, fontWeight: '700', fontFamily: FONTS.mono },
  estimatedGradeText: { color: C.muted, fontSize: 13, fontFamily: FONTS.mono },
  sellingCard: { backgroundColor: C.card, borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: C.border },
  sellingTitle: { color: C.cream, fontSize: 15, fontWeight: '700', marginBottom: 12, fontFamily: FONTS.body },
  sellingField: { marginBottom: 16 },
  sellingLabel: { color: C.muted, fontSize: 13, fontFamily: FONTS.mono, marginBottom: 6 },
  sellingInputBox: { backgroundColor: C.surfaceHigh, borderRadius: 8, padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: C.border },
  dropdownText: { color: C.cream, fontSize: 14, fontFamily: FONTS.mono },
  estimateButton: { backgroundColor: C.spice, borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginBottom: 20 },
  estimateButtonText: { color: C.cream, fontSize: 16, fontWeight: '700', fontFamily: FONTS.display },
  estimatedSection: { marginBottom: 20 },
  estimatedTitle: { color: C.spiceLight, fontSize: 15, fontWeight: '700', marginBottom: 8, fontFamily: FONTS.body },
  estimatedCard: { backgroundColor: C.card, borderRadius: 12, padding: 20, borderWidth: 1, borderColor: C.border },
  priceValue: { fontSize: 32, fontWeight: '700', color: C.honey, fontFamily: FONTS.mono },
  priceLabel: { color: C.muted, fontSize: 13, fontFamily: FONTS.mono },
  marketSection: { backgroundColor: C.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: C.border },
  marketTitle: { color: C.spiceLight, fontSize: 15, fontWeight: '700', marginBottom: 12, fontFamily: FONTS.body },
  marketRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  marketText: { color: C.cream, fontSize: 14, fontFamily: FONTS.body },
  infoRow: { backgroundColor: C.surfaceHigh, borderRadius: 10, padding: 14 },
  infoText: { color: C.text, fontSize: 13, fontFamily: FONTS.body, lineHeight: 20 },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.border },
  navItem: { padding: 8, alignItems: 'center' },
  navItemActive: { backgroundColor: C.spice, borderRadius: 24, paddingHorizontal: 16, paddingVertical: 8 },
  navLabel: { fontSize: 10, color: C.muted, fontFamily: FONTS.mono, marginTop: 2 },
  navLabelActive: { color: C.cream },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: C.card, borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 },
  modalTitle: { color: C.cream, fontSize: 18, fontWeight: '700', marginBottom: 16, fontFamily: FONTS.body },
  modalOption: { paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: C.border },
  modalOptionSelected: { backgroundColor: C.spiceDim },
  modalOptionText: { color: C.cream, fontSize: 16 },
  modalOptionTextSelected: { color: C.spiceLight, fontWeight: '700' },
  confirmButtonText: { color: C.spiceLight, fontSize: 16, fontWeight: '700', textAlign: 'center' },
});