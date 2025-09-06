import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../utils/theme';

export const Footer = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const openWhatsApp = () => {
    Linking.openURL('https://whatsapp.com/channel/0029VbBL8z4C1Fu95tXngj3T');
  };
  
  const currentYear = new Date().getFullYear();
  
  return (
    <View style={[
      styles.footer, 
      { backgroundColor: isDark ? Colors.card.dark : Colors.card.light }
    ]}>
      <View style={styles.socialLinks}>
        <TouchableOpacity style={styles.socialButton} onPress={openWhatsApp}>
          <Ionicons name="logo-whatsapp" size={24} color={Colors.primary} />
        </TouchableOpacity>
      </View>
      
      <Text style={[
        styles.copyright, 
        { color: isDark ? Colors.muted.dark : Colors.muted.light }
      ]}>
        © {currentYear} Learners Hub. All rights reserved.
      </Text>
      
      <Text style={[
        styles.slogan, 
        { color: isDark ? Colors.muted.dark : Colors.muted.light }
      ]}>
        "Educating the Nation"
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    padding: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  socialLinks: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  socialButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    marginHorizontal: 8,
  },
  copyright: {
    fontSize: 14,
    marginBottom: 8,
  },
  slogan: {
    fontSize: 14,
    fontStyle: 'italic',
  },
});