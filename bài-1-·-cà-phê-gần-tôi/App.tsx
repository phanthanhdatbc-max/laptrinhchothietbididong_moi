
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Cà phê gần tôi
      </Text>

      <Text style={styles.sub}>
        Xin chào React Native!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f7',
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
  },

  sub: {
    marginTop: 8,
    color: '#6e6e73',
  },
});