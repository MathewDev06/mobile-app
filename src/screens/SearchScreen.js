import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput,
  TouchableOpacity,
  FlatList,
  useColorScheme,
  SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Footer } from '../components/Footer';
import { WhatsAppFloat } from '../components/WhatsAppFloat';
import { Colors } from '../utils/theme';

const SearchScreen = () => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  
  // Sample data for demonstration
  const sampleResults = [
    {
      id: '1',
      title: 'Primary 4 Mathematics - Fractions',
      type: 'lesson_note',
      level: 'primary',
      subject: 'mathematics',
      description: 'Comprehensive notes on adding and subtracting fractions',
    },
    {
      id: '2',
      title: 'Senior 2 Biology - Cell Structure',
      type: 'lesson_note',
      level: 'secondary',
      subject: 'biology',
      description: 'Detailed notes on cell structure and function',
    },
    {
      id: '3',
      title: 'Primary 7 English - Past Paper 2022',
      type: 'past_paper',
      level: 'primary',
      subject: 'english',
      description: 'PLE English past paper with answers',
    },
    {
      id: '4',
      title: 'Nursery Top Class - Alphabet Activities',
      type: 'activity',
      level: 'nursery',
      subject: 'literacy',
      description: 'Fun activities for learning the alphabet',
    },
    {
      id: '5',
      title: 'Senior 4 Chemistry - Periodic Table',
      type: 'lesson_note',
      level: 'secondary',
      subject: 'chemistry',
      description: 'Notes on the periodic table and element properties',
    },
    {
      id: '6',
      title: 'Primary 5 Social Studies - Scheme of Work',
      type: 'scheme',
      level: 'primary',
      subject: 'social_studies',
      description: 'Term 1 scheme of work for Social Studies',
    },
  ];
  
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'lesson_note', label: 'Lesson Notes' },
    { id: 'past_paper', label: 'Past Papers' },
    { id: 'scheme', label: 'Schemes' },
    { id: 'activity', label: 'Activities' },
  ];
  
  const levelFilters = [
    { id: 'all', label: 'All Levels' },
    { id: 'nursery', label: 'Nursery' },
    { id: 'primary', label: 'Primary' },
    { id: 'secondary', label: 'Secondary' },
  ];
  
  const handleSearch = () => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      setSearchPerformed(false);
      return;
    }
    
    // Filter sample results based on search query
    const filteredResults = sampleResults.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    setSearchResults(filteredResults);
    setSearchPerformed(true);
  };
  
  const filterResults = (results) => {
    if (activeFilter === 'all') {
      return results;
    }
    
    return results.filter(item => item.type === activeFilter);
  };
  
  const renderSearchResult = ({ item }) => {
    // Determine icon based on resource type
    let icon;
    let iconColor;
    
    switch (item.type) {
      case 'lesson_note':
        icon = 'document-text';
        iconColor = Colors.primary;
        break;
      case 'past_paper':
        icon = 'newspaper';
        iconColor = '#f59e0b'; // Amber
        break;
      case 'scheme':
        icon = 'calendar';
        iconColor = '#10b981'; // Green
        break;
      case 'activity':
        icon = 'create';
        iconColor = '#8b5cf6'; // Purple
        break;
      default:
        icon = 'document';
        iconColor = Colors.primary;
    }
    
    // Determine badge color based on education level
    let badgeColor;
    let levelText;
    
    switch (item.level) {
      case 'nursery':
        badgeColor = '#3b82f6'; // Blue
        levelText = 'Nursery';
        break;
      case 'primary':
        badgeColor = '#10b981'; // Green
        levelText = 'Primary';
        break;
      case 'secondary':
        badgeColor = '#8b5cf6'; // Purple
        levelText = 'Secondary';
        break;
      default:
        badgeColor = Colors.primary;
        levelText = 'All Levels';
    }
    
    return (
      <TouchableOpacity 
        style={[
          styles.resultCard,
          { backgroundColor: isDark ? Colors.card.dark : Colors.card.light }
        ]}
        activeOpacity={0.7}
        onPress={() => {}}
      >
        <View style={styles.resultHeader}>
          <View style={[styles.resultIconContainer, { backgroundColor: `${iconColor}20` }]}>
            <Ionicons name={icon} size={24} color={iconColor} />
          </View>
          
          <View style={styles.resultTitleContainer}>
            <Text style={[
              styles.resultTitle,
              { color: isDark ? Colors.text.dark : Colors.text.light }
            ]}>
              {item.title}
            </Text>
            
            <View style={[styles.levelBadge, { backgroundColor: `${badgeColor}20` }]}>
              <Text style={[styles.levelBadgeText, { color: badgeColor }]}>
                {levelText}
              </Text>
            </View>
          </View>
        </View>
        
        <Text style={[
          styles.resultDescription,
          { color: isDark ? Colors.muted.dark : Colors.muted.light }
        ]}>
          {item.description}
        </Text>
        
        <View style={styles.resultFooter}>
          <TouchableOpacity 
            style={[
              styles.downloadButton,
              { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }
            ]}
            onPress={() => {}}
          >
            <Ionicons name="download-outline" size={18} color={isDark ? Colors.text.dark : Colors.text.light} />
            <Text style={[
              styles.downloadText,
              { color: isDark ? Colors.text.dark : Colors.text.light }
            ]}>
              Download
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[
              styles.previewButton,
              { backgroundColor: Colors.primary }
            ]}
            onPress={() => {}}
          >
            <Ionicons name="eye-outline" size={18} color="#fff" />
            <Text style={styles.previewText}>Preview</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={[
      styles.container, 
      { backgroundColor: isDark ? Colors.background.dark : Colors.background.light }
    ]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Search Header */}
        <View style={styles.searchHeader}>
          <Text style={[
            styles.searchTitle, 
            { color: isDark ? Colors.text.dark : Colors.text.light }
          ]}>
            Search Resources
          </Text>
          
          <Text style={[
            styles.searchDescription, 
            { color: isDark ? Colors.muted.dark : Colors.muted.light }
          ]}>
            Find lesson notes, past papers, schemes of work, and more
          </Text>
          
          <View style={[
            styles.searchInputContainer,
            { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }
          ]}>
            <Ionicons 
              name="search" 
              size={20} 
              color={isDark ? Colors.muted.dark : Colors.muted.light} 
              style={styles.searchIcon}
            />
            
            <TextInput
              style={[
                styles.searchInput,
                { color: isDark ? Colors.text.dark : Colors.text.light }
              ]}
              placeholder="Search by subject, class, or keyword..."
              placeholderTextColor={isDark ? Colors.muted.dark : Colors.muted.light}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
            />
            
            {searchQuery.length > 0 && (
              <TouchableOpacity 
                style={styles.clearButton}
                onPress={() => {
                  setSearchQuery('');
                  setSearchResults([]);
                  setSearchPerformed(false);
                }}
              >
                <Ionicons 
                  name="close-circle" 
                  size={20} 
                  color={isDark ? Colors.muted.dark : Colors.muted.light} 
                />
              </TouchableOpacity>
            )}
          </View>
          
          <TouchableOpacity 
            style={[
              styles.searchButton,
              { backgroundColor: Colors.primary }
            ]}
            onPress={handleSearch}
          >
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>
        
        {/* Filters */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.filtersContainer}
        >
          {filters.map(filter => (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles.filterButton,
                activeFilter === filter.id && styles.activeFilterButton,
                { 
                  backgroundColor: activeFilter === filter.id 
                    ? Colors.primary 
                    : isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' 
                }
              ]}
              onPress={() => setActiveFilter(filter.id)}
            >
              <Text style={[
                styles.filterText,
                activeFilter === filter.id && styles.activeFilterText,
                { 
                  color: activeFilter === filter.id 
                    ? '#fff' 
                    : isDark ? Colors.text.dark : Colors.text.light 
                }
              ]}>
                {filter.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        {/* Search Results */}
        <View style={styles.resultsContainer}>
          {searchPerformed && (
            <Text style={[
              styles.resultsCount, 
              { color: isDark ? Colors.muted.dark : Colors.muted.light }
            ]}>
              {filterResults(searchResults).length} results found
            </Text>
          )}
          
          {searchPerformed && filterResults(searchResults).length > 0 ? (
            <FlatList
              data={filterResults(searchResults)}
              renderItem={renderSearchResult}
              keyExtractor={item => item.id}
              scrollEnabled={false}
              contentContainerStyle={styles.resultsList}
            />
          ) : searchPerformed ? (
            <View style={styles.noResultsContainer}>
              <Ionicons 
                name="search-outline" 
                size={64} 
                color={isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'} 
              />
              <Text style={[
                styles.noResultsText, 
                { color: isDark ? Colors.muted.dark : Colors.muted.light }
              ]}>
                No results found for "{searchQuery}"
              </Text>
              <Text style={[
                styles.noResultsTips, 
                { color: isDark ? Colors.muted.dark : Colors.muted.light }
              ]}>
                Try different keywords or check your spelling
              </Text>
            </View>
          ) : (
            <View style={styles.startSearchContainer}>
              <Ionicons 
                name="document-text-outline" 
                size={64} 
                color={isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)'} 
              />
              <Text style={[
                styles.startSearchText, 
                { color: isDark ? Colors.muted.dark : Colors.muted.light }
              ]}>
                Search for educational resources
              </Text>
              <Text style={[
                styles.startSearchTips, 
                { color: isDark ? Colors.muted.dark : Colors.muted.light }
              ]}>
                Enter a subject, class level, or topic to begin
              </Text>
            </View>
          )}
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
  searchHeader: {
    padding: 20,
    paddingTop: 30,
  },
  searchTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  searchDescription: {
    fontSize: 16,
    marginBottom: 24,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: 16,
  },
  clearButton: {
    padding: 4,
  },
  searchButton: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  filtersContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    flexDirection: 'row',
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  activeFilterButton: {
    backgroundColor: Colors.primary,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#fff',
  },
  resultsContainer: {
    flex: 1,
    padding: 20,
    paddingTop: 0,
  },
  resultsCount: {
    fontSize: 14,
    marginBottom: 16,
  },
  resultsList: {
    paddingBottom: 20,
  },
  resultCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  resultHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  resultIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  resultTitleContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  levelBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  levelBadgeText: {
    fontSize: 12,
    fontWeight: '500',
  },
  resultDescription: {
    fontSize: 14,
    marginBottom: 16,
  },
  resultFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  downloadText: {
    fontSize: 14,
    marginLeft: 4,
  },
  previewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  previewText: {
    fontSize: 14,
    color: '#fff',
    marginLeft: 4,
  },
  noResultsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsTips: {
    fontSize: 14,
    textAlign: 'center',
  },
  startSearchContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  startSearchText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  startSearchTips: {
    fontSize: 14,
    textAlign: 'center',
  },
});

export default SearchScreen;