import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
     <View style={styles.titlestyle}>
      <Text style={styles.title}>Notes</Text>
      <Text style={styles.title}>App</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#203a43',
  },
  titlestyle:{
    height: 120,
    width: 120,
    borderWidth:2,
    borderColor: '#ffffff',
    justifyContent:'center',
    alignItems: 'center',
    borderRadius: 60,
    backgroundColor: '#2c5364',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
});

export default SplashScreen;
