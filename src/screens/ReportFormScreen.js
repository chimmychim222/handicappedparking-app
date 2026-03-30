import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { saveReport, generateId } from '../utils/storage';

const VIOLATION_TYPES = [
  { id: 'no_placard', label: 'No placard or plate displayed', icon: 'close-circle' },
  { id: 'expired_placard', label: 'Expired placard', icon: 'time' },
  { id: 'wrong_vehicle', label: 'Placard holder not present', icon: 'person-remove' },
  { id: 'blocked_access', label: 'Blocking access aisle', icon: 'ban' },
  { id: 'van_accessible', label: 'In van-accessible spot (no van permit)', icon: 'bus' },
  { id: 'other', label: 'Other violation', icon: 'alert-circle' },
];

export default function ReportFormScreen({ route, navigation }) {
  const { photos, location } = route.params;
  const [licensePlate, setLicensePlate] = useState('');
  const [vehicleColor, setVehicleColor] = useState('');
  const [vehicleMake, setVehicleMake] = useState('');
  const [selectedViolation, setSelectedViolation] = useState(null);
  const [locationDescription, setLocationDescription] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!licensePlate.trim()) {
      Alert.alert('Required Field', 'Please enter the license plate number.');
      return;
    }
    if (!selectedViolation) {
      Alert.alert('Required Field', 'Please select the type of violation.');
      return;
    }

    setSubmitting(true);

    const report = {
      id: generateId(),
      licensePlate: licensePlate.toUpperCase().trim(),
      vehicleColor: vehicleColor.trim(),
      vehicleMake: vehicleMake.trim(),
      violationType: selectedViolation,
      violationLabel: VIOLATION_TYPES.find((v) => v.id === selectedViolation)?.label,
      locationDescription: locationDescription.trim(),
      additionalNotes: additionalNotes.trim(),
      photos,
      location: location
        ? {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          }
        : null,
      timestamp: new Date().toISOString(),
      status: 'submitted',
    };

    // Simulate a brief submission delay (in production, this would be an API call)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await saveReport(report);

    setSubmitting(false);
    navigation.navigate('Confirmation', { report });
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
        {/* Photo Preview */}
        <View style={styles.photoRow}>
          {photos.map((uri, index) => (
            <Image key={index} source={{ uri }} style={styles.photoPreview} />
          ))}
        </View>

        {/* Location Info */}
        {location && (
          <View style={styles.locationBar}>
            <Ionicons name="location" size={16} color="#4CAF50" />
            <Text style={styles.locationBarText}>
              GPS: {location.coords.latitude.toFixed(5)},{' '}
              {location.coords.longitude.toFixed(5)}
            </Text>
          </View>
        )}

        {/* License Plate */}
        <View style={styles.section}>
          <Text style={styles.label}>
            License Plate Number <Text style={styles.required}>*</Text>
          </Text>
          <TextInput
            style={styles.plateInput}
            value={licensePlate}
            onChangeText={setLicensePlate}
            placeholder="e.g. ABC 1234"
            autoCapitalize="characters"
            maxLength={10}
          />
        </View>

        {/* Vehicle Info */}
        <View style={styles.section}>
          <Text style={styles.label}>Vehicle Color</Text>
          <TextInput
            style={styles.input}
            value={vehicleColor}
            onChangeText={setVehicleColor}
            placeholder="e.g. Silver, Red, Black"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Vehicle Make/Model</Text>
          <TextInput
            style={styles.input}
            value={vehicleMake}
            onChangeText={setVehicleMake}
            placeholder="e.g. Toyota Camry, Honda Civic"
          />
        </View>

        {/* Violation Type */}
        <View style={styles.section}>
          <Text style={styles.label}>
            Type of Violation <Text style={styles.required}>*</Text>
          </Text>
          {VIOLATION_TYPES.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.violationOption,
                selectedViolation === type.id && styles.violationSelected,
              ]}
              onPress={() => setSelectedViolation(type.id)}
            >
              <Ionicons
                name={type.icon}
                size={20}
                color={selectedViolation === type.id ? '#1E88E5' : '#999'}
              />
              <Text
                style={[
                  styles.violationText,
                  selectedViolation === type.id && styles.violationTextSelected,
                ]}
              >
                {type.label}
              </Text>
              {selectedViolation === type.id && (
                <Ionicons name="checkmark-circle" size={20} color="#1E88E5" />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Location Description */}
        <View style={styles.section}>
          <Text style={styles.label}>Location Description</Text>
          <TextInput
            style={styles.input}
            value={locationDescription}
            onChangeText={setLocationDescription}
            placeholder="e.g. Walmart parking lot on Main St"
          />
        </View>

        {/* Additional Notes */}
        <View style={styles.section}>
          <Text style={styles.label}>Additional Notes</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={additionalNotes}
            onChangeText={setAdditionalNotes}
            placeholder="Any other relevant details..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Ionicons name="shield-checkmark" size={18} color="#1E88E5" />
          <Text style={styles.disclaimerText}>
            By submitting, you confirm that this report is accurate and made in
            good faith. False reports may be subject to legal consequences.
          </Text>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, submitting && styles.submitDisabled]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          {submitting ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <Ionicons name="send" size={20} color="#fff" />
              <Text style={styles.submitText}>Submit Report to Authorities</Text>
            </>
          )}
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  photoRow: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
  },
  photoPreview: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 8,
  },
  locationBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  locationBarText: {
    marginLeft: 6,
    fontSize: 12,
    color: '#2E7D32',
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  required: {
    color: '#E53935',
  },
  plateInput: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#1E88E5',
    borderRadius: 10,
    padding: 14,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 3,
    color: '#333',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    color: '#333',
  },
  textArea: {
    minHeight: 100,
  },
  violationOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 14,
    marginBottom: 8,
  },
  violationSelected: {
    borderColor: '#1E88E5',
    backgroundColor: '#E3F2FD',
  },
  violationText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#666',
  },
  violationTextSelected: {
    color: '#1E88E5',
    fontWeight: '600',
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginHorizontal: 16,
    marginTop: 20,
    padding: 12,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
  },
  disclaimerText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 12,
    color: '#555',
    lineHeight: 18,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E53935',
    marginHorizontal: 16,
    marginTop: 20,
    padding: 16,
    borderRadius: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  submitDisabled: {
    opacity: 0.7,
  },
  submitText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
});
