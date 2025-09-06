import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  useColorScheme,
  SafeAreaView,
  TouchableOpacity
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';
import { WhatsAppFloat } from '../components/WhatsAppFloat';
import { Colors } from '../utils/theme';

const SecondaryScreen = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const secondaryClasses = [
    {
      title: "Senior 1",
      description: "First year of secondary education",
      icon: (props) => <Ionicons name="school" {...props} />,
      color: "#8b5cf6", // Purple color
    },
    {
      title: "Senior 2",
      description: "Building on core subject knowledge",
      icon: (props) => <Ionicons name="school" {...props} />,
      color: "#8b5cf6", // Purple color
    },
    {
      title: "Senior 3",
      description: "Preparing for O-Level foundation",
      icon: (props) => <Ionicons name="school" {...props} />,
      color: "#8b5cf6", // Purple color
    },
    {
      title: "Senior 4",
      description: "O-Level examination preparation",
      icon: (props) => <Ionicons name="school" {...props} />,
      color: "#8b5cf6", // Purple color
    },
    {
      title: "Senior 5",
      description: "First year of A-Level studies",
      icon: (props) => <Ionicons name="school" {...props} />,
      color: "#8b5cf6", // Purple color
    },
    {
      title: "Senior 6",
      description: "A-Level examination preparation",
      icon: (props) => <Ionicons name="school" {...props} />,
      color: "#8b5cf6", // Purple color
    },
  ];

  const subjects = [
    {
      title: "Mathematics",
      icon: (props) => <Ionicons name="calculator" {...props} />,
    },
    {
      title: "English",
      icon: (props) => <Ionicons name="text" {...props} />,
    },
    {
      title: "Physics",
      icon: (props) => <Ionicons name="flash" {...props} />,
    },
    {
      title: "Chemistry",
      icon: (props) => <Ionicons name="flask" {...props} />,
    },
    {
      title: "Biology",
      icon: (props) => <Ionicons name="leaf" {...props} />,
    },
    {
      title: "Geography",
      icon: (props) => <Ionicons name="earth" {...props} />,
    },
    {
      title: "History",
      icon: (props) => <Ionicons name="time" {...props} />,
    },
    {
      title: "Literature",
      icon: (props) => <Ionicons name="book" {...props} />,
    },
  ];

  const examTypes = [
    {
      title: "O-Level",
      description: "Uganda Certificate of Education (UCE)",
      icon: (props) => <Ionicons name="document-text" {...props} />,
      color: "#8b5cf6", // Purple color
    },
    {
      title: "A-Level",
      description: "Uganda Advanced Certificate of Education (UACE)",
      icon: (props) => <Ionicons name="ribbon" {...props} />,
      color: "#8b5cf6", // Purple color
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
              name="school" 
              size={48} 
              color="#8b5cf6" // Purple color
            />
          </View>
          
          <Text style={[
            styles.heroTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Secondary Education
          </Text>
          
          <Text style={[
            styles.heroDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            Access comprehensive learning materials for Senior 1 through Senior 6. Our resources follow the national curriculum and are designed to help students excel in their O-Level and A-Level examinations.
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
            {secondaryClasses.map((classLevel, index) => (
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
        
        {/* Subjects Section */}
        <View style={[
          styles.section, 
          styles.subjectsSection,
          { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }
        ]}>
          <Text style={[
            styles.sectionTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Subjects
          </Text>
          
          <Text style={[
            styles.sectionDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            Explore resources by subject area
          </Text>
          
          <View style={styles.subjectsGrid}>
            {subjects.map((subject, index) => (
              <TouchableOpacity 
                key={index} 
                style={[
                  styles.subjectCard,
                  { backgroundColor: isDark ? Colors.card.dark : Colors.card.light }
                ]}
                activeOpacity={0.7}
                onPress={() => {}}
              >
                <View style={styles.subjectIconContainer}>
                  {subject.icon({ size: 24, color: "#8b5cf6" })}
                </View>
                <Text style={[
                  styles.subjectTitle, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  {subject.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {/* Exam Types Section */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Examination Resources
          </Text>
          
          <View style={styles.cardsContainer}>
            {examTypes.map((examType, index) => (
              <Card
                key={index}
                title={examType.title}
                description={examType.description}
                icon={examType.icon}
                color={examType.color}
                onPress={() => {}}
              >
                <Button
                  title="Access Resources"
                  onPress={() => {}}
                  style={styles.cardButton}
                  fullWidth
                />
              </Card>
            ))}
          </View>
        </View>
        
        {/* Study Tips Section */}
        <View style={styles.section}>
          <View style={[
            styles.tipsCard,
            { backgroundColor: isDark ? Colors.card.dark : Colors.card.light }
          ]}>
            <Text style={[
              styles.tipsTitle, 
              { color: isDark ? Colors.text.dark : Colors.text.light }
            ]}>
              Study Tips for Success
            </Text>
            
            <Text style={[
              styles.tipsDescription, 
              { color: isDark ? Colors.muted.dark : Colors.muted.light }
            ]}>
              Effective strategies for secondary education:
            </Text>
            
            <View style={styles.tipsList}>
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color="#8b5cf6" style={styles.tipIcon} />
                <Text style={[
                  styles.tipText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Create a consistent study schedule
                </Text>
              </View>
              
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color="#8b5cf6" style={styles.tipIcon} />
                <Text style={[
                  styles.tipText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Practice with past examination papers
                </Text>
              </View>
              
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color="#8b5cf6" style={styles.tipIcon} />
                <Text style={[
                  styles.tipText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Form study groups for collaborative learning
                </Text>
              </View>
              
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color="#8b5cf6" style={styles.tipIcon} />
                <Text style={[
                  styles.tipText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Take regular breaks to maintain focus
                </Text>
              </View>
              
              <View style={styles.tipItem}>
                <Ionicons name="checkmark-circle" size={20} color="#8b5cf6" style={styles.tipIcon} />
                <Text style={[
                  styles.tipText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Use active recall techniques instead of passive reading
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
    backgroundColor: 'rgba(139, 92, 246, 0.1)', // Purple background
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
  subjectsSection: {
    paddingTop: 30,
    paddingBottom: 30,
  },
  subjectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  subjectCard: {
    width: '31%',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  subjectIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(139, 92, 246, 0.1)', // Purple background
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  subjectTitle: {
    fontSize: 14,
    fontWeight: '600',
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

export default SecondaryScreen;