import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { getReports, deleteReport } from '../utils/storage';

const STATUS_COLORS = {
  submitted: '#FF9800',
  reviewing: '#1E88E5',
  resolved: '#4CAF50',
  dismissed: '#999',
};

const STATUS_LABELS = {
  submitted: 'Submitted',
  reviewing: 'Under Review',
  resolved: 'Resolved',
  dismissed: 'Dismissed',
};

export default function HistoryScreen({ navigation }) {
  const [reports, setReports] = useState([]);

  useFocusEffect(
    useCallback(() => {
      getReports().then(setReports);
    }, [])
  );

  const handleDelete = (id) => {
    Alert.alert('Delete Report', 'Are you sure you want to delete this report?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const updated = await deleteReport(id);
          setReports(updated);
        },
      },
    ]);
  };

  const renderReport = ({ item }) => {
    const date = new Date(item.timestamp);
    const formattedDate = date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const formattedTime = date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });

    return (
      <TouchableOpacity
        style={styles.reportCard}
        onPress={() => navigation.navigate('ReportDetail', { report: item })}
      >
        <View style={styles.reportRow}>
          {item.photos && item.photos.length > 0 && (
            <Image source={{ uri: item.photos[0] }} style={styles.reportImage} />
          )}
          <View style={styles.reportInfo}>
            <Text style={styles.plateText}>{item.licensePlate}</Text>
            <Text style={styles.violationType}>{item.violationLabel}</Text>
            <Text style={styles.dateText}>
              {formattedDate} at {formattedTime}
            </Text>
          </View>
          <View style={styles.reportRight}>
            <View
              style={[
                styles.statusBadge,
                { backgroundColor: STATUS_COLORS[item.status] + '20' },
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: STATUS_COLORS[item.status] },
                ]}
              />
              <Text
                style={[
                  styles.statusText,
                  { color: STATUS_COLORS[item.status] },
                ]}
              >
                {STATUS_LABELS[item.status]}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDelete(item.id)}
            >
              <Ionicons name="trash-outline" size={18} color="#E53935" />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (reports.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="document-text-outline" size={64} color="#ccc" />
        <Text style={styles.emptyTitle}>No Reports Yet</Text>
        <Text style={styles.emptyText}>
          Reports you submit will appear here so you can track their status.
        </Text>
        <TouchableOpacity
          style={styles.emptyButton}
          onPress={() => navigation.navigate('Report')}
        >
          <Text style={styles.emptyButtonText}>Report a Violation</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={reports}
        renderItem={renderReport}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    padding: 16,
  },
  reportCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  reportRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reportImage: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
  },
  reportInfo: {
    flex: 1,
  },
  plateText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
    letterSpacing: 1,
  },
  violationType: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  dateText: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  reportRight: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
  deleteButton: {
    padding: 4,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  emptyButton: {
    backgroundColor: '#1E88E5',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
