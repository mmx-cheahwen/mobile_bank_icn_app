import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Text, Alert, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { parse } from 'promptparse'
import { ENDPOINTS } from '../constants/endpoint';
import { REQUEST_BODY } from '../constants/reqBody';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Scanner'>;
  route: RouteProp<RootStackParamList, 'Scanner'>;
};

export default function ScannerScreen({ navigation, route }: Props) {
  const { country, type } = route.params;
  const [permission, requestPermission] = useCameraPermissions();
  const [loading, setLoading] = useState(false);
  const scanned = useRef(false);

  useEffect(() => {
    if (!permission?.granted) requestPermission();
  }, []);

  const handleScan = async ({ data }: { data: any }) => {
    if (scanned.current || loading) return;
    scanned.current = true;
    setLoading(true);

    const url = ENDPOINTS[country]?.[type];
    const body = REQUEST_BODY[country]?.[type]

    try {
        const decode = parse(data)
        const tag62Content = decode?.getTagValue ('62')
        const subTags = parse(tag62Content ?? '')
        const billRef = subTags?.getTagValue('01')

        if (country == 'Singapore') {
          body.txnInfo.customerReference = billRef
        } else if (country == 'Malaysia') {
          body.RequestBody.BankTransactionReference = billRef
        }

      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      
      navigation.replace('Result', { data: billRef });
    } catch (error) {
      Alert.alert('Error', 'Failed to call the endpoint. Please try again.', [
        { text: 'Retry', onPress: () => { scanned.current = false; setLoading(false); } },
      ]);
    }
  };

  if (!permission?.granted) {
    return (
      <View style={styles.centered}>
        <Text style={styles.message}>Camera permission is required to scan QR codes.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{country} — {type}</Text>
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={handleScan}
      />
      {loading && (
        <View style={styles.overlay}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.overlayText}>Submitting...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  message: { fontSize: 15, textAlign: 'center', color: '#111' },
  label: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
    textAlign: 'center',
    paddingVertical: 12,
    backgroundColor: '#000',
  },
  camera: { flex: 1 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  overlayText: { color: '#fff', fontSize: 15 },
});