import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  isDarkMode: boolean;
  showMic?: boolean;
  showExpand?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = '검색',
  isDarkMode,
  showMic = true,
  showExpand = true,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: isDarkMode ? '#F8F8F8' : '#F8F8F8',
            color: isDarkMode ? '#000000' : '#000000',
          },
        ]}
        placeholder={placeholder}
        placeholderTextColor={isDarkMode ? '#8E8E93' : '#8E8E93'}
        value={value}
        onChangeText={onChangeText}
      />
      {showMic && (
        <TouchableOpacity style={styles.micButton}>
          <Text
            style={[
              styles.micIcon,
              { color: isDarkMode ? '#FFE55C' : '#FFE55C' },
            ]}
          >
            🎤
          </Text>
        </TouchableOpacity>
      )}
      {showExpand && (
        <TouchableOpacity style={styles.expandButton}>
          <Text
            style={[
              styles.expandIcon,
              { color: isDarkMode ? '#FFE55C' : '#FFE55C' },
            ]}
          >
            ▼
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E5EA',
  },
  input: {
    height: 36,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 16,
    marginRight: 8,
  },
  micButton: {
    position: 'absolute',
    right: 40,
    top: 18,
    padding: 4,
  },
  micIcon: {
    fontSize: 16,
  },
  expandButton: {
    position: 'absolute',
    right: 16,
    top: 18,
    padding: 4,
  },
  expandIcon: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default SearchBar;
