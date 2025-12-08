import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { HelloWave } from '@/components/hello-wave';

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      <View style={styles.topSection}>
        <Image
          source={require('../../assets/images/image2.png')}
          style={styles.topImage}
          resizeMode="contain"
        />
      </View>
      <View style={styles.bottomSection}>

        <View style={styles.headingRow}>
          <Text style={styles.headtext}>Welcome Guys!</Text>
          <HelloWave />
        </View>
        <Text style={styles.text}>
          Let’s start your journey and learn React Native step-by-step!
        </Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  topSection: {
    height: 500,
    backgroundColor: '#F2F7FF',
    borderBottomLeftRadius: 80,
    borderBottomRightRadius: 80,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    zIndex: 2,
  },

  topImage: {
    width: '100%',
    height: 350,
    marginTop: 30,
  },

  bottomSection: {
    flex: 1,
    backgroundColor: '#3A8DFF',
    marginTop: -80,
    paddingTop: 120,
    alignItems: 'center',
    paddingHorizontal: 25,
  },

  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8, // spacing between text & wave
  },

  headtext: {
    color: '#FFFFFF',
    fontSize: 40,
    textAlign: 'center',
    fontWeight: '800',
  },

  text: {
    color: '#FFFFFF',
    fontSize: 20,
    textAlign: 'center',
    marginTop: 20,
    paddingHorizontal: 15,
    lineHeight: 28,
  },

  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    marginTop: 30,
  },

  buttonText: {
    color: '#3A8DFF',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
