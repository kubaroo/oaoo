import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

interface MemoItemProps {
  memo: {
    id: string;
    title: string;
    content: string;
    updatedAt: string;
    isPinned?: boolean;
  };
  isSelected?: boolean;
  onPress: () => void;
  isDarkMode: boolean;
}

const MemoItem: React.FC<MemoItemProps> = ({
  memo,
  isSelected = false,
  onPress,
  isDarkMode,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      return '오늘';
    } else if (diffDays === 2) {
      return '어제';
    } else if (diffDays <= 7) {
      return `${diffDays - 1}일 전`;
    } else {
      return date.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#F8F8F8' : '#F8F8F8' },
      ]}
      onPress={onPress}
    >
      <Text
        style={[styles.title, { color: isDarkMode ? '#000000' : '#000000' }]}
        numberOfLines={1}
      >
        {memo.title}
      </Text>
      <Text
        style={[styles.date, { color: isDarkMode ? '#8E8E93' : '#8E8E93' }]}
      >
        {formatDate(memo.updatedAt)} {formatTime(memo.updatedAt)}
      </Text>
      {memo.content && (
        <Text
          style={[
            styles.content,
            { color: isDarkMode ? '#8E8E93' : '#8E8E93' },
          ]}
          numberOfLines={2}
        >
          {memo.content}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 16,
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    marginBottom: 2,
  },
  content: {
    fontSize: 14,
    lineHeight: 18,
  },
});

export default MemoItem;
