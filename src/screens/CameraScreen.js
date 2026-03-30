import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
  Platform,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';

export default function CameraScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [photos, setPhotos] = useState([]);
  const [location, setLocation] = useState(null);
  const [facing, setFacing] = useState('back');
  const cameraRef = useRef(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc);
      }
    })();
  }, []);

  const takePicture = async () => {
    if (cameraRef.current && photos.length < 4) {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.7,
        base64: false,
      });
      setPhotos([...photos, photo.uri]);

      // Refresh location on each photo
      try {
        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc);
      } catch (e) {
        // Location might not be available
      }
    } else if (photos.length >= 4) {
      Alert.alert('Maximum Photos', 'You can attach up to 4 photos per report.');
    }
  };

  const pickImage = async () => {
    if (photos.length >= 4) {
      Alert.alert('Maximum Photos', 'You can attach up to 4 photos per report.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });

    if (!result.canceled) {
      setPhotos([...photos, result.assets[0].uri]);
    }
  };

  const removePhoto = (index) => {
    setPhotos(photos.filter((_, i) => i !== index));
  };

  const proceedToForm = () => {
    if (photos.length === 0) {
      Alert.alert(
        'Photo Required',
        'Please take at least one photo of the violation before proceeding.'
      );
      return;
    }
    navigation.navigate('ReportForm', { photos, location });
  };

  if (!permission) {
    return (
      <View style={styles.centered}>
        <Text>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Ionicons name="camera-outline" size={64} color="#999" />
        <Text style={styles.permissionTitle}>Camera Access Needed</Text>
        <Text style={styles.permissionText}>
          We need camera access to photograph parking violations.
        </Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Grant Permission</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.galleryButton} onPress={pickImage}>
          <Ionicons name="images-outline" size={20} color="#1E88E5" />
          <Text style={styles.galleryButtonText}>Pick from Gallery Instead</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Camera View */}
      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing={facing}
        >
          {/* Camera overlay guide */}
          <View style={styles.overlay}>
            <View style={styles.guideBox}>
              <Text style={styles.guideText}>
                {photos.length === 0
                  ? 'Aim at the LICENSE PLATE'
                  : photos.length === 1
                  ? 'Now capture the FULL VEHICLE'
                  : 'Add more photos if needed'}
              </Text>
            </View>
          </View>
        </CameraView>
      </View>

      {/* Photo thumbnails */}
      {photos.length > 0 && (
        <View style={styles.thumbnailRow}>
          {photos.map((uri, index) => (
            <View key={index} style={styles.thumbnailWrapper}>
              <Image source={{ uri }} style={styles.thumbnail} />
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removePhoto(index)}
              >
                <Ionicons name="close-circle" size={22} color="#E53935" />
              </TouchableOpacity>
              {index === 0 && (
                <View style={styles.plateLabel}>
                  <Text style={styles.plateLabelText}>Plate</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      )}

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton} onPress={pickImage}>
          <Ionicons name="images" size={28} color="#fff" />
          <Text style={styles.controlLabel}>Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
          <View style={styles.captureInner} />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.controlButton,
            photos.length === 0 && styles.controlDisabled,
          ]}
          onPress={proceedToForm}
          disabled={photos.length === 0}
        >
          <Ionicons
            name="arrow-forward-circle"
            size={28}
            color={photos.length > 0 ? '#fff' : '#666'}
          />
          <Text
            style={[
              styles.controlLabel,
              photos.length === 0 && { color: '#666' },
            ]}
          >
            Next
          </Text>
        </TouchableOpacity>
      </View>

      {/* Photo counter */}
      <View style={styles.counterBar}>
        <Text style={styles.counterText}>
          {photos.length}/4 photos taken
        </Text>
        {location && (
          <View style={styles.locationBadge}>
            <Ionicons name="location" size={14} color="#4CAF50" />
            <Text style={styles.locationText}>GPS captured</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: 40,
  },
  permissionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  permissionText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  permissionButton: {
    backgroundColor: '#1E88E5',
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 8,
  },
  permissionButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  galleryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    padding: 10,
  },
  galleryButtonText: {
    color: '#1E88E5',
    fontSize: 14,
    marginLeft: 6,
  },
  cameraContainer: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  guideBox: {
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.6)',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingHorizontal: 40,
    paddingVertical: 60,
    alignItems: 'center',
  },
  guideText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  thumbnailRow: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  thumbnailWrapper: {
    marginHorizontal: 4,
    position: 'relative',
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#fff',
  },
  removeButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#fff',
    borderRadius: 11,
  },
  plateLabel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(30,136,229,0.8)',
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    paddingVertical: 1,
    alignItems: 'center',
  },
  plateLabelText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: 'bold',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: 'rgba(0,0,0,0.9)',
  },
  controlButton: {
    alignItems: 'center',
    padding: 10,
  },
  controlDisabled: {
    opacity: 0.5,
  },
  controlLabel: {
    color: '#fff',
    fontSize: 12,
    marginTop: 4,
  },
  captureButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#E53935',
  },
  counterBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#111',
  },
  counterText: {
    color: '#ccc',
    fontSize: 13,
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    color: '#4CAF50',
    fontSize: 12,
    marginLeft: 4,
  },
});
