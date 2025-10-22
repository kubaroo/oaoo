import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface MemoViewerProps {
  memo: {
    title: string;
    content: string;
  };
  isDarkMode: boolean;
}

const MemoViewer: React.FC<MemoViewerProps> = ({ memo, isDarkMode }) => {
  return (
    <View style={styles.container}>
      <Text
        style={[styles.title, { color: isDarkMode ? '#000000' : '#000000' }]}
      >
        {memo.title}
      </Text>
      <Text
        style={[styles.content, { color: isDarkMode ? '#000000' : '#000000' }]}
      >
        {memo.content}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 16,
    lineHeight: 32,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
  },
});

export default MemoViewer;
