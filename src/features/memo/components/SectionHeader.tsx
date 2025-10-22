import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface SectionHeaderProps {
  title: string;
  isExpanded?: boolean;
  onToggle?: () => void;
  isDarkMode: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  isExpanded = true,
  onToggle,
  isDarkMode,
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onToggle}
      disabled={!onToggle}
    >
      <Text
        style={[styles.title, { color: isDarkMode ? '#000000' : '#000000' }]}
      >
        {title}
      </Text>
      {onToggle && (
        <Text
          style={[
            styles.expandIcon,
            { color: isDarkMode ? '#FFE55C' : '#FFE55C' },
          ]}
        >
          {isExpanded ? '▼' : '▶'}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E5EA',
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
  },
  expandIcon: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default SectionHeader;
