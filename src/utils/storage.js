import AsyncStorage from '@react-native-async-storage/async-storage';

const REPORTS_KEY = '@spotguard_reports';

export async function saveReport(report) {
  const existing = await getReports();
  const updated = [report, ...existing];
  await AsyncStorage.setItem(REPORTS_KEY, JSON.stringify(updated));
  return updated;
}

export async function getReports() {
  const data = await AsyncStorage.getItem(REPORTS_KEY);
  return data ? JSON.parse(data) : [];
}

export async function deleteReport(id) {
  const existing = await getReports();
  const updated = existing.filter((r) => r.id !== id);
  await AsyncStorage.setItem(REPORTS_KEY, JSON.stringify(updated));
  return updated;
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
