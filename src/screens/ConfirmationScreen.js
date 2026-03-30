import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ConfirmationScreen({ route, navigation }) {
  const { report } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.successIcon}>
        <Ionicons name="checkmark-circle" size={80} color="#4CAF50" />
      </View>

      <Text style={styles.title}>Report Submitted!</Text>
      <Text style={styles.subtitle}>
        Thank you for helping protect accessible parking spaces.
      </Text>

      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Text style={styles.cardLabel}>Report ID</Text>
          <Text style={styles.cardValue}>{report.id}</Text>
        </View>
        <View style={styles.cardRow}>
          <Text style={styles.cardLabel}>License Plate</Text>
          <Text style={styles.cardValueBold}>{report.licensePlate}</Text>
        </View>
        <View style={styles.cardRow}>
          <Text style={styles.cardLabel}>Violation</Text>
          <Text style={styles.cardValue}>{report.violationLabel}</Text>
        </View>
        <View style={styles.cardRow}>
          <Text style={styles.cardLabel}>Date & Time</Text>
          <Text style={styles.cardValue}>
            {new Date(report.timestamp).toLocaleString()}
          </Text>
        </View>
        {report.location && (
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>GPS Location</Text>
            <Text style={styles.cardValue}>
              {report.location.latitude.toFixed(5)},{' '}
              {report.location.longitude.toFixed(5)}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.infoBox}>
        <Ionicons name="information-circle" size={20} color="#1E88E5" />
        <Text style={styles.infoText}>
          Your report has been saved and will be forwarded to local law
          enforcement for review. You'll receive updates via the app when the
          status of your report changes.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.navigate('Main', { screen: 'Report' })}
      >
        <Ionicons name="camera" size={20} color="#fff" />
        <Text style={styles.primaryButtonText}>Submit Another Report</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('Main', { screen: 'Home' })}
      >
        <Text style={styles.secondaryButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  successIcon: {
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    marginBottom: 20,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  cardLabel: {
    fontSize: 13,
    color: '#999',
  },
  cardValue: {
    fontSize: 13,
    color: '#333',
    maxWidth: '60%',
    textAlign: 'right',
  },
  cardValueBold: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E88E5',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#E3F2FD',
    borderRadius: 10,
    padding: 14,
    width: '100%',
    marginBottom: 24,
  },
  infoText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    color: '#333',
    lineHeight: 19,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E88E5',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    width: '100%',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
  secondaryButton: {
    paddingVertical: 14,
  },
  secondaryButtonText: {
    color: '#1E88E5',
    fontSize: 15,
  },
});
