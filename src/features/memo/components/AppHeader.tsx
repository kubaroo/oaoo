import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface AppHeaderProps {
  title: string;
  showBackButton?: boolean;
  backButtonText?: string;
  onBackPress?: () => void;
  onBack?: () => void; // 추가
  rightActions?: React.ReactNode;
  isDarkMode: boolean;
}

const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  showBackButton = false,
  backButtonText,
  onBackPress,
  onBack,
  rightActions,
  isDarkMode,
}) => {
  const handleBack = onBack || onBackPress;
  const shouldShowBack = showBackButton || !!onBack;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF',
          borderBottomColor: isDarkMode ? '#2C2C2E' : '#E5E5EA',
        },
      ]}
    >
      <View style={styles.leftSection}>
        {shouldShowBack && (
          <TouchableOpacity style={styles.backButton} onPress={handleBack}>
            <Text
              style={[
                styles.backArrow,
                { color: isDarkMode ? '#FFE55C' : '#FFE55C' },
              ]}
            >
              {'<'}
            </Text>
            {backButtonText && (
              <Text
                style={[
                  styles.backText,
                  { color: isDarkMode ? '#000000' : '#000000' },
                ]}
              >
                {backButtonText}
              </Text>
            )}
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.centerSection}>
        <Text
          style={[styles.title, { color: isDarkMode ? '#FFFFFF' : '#000000' }]}
        >
          {title}
        </Text>
      </View>

      <View style={styles.rightSection}>{rightActions}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E5EA',
  },
  leftSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  centerSection: {
    flex: 2,
    alignItems: 'center',
  },
  rightSection: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  backArrow: {
    fontSize: 18,
    fontWeight: '600',
    marginRight: 4,
  },
  backText: {
    fontSize: 17,
    fontWeight: '400',
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
  },
});

export default AppHeader;
