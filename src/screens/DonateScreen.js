import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Image,
  Linking,
  useColorScheme,
  SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../components/Button';
import { Footer } from '../components/Footer';
import { Colors } from '../utils/theme';

const DonateScreen = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const donationOptions = [
    {
      title: "Mobile Money",
      description: "Support us via MTN or Airtel Mobile Money",
      icon: "phone-portrait",
      action: () => {},
    },
    {
      title: "Bank Transfer",
      description: "Make a direct bank transfer to our account",
      icon: "card",
      action: () => {},
    },
    {
      title: "PayPal",
      description: "Donate securely via PayPal",
      icon: "logo-paypal",
      action: () => Linking.openURL('https://paypal.me/'),
    },
  ];
  
  const impactItems = [
    {
      title: "Resource Development",
      description: "Help us create more comprehensive educational materials",
      icon: "document-text",
    },
    {
      title: "Digital Access",
      description: "Support our efforts to make education accessible to all",
      icon: "laptop",
    },
    {
      title: "Teacher Training",
      description: "Contribute to training programs for educators",
      icon: "people",
    },
    {
      title: "Technology Integration",
      description: "Help us incorporate technology into learning",
      icon: "phone-portrait",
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
              name="heart" 
              size={48} 
              color="#ef4444" // Red color
            />
          </View>
          
          <Text style={[
            styles.heroTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Support Our Mission
          </Text>
          
          <Text style={[
            styles.heroDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            Your contribution helps us create more educational resources and make them accessible to students across the country. Together, we can improve education for all.
          </Text>
        </View>
        
        {/* Donation Options */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Ways to Donate
          </Text>
          
          <View style={styles.donationOptionsContainer}>
            {donationOptions.map((option, index) => (
              <TouchableOpacity 
                key={index}
                style={[
                  styles.donationCard,
                  { backgroundColor: isDark ? Colors.card.dark : Colors.card.light }
                ]}
                activeOpacity={0.7}
                onPress={option.action}
              >
                <View style={styles.donationIconContainer}>
                  <Ionicons name={option.icon} size={28} color={Colors.primary} />
                </View>
                
                <Text style={[
                  styles.donationTitle,
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  {option.title}
                </Text>
                
                <Text style={[
                  styles.donationDescription,
                  { color: isDark ? Colors.muted.dark : Colors.muted.light }
                ]}>
                  {option.description}
                </Text>
                
                <Button
                  title="Select"
                  size="small"
                  onPress={option.action}
                  style={styles.donationButton}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        {/* Impact Section */}
        <View style={[
          styles.section,
          styles.impactSection,
          { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)' }
        ]}>
          <Text style={[
            styles.sectionTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Your Impact
          </Text>
          
          <Text style={[
            styles.sectionDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            Here's how your donation makes a difference
          </Text>
          
          <View style={styles.impactGrid}>
            {impactItems.map((item, index) => (
              <View 
                key={index}
                style={[
                  styles.impactCard,
                  { backgroundColor: isDark ? Colors.card.dark : Colors.card.light }
                ]}
              >
                <View style={styles.impactIconContainer}>
                  <Ionicons name={item.icon} size={24} color={Colors.primary} />
                </View>
                
                <Text style={[
                  styles.impactTitle,
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  {item.title}
                </Text>
                
                <Text style={[
                  styles.impactDescription,
                  { color: isDark ? Colors.muted.dark : Colors.muted.light }
                ]}>
                  {item.description}
                </Text>
              </View>
            ))}
          </View>
        </View>
        
        {/* Testimonial Section */}
        <View style={styles.section}>
          <View style={[
            styles.testimonialCard,
            { backgroundColor: isDark ? Colors.card.dark : Colors.card.light }
          ]}>
            <Text style={[
              styles.testimonialQuote,
              { color: isDark ? Colors.text.dark : Colors.text.light }
            ]}>
              "The resources provided by Learners Hub have been invaluable for my students. The quality of materials and accessibility has made a significant difference in our classroom."
            </Text>
            
            <View style={styles.testimonialAuthor}>
              <View style={styles.testimonialAvatarContainer}>
                <Ionicons name="person-circle" size={40} color={Colors.primary} />
              </View>
              
              <View>
                <Text style={[
                  styles.testimonialName,
                  { color: isDark ? Colors.text.dark : Colors.text.light }
                ]}>
                  Sarah Namukasa
                </Text>
                
                <Text style={[
                  styles.testimonialRole,
                  { color: isDark ? Colors.muted.dark : Colors.muted.light }
                ]}>
                  Primary School Teacher, Kampala
                </Text>
              </View>
            </View>
          </View>
        </View>
        
        {/* Contact Section */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Contact Us
          </Text>
          
          <Text style={[
            styles.contactDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            For more information about donations or to discuss other ways to support our mission, please contact us:
          </Text>
          
          <View style={styles.contactInfoContainer}>
            <View style={styles.contactItem}>
              <Ionicons name="mail" size={20} color={Colors.primary} style={styles.contactIcon} />
              <Text style={[
                styles.contactText,
                { color: isDark ? Colors.text.dark : Colors.text.light }
              ]}>
                support@learnershub.org
              </Text>
            </View>
            
            <View style={styles.contactItem}>
              <Ionicons name="call" size={20} color={Colors.primary} style={styles.contactIcon} />
              <Text style={[
                styles.contactText,
                { color: isDark ? Colors.text.dark : Colors.text.light }
              ]}>
                +256 700 123 456
              </Text>
            </View>
            
            <View style={styles.contactItem}>
              <Ionicons name="logo-whatsapp" size={20} color={Colors.primary} style={styles.contactIcon} />
              <Text style={[
                styles.contactText,
                { color: isDark ? Colors.text.dark : Colors.text.light }
              ]}>
                WhatsApp: +256 700 123 456
              </Text>
            </View>
          </View>
        </View>
        
        <Footer />
      </ScrollView>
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
    backgroundColor: 'rgba(239, 68, 68, 0.1)', // Red background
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
  donationOptionsContainer: {
    width: '100%',
  },
  donationCard: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  donationIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(59, 130, 246, 0.1)', // Blue background
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  donationTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  donationDescription: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
  },
  donationButton: {
    minWidth: 120,
  },
  impactSection: {
    paddingTop: 30,
    paddingBottom: 30,
  },
  impactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  impactCard: {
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
  impactIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(59, 130, 246, 0.1)', // Blue background
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  impactTitle: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  impactDescription: {
    fontSize: 12,
    textAlign: 'center',
  },
  testimonialCard: {
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  testimonialQuote: {
    fontSize: 16,
    fontStyle: 'italic',
    marginBottom: 20,
    lineHeight: 24,
  },
  testimonialAuthor: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  testimonialAvatarContainer: {
    marginRight: 12,
  },
  testimonialName: {
    fontSize: 16,
    fontWeight: '600',
  },
  testimonialRole: {
    fontSize: 14,
  },
  contactDescription: {
    fontSize: 16,
    marginBottom: 20,
  },
  contactInfoContainer: {
    marginTop: 8,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactIcon: {
    marginRight: 12,
  },
  contactText: {
    fontSize: 16,
  },
});

export default DonateScreen;