import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface EmptyStateProps {
  title: string;
  subtitle?: string;
  buttonText?: string;
  onButtonPress?: () => void;
  isDarkMode: boolean;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  subtitle,
  buttonText,
  onButtonPress,
  isDarkMode,
}) => {
  return (
    <View style={styles.container}>
      <Text
        style={[styles.title, { color: isDarkMode ? '#8E8E93' : '#999999' }]}
      >
        {title}
      </Text>
      {subtitle && (
        <Text
          style={[
            styles.subtitle,
            { color: isDarkMode ? '#8E8E93' : '#999999' },
          ]}
        >
          {subtitle}
        </Text>
      )}
      {buttonText && onButtonPress && (
        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: isDarkMode ? '#FFE55C' : '#007AFF' },
          ]}
          onPress={onButtonPress}
        >
          <Text
            style={[
              styles.buttonText,
              { color: isDarkMode ? '#000000' : '#FFFFFF' },
            ]}
          >
            {buttonText}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  title: {
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 28,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  button: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default EmptyState;
