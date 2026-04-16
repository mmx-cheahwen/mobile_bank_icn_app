import { StyleSheet, View, TouchableOpacity, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const sections = [
  {
    country: 'Singapore',
    buttons: [
      { id: 1, label: 'Retail' },
      { id: 2, label: 'Customer' },
    ],
  },
  {
    country: 'Malaysia',
    buttons: [
      { id: 3, label: 'OCBC ICN' },
    ],
  },
];

export default function HomeScreen({ navigation }: Props) {
  const handlePress = (country: string, type: string) => {
    navigation.navigate('Scanner', { country, type });
  };

  return (
    <SafeAreaView style={styles.container}>
      {sections.map((section) => (
        <View key={section.country} style={styles.section}>
          <Text style={styles.header}>{section.country}</Text>
          <View style={styles.row}>
            {section.buttons.map((btn) => (
              <TouchableOpacity
                key={btn.id}
                style={styles.button}
                onPress={() => handlePress(section.country, btn.label)}
                activeOpacity={0.6}
              >
                <Text style={styles.buttonText}>{btn.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    gap: 24,
  },
  section: { width: 280 },
  header: { fontSize: 16, fontWeight: '500', marginBottom: 10, color: '#111' },
  row: { flexDirection: 'row', gap: 12 },
  button: {
    flex: 1,
    paddingVertical: 24,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { fontSize: 15, color: '#111' },
});