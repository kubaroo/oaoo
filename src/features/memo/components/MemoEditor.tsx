import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

interface MemoEditorProps {
  title: string;
  content: string;
  onTitleChange: (title: string) => void;
  onContentChange: (content: string) => void;
  isDarkMode: boolean;
}

const MemoEditor: React.FC<MemoEditorProps> = ({
  title,
  content,
  onTitleChange,
  onContentChange,
  isDarkMode,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={[
          styles.titleInput,
          { color: isDarkMode ? '#000000' : '#000000' },
        ]}
        placeholder="제목"
        placeholderTextColor={isDarkMode ? '#8E8E93' : '#8E8E93'}
        value={title}
        onChangeText={onTitleChange}
        multiline={false}
        autoFocus={true}
      />
      <TextInput
        style={[
          styles.contentInput,
          { color: isDarkMode ? '#000000' : '#000000' },
        ]}
        placeholder="메모를 입력하세요..."
        placeholderTextColor={isDarkMode ? '#8E8E93' : '#8E8E93'}
        value={content}
        onChangeText={onContentChange}
        multiline={true}
        textAlignVertical="top"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  titleInput: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 16,
    paddingVertical: 8,
  },
  contentInput: {
    fontSize: 16,
    lineHeight: 24,
    minHeight: 200,
    textAlignVertical: 'top',
  },
});

export default MemoEditor;
