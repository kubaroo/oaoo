import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';

interface FolderItemProps {
  folder: {
    id: string;
    name: string;
    count: number;
    icon: string;
    type: string;
    backgroundColor?: string;
    textColor?: string;
  };
  isSelected?: boolean;
  onPress: () => void;
  onLongPress?: () => void;
  isDarkMode: boolean;
}

const FolderItem: React.FC<FolderItemProps> = ({
  folder,
  isSelected = false,
  onPress,
  onLongPress,
  isDarkMode,
}) => {
  // 다크모드가 아닐 때만 커스텀 색상 적용
  const backgroundColor =
    !isDarkMode && folder.backgroundColor
      ? folder.backgroundColor
      : isDarkMode
        ? '#2C2C2E'
        : '#FFFFFF';

  const textColor =
    !isDarkMode && folder.textColor
      ? folder.textColor
      : isDarkMode
        ? '#FFFFFF'
        : '#000000';

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor },
        isSelected && { backgroundColor: isDarkMode ? '#FFE55C' : '#E3F2FD' },
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{folder.icon}</Text>
      </View>
      <Text
        style={[
          styles.name,
          { color: textColor },
          isSelected && { color: isDarkMode ? '#000000' : '#1976D2' },
        ]}
      >
        {folder.name}
      </Text>
      <Text
        style={[
          styles.count,
          {
            color:
              !isDarkMode && folder.textColor
                ? folder.textColor
                : isDarkMode
                  ? '#8E8E93'
                  : '#999999',
          },
        ]}
      >
        {folder.count}
      </Text>
      <Text
        style={[
          styles.arrow,
          {
            color:
              !isDarkMode && folder.textColor
                ? folder.textColor
                : isDarkMode
                  ? '#8E8E93'
                  : '#999999',
          },
        ]}
      >
        {'>'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
  },
  iconContainer: {
    marginRight: 12,
    width: 24,
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
  },
  name: {
    flex: 1,
    fontSize: 17,
    fontWeight: '400',
  },
  count: {
    fontSize: 17,
    marginRight: 8,
  },
  arrow: {
    fontSize: 17,
    fontWeight: '400',
  },
});

export default FolderItem;
