import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  useColorScheme,
  SafeAreaView,
  useWindowDimensions
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';
import { WhatsAppFloat } from '../components/WhatsAppFloat';
import { Colors } from '../utils/theme';

const HomeScreen = () => {
  const navigation = useNavigation();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { width } = useWindowDimensions();
  
  const educationLevels = [
    {
      title: "Nursery Education",
      description: "Baby Class, Middle Class, Top Class",
      icon: (props) => <Ionicons name="people" {...props} />,
      route: "Nursery",
      color: Colors.primary,
    },
    {
      title: "Primary Education",
      description: "Primary 1 - Primary 7",
      icon: (props) => <Ionicons name="book" {...props} />,
      route: "Primary",
      color: Colors.secondary,
    },
    {
      title: "Secondary Education",
      description: "Senior 1 - Senior 6",
      icon: (props) => <Ionicons name="school" {...props} />,
      route: "Secondary",
      color: "#9333ea", // Purple color
    },
  ];

  const resources = [
    {
      title: "Lesson Notes",
      description: "Comprehensive notes for all subjects",
      icon: (props) => <Ionicons name="document-text" {...props} />,
      count: "0+",
    },
    {
      title: "Past Papers",
      description: "Previous examination papers",
      icon: (props) => <Ionicons name="search" {...props} />,
      count: "0+",
    },
    {
      title: "Schemes of Work",
      description: "Structured learning plans",
      icon: (props) => <Ionicons name="book" {...props} />,
      count: "0+",
    },
    {
      title: "Holiday Packages",
      description: "Vacation learning materials",
      icon: (props) => <Ionicons name="download" {...props} />,
      count: "0+",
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
          <View style={styles.logoContainer}>
            <Image
              source={require('../assets/images/logo.jpg')}
              style={styles.logo}
              resizeMode="cover"
            />
          </View>
          
          <Text style={[
            styles.heroTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            New Curriculum Notes
            <Text style={{ color: Colors.primary }}>{"\n"}(NLSC)</Text>
          </Text>
          
          <Text style={[
            styles.heroSlogan, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            "Educating the Nation"
          </Text>
          
          <Text style={[
            styles.heroDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            Access comprehensive study materials, lesson notes, past papers, and schemes of work for nursery, primary, and secondary education levels.
          </Text>
          
          <View style={styles.buttonGroup}>
            <Button
              title="Search Resources"
              icon={(props) => <Ionicons name="search" {...props} />}
              onPress={() => navigation.navigate('Search')}
              style={styles.primaryButton}
            />
            
            <Button
              title="Support Our Mission"
              variant="outline"
              onPress={() => navigation.navigate('Donate')}
              style={styles.secondaryButton}
            />
          </View>
        </View>
        
        {/* Education Levels Section */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Choose Your Education Level
          </Text>
          
          <Text style={[
            styles.sectionDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            Find resources tailored to your specific grade and curriculum needs
          </Text>
          
          <View style={styles.cardsContainer}>
            {educationLevels.map((level, index) => (
              <Card
                key={index}
                title={level.title}
                description={level.description}
                icon={level.icon}
                color={level.color}
                onPress={() => navigation.navigate(level.route)}
              >
                <Button
                  title="Explore Resources"
                  onPress={() => navigation.navigate(level.route)}
                  style={styles.cardButton}
                  fullWidth
                />
              </Card>
            ))}
          </View>
        </View>
        
        {/* Resources Overview Section */}
        <View style={[
          styles.section, 
          styles.resourcesSection,
          { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }
        ]}>
          <Text style={[
            styles.sectionTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Available Resources
          </Text>
          
          <Text style={[
            styles.sectionDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            Comprehensive study materials to support your learning journey
          </Text>
          
          <View style={styles.resourcesGrid}>
            {resources.map((resource, index) => (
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
                <Text style={[styles.resourceCount, { color: Colors.primary }]}>
                  {resource.count}
                </Text>
                <Text style={[
                  styles.resourceAvailable, 
                  { color: isDark ? Colors.muted.dark : Colors.muted.light }
                ]}>
                  Available
                </Text>
              </View>
            ))}
          </View>
        </View>
        
        {/* WhatsApp Channel CTA */}
        <View style={styles.section}>
          <View style={[
            styles.whatsappCard,
            { backgroundColor: Colors.primary }
          ]}>
            <Text style={styles.whatsappTitle}>
              Join Our WhatsApp Channel
            </Text>
            <Text style={styles.whatsappDescription}>
              Get instant updates on new resources, study tips, and educational content
            </Text>
            <Button
              title="Join Channel"
              variant="secondary"
              onPress={() => {
                Linking.openURL('https://whatsapp.com/channel/0029VbBL8z4C1Fu95tXngj3T');
              }}
              style={styles.whatsappButton}
            />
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
    paddingTop: 40,
    paddingBottom: 40,
  },
  logoContainer: {
    marginBottom: 20,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  heroSlogan: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 16,
  },
  heroDescription: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  buttonGroup: {
    flexDirection: 'column',
    width: '100%',
    paddingHorizontal: 20,
  },
  primaryButton: {
    marginBottom: 12,
  },
  secondaryButton: {
    marginBottom: 12,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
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
    marginBottom: 8,
  },
  resourceCount: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  resourceAvailable: {
    fontSize: 12,
  },
  whatsappCard: {
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  whatsappTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 12,
  },
  whatsappDescription: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 20,
  },
  whatsappButton: {
    minWidth: 150,
  },
});

export default HomeScreen;