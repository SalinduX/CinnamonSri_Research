import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  SafeAreaView, StatusBar, ScrollView, Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { predictQuality, QualityPredictionInput } from '../../../services/cinnOracle/api';
import { C, FONTS } from '../../../components/theme';

export default function NewAnalysis() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [weightBefore, setWeightBefore] = useState('');
  const [weightAfter, setWeightAfter] = useState('');
  const [temperature, setTemperature] = useState('');
  const [dryingDays, setDryingDays] = useState('');

  const [cinnamonColor, setCinnamonColor] = useState<'Light Golden' | 'Golden Brown' | 'Dark Brown'>('Golden Brown');
  const [breakageLevel, setBreakageLevel] = useState<'Low' | 'Medium' | 'High'>('Low');
  const [rollTightness, setRollTightness] = useState<'Tight' | 'Medium' | 'Loose'>('Medium');
  const [aromaStrength, setAromaStrength] = useState<'Strong' | 'Medium' | 'Weak'>('Strong');

  const formatNumber = (value: string) => value.replace(/[^0-9]/g, '');
  const parseNumber = (value: string) => (value === '' ? 0 : parseInt(value, 10));

  const handlePredict = async () => {
    const wb = parseNumber(weightBefore);
    const wa = parseNumber(weightAfter);
    const temp = parseNumber(temperature);
    const days = parseNumber(dryingDays);

    if (wb === 0 || wa === 0 || temp === 0) {
      Alert.alert('Validation Error', 'Please fill all required fields');
      return;
    }
    if (wa > wb) {
      Alert.alert('Validation Error', 'Weight after drying must be lower than or equal to weight before');
      return;
    }

    try {
      const input: QualityPredictionInput = {
        weight_before: wb,
        weight_after: wa,
        temperature: temp,
        drying_days: days,
        color: cinnamonColor,
        breakage_level: breakageLevel,
        roll_tightness: rollTightness,
        aroma_strength: aromaStrength,
      };

      const response = await predictQuality(input);

      navigation.navigate('PricePrediction', {
        result: {
          quality: response.quality,
          standardGrade: response.standard_grade,
          weight_loss_percent: response.weight_loss_percent,
          batchId: `#${Math.floor(Math.random() * 9000) + 1000}`,
          district: 'Galle',
          harvestDate: new Date().toISOString(),
          inputs: { weightBefore: wb, weightAfter: wa, temperature: temp, dryingDays: days, cinnamonColor, breakageLevel, rollTightness, aromaStrength },
        },
      });
    } catch (e) {
      Alert.alert('Error', 'Failed to predict quality. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={C.cream} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Harvest Analysis</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="close" size={24} color={C.cream} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionTitle}>Measured Details</Text>

        {/* Weight Before */}
        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Weight Before Drying</Text>
          <View style={styles.inputContainer}>
            <TouchableOpacity style={styles.controlButton} onPress={() => setWeightBefore((parseNumber(weightBefore) - 1).toString())}>
              <MaterialIcons name="remove" size={20} color={C.cream} />
            </TouchableOpacity>
            <View style={styles.inputField}>
              <TextInput style={styles.inputText} value={weightBefore} onChangeText={(t) => setWeightBefore(formatNumber(t))} keyboardType="numeric" placeholder="(kg)" placeholderTextColor={C.muted} />
            </View>
            <TouchableOpacity style={styles.controlButton} onPress={() => setWeightBefore((parseNumber(weightBefore) + 1).toString())}>
              <MaterialIcons name="add" size={20} color={C.cream} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Weight After */}
        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Weight After Drying</Text>
          <View style={styles.inputContainer}>
            <TouchableOpacity style={styles.controlButton} onPress={() => setWeightAfter((parseNumber(weightAfter) - 1).toString())}>
              <MaterialIcons name="remove" size={20} color={C.cream} />
            </TouchableOpacity>
            <View style={styles.inputField}>
              <TextInput style={styles.inputText} value={weightAfter} onChangeText={(t) => setWeightAfter(formatNumber(t))} keyboardType="numeric" placeholder="(kg)" placeholderTextColor={C.muted} />
            </View>
            <TouchableOpacity style={styles.controlButton} onPress={() => setWeightAfter((parseNumber(weightAfter) + 1).toString())}>
              <MaterialIcons name="add" size={20} color={C.cream} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Temperature & Drying Days – same pattern (you can copy the above structure) */}

        <Text style={styles.sectionTitle}>Harvest Condition</Text>

        <View style={styles.conditionCard}>
          <View style={styles.conditionGroup}>
            <Text style={styles.conditionLabel}>Cinnamon Color</Text>
            <View style={styles.chipRow}>
              {(['Light Golden', 'Golden Brown', 'Dark Brown'] as const).map(option => (
                <TouchableOpacity key={option} style={[styles.chip, cinnamonColor === option && styles.chipSelected]} onPress={() => setCinnamonColor(option)}>
                  <Text style={[styles.chipText, cinnamonColor === option && styles.chipTextSelected]}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          {/* Repeat for Breakage, Roll Tightness, Aroma Strength */}
        </View>

        <TouchableOpacity style={styles.predictButton} onPress={handlePredict}>
          <Text style={styles.predictButtonText}>Analyze Harvest</Text>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomNav}>
        {/* Same as CinnOracleMain bottom nav */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: C.surface, borderBottomWidth: 1, borderBottomColor: C.border },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.cream, fontFamily: FONTS.display },
  scrollContent: { padding: 20, paddingBottom: 100 },
  sectionTitle: { color: C.spiceLight, fontSize: 10, letterSpacing: 3, fontFamily: FONTS.mono, marginBottom: 12 },
  inputCard: { backgroundColor: C.card, borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: C.border },
  inputLabel: { color: C.muted, fontSize: 13, fontFamily: FONTS.mono, marginBottom: 8 },
  inputContainer: { flexDirection: 'row', alignItems: 'center' },
  controlButton: { backgroundColor: C.spice, width: 40, height: 40, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  inputField: { flex: 1, marginHorizontal: 12, backgroundColor: C.surfaceHigh, borderRadius: 8, padding: 14 },
  inputText: { fontSize: 20, fontWeight: '700', color: C.cream, textAlign: 'center', fontFamily: FONTS.mono },
  conditionCard: { backgroundColor: C.card, borderRadius: 12, padding: 16, borderWidth: 1, borderColor: C.border },
  conditionGroup: { marginBottom: 16 },
  conditionLabel: { color: C.muted, fontSize: 13, fontFamily: FONTS.mono, marginBottom: 8 },
  chipRow: { flexDirection: 'row', justifyContent: 'space-between' },
  chip: { flex: 1, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 999, backgroundColor: C.surfaceHigh, alignItems: 'center', marginRight: 8 },
  chipSelected: { backgroundColor: C.spice },
  chipText: { fontSize: 12, color: C.text, fontFamily: FONTS.body },
  chipTextSelected: { color: C.cream },
  predictButton: { backgroundColor: C.spice, borderRadius: 12, paddingVertical: 16, alignItems: 'center', marginTop: 20 },
  predictButtonText: { color: C.cream, fontSize: 16, fontWeight: '700', fontFamily: FONTS.display },
  bottomNav: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10, backgroundColor: C.surface, borderTopWidth: 1, borderTopColor: C.border },
});