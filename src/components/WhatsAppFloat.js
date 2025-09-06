import React from 'react';
import { TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../utils/theme';

export const WhatsAppFloat = () => {
  const openWhatsApp = () => {
    Linking.openURL('https://whatsapp.com/channel/0029VbBL8z4C1Fu95tXngj3T');
  };
  
  return (
    <TouchableOpacity 
      style={styles.floatingButton} 
      onPress={openWhatsApp}
      activeOpacity={0.8}
    >
      <Ionicons name="logo-whatsapp" size={28} color="#ffffff" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#25D366', // WhatsApp green color
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
});