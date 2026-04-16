import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Result'>;
  route: RouteProp<RootStackParamList, 'Result'>;
};

export default function ResultScreen({ navigation, route }: Props) {
  const { data } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Reference ID</Text>
        <View style={styles.box}>
          <Text style={styles.json}>{JSON.stringify(data, null, 2)}</Text>
        </View>
      </ScrollView>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 24, gap: 16 },
  heading: { fontSize: 18, fontWeight: '500', color: '#111' },
  box: {
    backgroundColor: '#f4f4f4',
    borderRadius: 8,
    padding: 16,
  },
  json: { fontSize: 13, color: '#333', fontFamily: 'monospace' },
  button: {
    margin: 24,
    paddingVertical: 16,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
  },
  buttonText: { fontSize: 15, color: '#111' },
});