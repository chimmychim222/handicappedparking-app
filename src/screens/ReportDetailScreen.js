import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  Linking,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function ReportDetailScreen({ route }) {
  const { report } = route.params;
  const date = new Date(report.timestamp);

  const openInMaps = () => {
    if (!report.location) return;
    const { latitude, longitude } = report.location;
    const url = Platform.select({
      ios: `maps:0,0?q=${latitude},${longitude}`,
      android: `geo:${latitude},${longitude}?q=${latitude},${longitude}`,
    });
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Photos */}
      <ScrollView horizontal pagingEnabled style={styles.photoScroller}>
        {report.photos.map((uri, index) => (
          <Image key={index} source={{ uri }} style={styles.photo} />
        ))}
      </ScrollView>
      <View style={styles.photoCounter}>
        <Text style={styles.photoCounterText}>
          {report.photos.length} photo{report.photos.length !== 1 ? 's' : ''}
        </Text>
      </View>

      {/* Status Banner */}
      <View style={styles.statusBanner}>
        <Ionicons name="time-outline" size={18} color="#FF9800" />
        <Text style={styles.statusBannerText}>
          Status: {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
        </Text>
      </View>

      {/* Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Vehicle Information</Text>
        <View style={styles.detailCard}>
          <DetailRow label="License Plate" value={report.licensePlate} bold />
          {report.vehicleColor ? (
            <DetailRow label="Color" value={report.vehicleColor} />
          ) : null}
          {report.vehicleMake ? (
            <DetailRow label="Make/Model" value={report.vehicleMake} />
          ) : null}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Violation Details</Text>
        <View style={styles.detailCard}>
          <DetailRow label="Type" value={report.violationLabel} />
          <DetailRow
            label="Date"
            value={date.toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          />
          <DetailRow
            label="Time"
            value={date.toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
            })}
          />
          {report.locationDescription ? (
            <DetailRow label="Location" value={report.locationDescription} />
          ) : null}
        </View>
      </View>

      {report.location && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>GPS Location</Text>
          <TouchableOpacity style={styles.mapButton} onPress={openInMaps}>
            <Ionicons name="map" size={20} color="#1E88E5" />
            <Text style={styles.mapButtonText}>
              {report.location.latitude.toFixed(5)},{' '}
              {report.location.longitude.toFixed(5)}
            </Text>
            <Ionicons name="open-outline" size={16} color="#1E88E5" />
          </TouchableOpacity>
        </View>
      )}

      {report.additionalNotes ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Notes</Text>
          <View style={styles.notesCard}>
            <Text style={styles.notesText}>{report.additionalNotes}</Text>
          </View>
        </View>
      ) : null}

      <View style={styles.footer}>
        <Text style={styles.footerText}>Report ID: {report.id}</Text>
      </View>
    </ScrollView>
  );
}

function DetailRow({ label, value, bold }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={[styles.detailValue, bold && styles.detailValueBold]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  photoScroller: {
    height: 250,
    backgroundColor: '#000',
  },
  photo: {
    width: width,
    height: 250,
    resizeMode: 'cover',
  },
  photoCounter: {
    position: 'absolute',
    top: 220,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  photoCounterText: {
    color: '#fff',
    fontSize: 12,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF3E0',
    padding: 10,
  },
  statusBannerText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#FF9800',
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  detailCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailLabel: {
    fontSize: 13,
    color: '#999',
  },
  detailValue: {
    fontSize: 13,
    color: '#333',
    maxWidth: '60%',
    textAlign: 'right',
  },
  detailValueBold: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E88E5',
    letterSpacing: 1,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
  },
  mapButtonText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    color: '#1E88E5',
  },
  notesCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
  },
  notesText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 21,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  footerText: {
    fontSize: 11,
    color: '#bbb',
  },
});
