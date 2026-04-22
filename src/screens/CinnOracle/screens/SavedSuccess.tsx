import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { C, FONTS } from '../../../components/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function SavedSuccess() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.overlay}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" />

      <View style={styles.popupCard}>
        <View style={styles.iconContainer}>
          <View style={styles.iconCircle}>
            <MaterialIcons name="description" size={48} color={C.spiceLight} />
          </View>
        </View>

        <Text style={styles.title}>Saved Successfully!</Text>
        <Text style={styles.description}>
          Your Batch Prediction has been securely recorded in the history log.
        </Text>

        <TouchableOpacity
          style={styles.viewHistoryButton}
          onPress={() => navigation.navigate('HistoricalTrends')}
        >
          <Text style={styles.viewHistoryButtonText}>View History</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backToHomeButton}
          onPress={() => navigation.navigate('CinnOracleMain')}
        >
          <Text style={styles.backToHomeButtonText}>Back To Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 },
  popupCard: { width: '100%', backgroundColor: C.card, borderRadius: 20, padding: 28, alignItems: 'center' },
  iconContainer: { marginBottom: 24 },
  iconCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: C.surfaceHigh, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: C.cream, fontFamily: FONTS.display, textAlign: 'center', marginBottom: 12 },
  description: { fontSize: 16, color: C.muted, textAlign: 'center', lineHeight: 24, marginBottom: 32 },
  viewHistoryButton: { backgroundColor: C.spice, borderRadius: 12, paddingVertical: 16, width: '100%', alignItems: 'center', marginBottom: 12 },
  viewHistoryButtonText: { color: C.cream, fontSize: 16, fontWeight: '700', fontFamily: FONTS.display },
  backToHomeButton: { backgroundColor: C.surfaceHigh, borderRadius: 12, paddingVertical: 16, width: '100%', alignItems: 'center' },
  backToHomeButtonText: { color: C.text, fontSize: 16, fontWeight: '600', fontFamily: FONTS.body },
});