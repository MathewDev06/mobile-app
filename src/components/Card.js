import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme } from 'react-native';
import { Colors } from '../utils/theme';

export const Card = ({ 
  title, 
  description, 
  onPress, 
  icon: Icon, 
  color = 'primary',
  children 
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  return (
    <TouchableOpacity 
      style={[
        styles.card, 
        { backgroundColor: isDark ? Colors.card.dark : Colors.card.light }
      ]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        {Icon && (
          <View style={[styles.iconContainer, { backgroundColor: color }]}>
            <Icon size={24} color="#fff" />
          </View>
        )}
        <View style={styles.textContainer}>
          {title && <Text style={[styles.title, { color: isDark ? Colors.text.dark : Colors.text.light }]}>{title}</Text>}
          {description && <Text style={[styles.description, { color: isDark ? Colors.muted.dark : Colors.muted.light }]}>{description}</Text>}
        </View>
      </View>
      {children}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
  },
});