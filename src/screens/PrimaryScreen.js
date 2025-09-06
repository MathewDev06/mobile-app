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

const PrimaryScreen = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const primaryClasses = [
    {
      title: "Primary 1",
      description: "Foundation year of primary education",
      icon: (props) => <Ionicons name="book" {...props} />,
      color: "#3b82f6", // Blue color
    },
    {
      title: "Primary 2",
      description: "Building on basic literacy and numeracy",
      icon: (props) => <Ionicons name="book" {...props} />,
      color: "#10b981", // Green color
    },
    {
      title: "Primary 3",
      description: "Expanding knowledge and skills",
      icon: (props) => <Ionicons name="book" {...props} />,
      color: "#f59e0b", // Amber color
    },
    {
      title: "Primary 4",
      description: "Developing critical thinking skills",
      icon: (props) => <Ionicons name="book" {...props} />,
      color: "#8b5cf6", // Purple color
    },
    {
      title: "Primary 5",
      description: "Preparing for upper primary challenges",
      icon: (props) => <Ionicons name="book" {...props} />,
      color: "#ec4899", // Pink color
    },
    {
      title: "Primary 6",
      description: "Advanced concepts and exam preparation",
      icon: (props) => <Ionicons name="book" {...props} />,
      color: "#ef4444", // Red color
    },
    {
      title: "Primary 7",
      description: "Final year and national exam preparation",
      icon: (props) => <Ionicons name="book" {...props} />,
      color: "#f97316", // Orange color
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
      title: "Science",
      icon: (props) => <Ionicons name="flask" {...props} />,
    },
    {
      title: "Social Studies",
      icon: (props) => <Ionicons name="earth" {...props} />,
    },
    {
      title: "Religious Education",
      icon: (props) => <Ionicons name="book" {...props} />,
    },
    {
      title: "Local Language",
      icon: (props) => <Ionicons name="chatbubbles" {...props} />,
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
              name="book" 
              size={48} 
              color={Colors.secondary} 
            />
          </View>
          
          <Text style={[
            styles.heroTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Primary Education
          </Text>
          
          <Text style={[
            styles.heroDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            Access comprehensive learning materials for Primary 1 through Primary 7. Our resources follow the national curriculum and are designed to help students excel in their studies and prepare for national examinations.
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
            {primaryClasses.map((classLevel, index) => (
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
                  {subject.icon({ size: 24, color: Colors.secondary })}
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
        
        {/* Exam Preparation Section */}
        <View style={styles.section}>
          <View style={[
            styles.examCard,
            { backgroundColor: isDark ? Colors.card.dark : Colors.card.light }
          ]}>
            <Text style={[
              styles.examTitle, 
              { color: isDark ? Colors.text.dark : Colors.text.light }
            ]}>
              Primary Leaving Examination (PLE) Preparation
            </Text>
            
            <Text style={[
              styles.examDescription, 
              { color: isDark ? Colors.muted.dark : Colors.muted.light }
            ]}>
              Comprehensive resources to help Primary 7 students prepare for their national examinations:
            </Text>
            
            <View style={styles.examResourcesList}>
              <View style={styles.examResourceItem}>
                <Ionicons name="document-text" size={20} color={Colors.secondary} style={styles.examIcon} />
                <Text style={[
                  styles.examResourceText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Past Papers with Answers
                </Text>
              </View>
              
              <View style={styles.examResourceItem}>
                <Ionicons name="help-circle" size={20} color={Colors.secondary} style={styles.examIcon} />
                <Text style={[
                  styles.examResourceText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Practice Questions
                </Text>
              </View>
              
              <View style={styles.examResourceItem}>
                <Ionicons name="time" size={20} color={Colors.secondary} style={styles.examIcon} />
                <Text style={[
                  styles.examResourceText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Timed Mock Exams
                </Text>
              </View>
              
              <View style={styles.examResourceItem}>
                <Ionicons name="bulb" size={20} color={Colors.secondary} style={styles.examIcon} />
                <Text style={[
                  styles.examResourceText, 
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Study Tips and Strategies
                </Text>
              </View>
            </View>
            
            <Button
              title="Access PLE Resources"
              variant="secondary"
              onPress={() => {}}
              style={styles.examButton}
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
    paddingTop: 30,
    paddingBottom: 30,
  },
  heroIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(16, 185, 129, 0.1)', // Green background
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
    backgroundColor: 'rgba(16, 185, 129, 0.1)', // Green background
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  subjectTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  examCard: {
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  examTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  examDescription: {
    fontSize: 16,
    marginBottom: 16,
  },
  examResourcesList: {
    width: '100%',
    marginBottom: 20,
  },
  examResourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  examIcon: {
    marginRight: 10,
  },
  examResourceText: {
    fontSize: 16,
    flex: 1,
  },
  examButton: {
    alignSelf: 'center',
  },
});

export default PrimaryScreen;