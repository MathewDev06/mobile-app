import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  useColorScheme,
  SafeAreaView,
  FlatList
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';
import { WhatsAppFloat } from '../components/WhatsAppFloat';
import { Colors } from '../utils/theme';

const NurseryScreen = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const nurseryClasses = [
    {
      title: "Baby Class",
      description: "Foundation learning for the youngest learners",
      icon: (props) => <Ionicons name="star" {...props} />,
      color: "#f59e0b", // Amber color
    },
    {
      title: "Middle Class",
      description: "Building on basic concepts and skills",
      icon: (props) => <Ionicons name="star-half" {...props} />,
      color: "#10b981", // Green color
    },
    {
      title: "Top Class",
      description: "Preparing for transition to primary education",
      icon: (props) => <Ionicons name="star-outline" {...props} />,
      color: "#3b82f6", // Blue color
    },
  ];

  const resourceTypes = [
    {
      title: "Lesson Notes",
      description: "Comprehensive teaching guides",
      icon: (props) => <Ionicons name="document-text" {...props} />,
    },
    {
      title: "Activity Sheets",
      description: "Interactive learning materials",
      icon: (props) => <Ionicons name="create" {...props} />,
    },
    {
      title: "Rhymes & Songs",
      description: "Fun learning through music",
      icon: (props) => <Ionicons name="musical-notes" {...props} />,
    },
    {
      title: "Coloring Pages",
      description: "Creative development activities",
      icon: (props) => <Ionicons name="color-palette" {...props} />,
    },
  ];

  return (
    <SafeAreaView style={[
      styles.container, 
      { backgroundColor: isDark ? Colors.background.dark : Colors.background.light }
    ]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.heroIconContainer}>
            <Ionicons 
              name="people" 
              size={48} 
              color={Colors.primary} 
            />
          </View>
          
          <Text style={[
            styles.heroTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Nursery Education
          </Text>
          
          <Text style={[
            styles.heroDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            Access comprehensive learning materials for Baby Class, Middle Class, and Top Class. Our resources are designed to support early childhood development and prepare children for primary education.
          </Text>
        </View>
        
        {/* Class Levels Section */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Choose a Class Level
          </Text>
          
          <View style={styles.cardsContainer}>
            {nurseryClasses.map((classLevel, index) => (
              <Card
                key={index}
                title={classLevel.title}
                description={classLevel.description}
                icon={classLevel.icon}
                color={classLevel.color}
                onPress={() => {}}
              >
                <Button
                  title="View Resources"
                  onPress={() => {}}
                  style={styles.cardButton}
                  fullWidth
                />
              </Card>
            ))}
          </View>
        </View>
        
        {/* Resource Types Section */}
        <View style={[
          styles.section, 
          styles.resourcesSection,
          { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }
        ]}>
          <Text style={[
            styles.sectionTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Resource Types
          </Text>
          
          <Text style={[
            styles.sectionDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            Explore different types of learning materials
          </Text>
          
          <View style={styles.resourcesGrid}>
            {resourceTypes.map((resource, index) => (
              <View key={index} style={[
                styles.resourceCard,
                { backgroundColor: isDark ? Colors.card.dark : Colors.card.light }
              ]}>
                <View style={styles.resourceIconContainer}>
                  {resource.icon({ size: 24, color: Colors.primary })}
                </View>
                <Text style={[
                  styles.resourceTitle, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  {resource.title}
                </Text>
                <Text style={[
                  styles.resourceDescription, 
                  { color: isDark ? Colors.muted.dark : Colors.muted.light }
                ]}>
                  {resource.description}
                </Text>
              </View>
            ))}
          </View>
        </View>
        
        {/* Teaching Tips Section */}
        <View style={styles.section}>
          <View style={[
            styles.tipsCard,
            { backgroundColor: isDark ? Colors.card.dark : Colors.card.light }
          ]}>
            <Text style={[
              styles.tipsTitle, 
              { color: isDark ? Colors.text.dark : Colors.text.light }
            ]}>
              Teaching Tips
            </Text>
            
            <Text style={[
              styles.tipsDescription, 
              { color: isDark ? Colors.muted.dark : Colors.muted.light }
            ]}>
              Effective strategies for nursery education:
            </Text>
            
            <View style={styles.tipsList}>
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.primary} style={styles.tipIcon} />
                <Text style={[
                  styles.tipText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Use play-based learning approaches
                </Text>
              </View>
              
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.primary} style={styles.tipIcon} />
                <Text style={[
                  styles.tipText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Incorporate music and movement
                </Text>
              </View>
              
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.primary} style={styles.tipIcon} />
                <Text style={[
                  styles.tipText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Create a print-rich environment
                </Text>
              </View>
              
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.primary} style={styles.tipIcon} />
                <Text style={[
                  styles.tipText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Focus on social-emotional development
                </Text>
              </View>
            </View>
          </View>
        </View>
        
        <Footer />
      </ScrollView>
      
      <WhatsAppFloat />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  heroSection: {
    padding: 20,
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 30,
  },
  heroIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
  },
  heroDescription: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  sectionDescription: {
    fontSize: 16,
    marginBottom: 20,
  },
  cardsContainer: {
    width: '100%',
  },
  cardButton: {
    marginTop: 12,
  },
  resourcesSection: {
    paddingTop: 30,
    paddingBottom: 30,
  },
  resourcesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  resourceCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  resourceIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  resourceDescription: {
    fontSize: 12,
    textAlign: 'center',
  },
  tipsCard: {
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tipsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  tipsDescription: {
    fontSize: 16,
    marginBottom: 16,
  },
  tipsList: {
    width: '100%',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipIcon: {
    marginRight: 10,
  },
  tipText: {
    fontSize: 16,
    flex: 1,
  },
});

export default NurseryScreen;