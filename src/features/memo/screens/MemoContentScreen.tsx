import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomSettings } from '../../../shared/types';
import { AppHeader, MemoEditor, MemoViewer, DeleteButton } from '../components';
import { apiClient } from '../../../shared/services/api';

interface Memo {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  isPinned: boolean;
  folderId: string;
}

interface MemoContentScreenProps {
  customSettings?: CustomSettings | null;
  selectedMemo: Memo;
  userId?: string;
  onBack: () => void;
  onMemoUpdate: (updatedMemo: Memo) => void;
  onMemoDelete: (memoId: string) => void;
}

const MemoContentScreen: React.FC<MemoContentScreenProps> = ({
  customSettings,
  selectedMemo,
  userId,
  onBack,
  onMemoUpdate,
  onMemoDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(selectedMemo.title);
  const [content, setContent] = useState(selectedMemo.content);
  const [isPinned, setIsPinned] = useState(selectedMemo.isPinned);

  const isDarkMode = customSettings?.isDarkMode || false;

  useEffect(() => {
    setTitle(selectedMemo.title);
    setContent(selectedMemo.content);
    setIsPinned(selectedMemo.isPinned);
  }, [selectedMemo]);

  const handleSave = async () => {
    try {
      const response = await apiClient.updateMemo(
        userId!,
        selectedMemo.id,
        title,
        content,
        isPinned
      );

      if (response.success && response.memo) {
        onMemoUpdate(response.memo);
        setIsEditing(false);
        Alert.alert('성공', '메모가 저장되었습니다.');
      }
    } catch (error) {
      console.error('메모 저장 오류:', error);
      Alert.alert('오류', '메모 저장 중 오류가 발생했습니다.');
    }
  };

  const handleDelete = () => {
    Alert.alert('메모 삭제', '이 메모를 삭제하시겠습니까?', [
      { text: '취소', style: 'cancel' },
      {
        text: '삭제',
        style: 'destructive',
        onPress: async () => {
          try {
            const response = await apiClient.deleteMemo(
              userId!,
              selectedMemo.id
            );
            if (response.success) {
              onMemoDelete(selectedMemo.id);
              onBack();
            }
          } catch (error) {
            console.error('메모 삭제 오류:', error);
            Alert.alert('오류', '메모 삭제 중 오류가 발생했습니다.');
          }
        },
      },
    ]);
  };

  const handleTogglePin = async () => {
    const newPinnedState = !isPinned;
    setIsPinned(newPinnedState);

    try {
      const response = await apiClient.updateMemo(
        userId!,
        selectedMemo.id,
        title,
        content,
        newPinnedState
      );

      if (response.success && response.memo) {
        onMemoUpdate(response.memo);
      }
    } catch (error) {
      console.error('고정 토글 오류:', error);
      setIsPinned(!newPinnedState); // 실패 시 원래 상태로 복원
      Alert.alert('오류', '메모 고정 중 오류가 발생했습니다.');
    }
  };

  const menuButton = (
    <View style={styles.rightActions}>
      <TouchableOpacity style={styles.actionButton} onPress={handleTogglePin}>
        <Text
          style={[
            styles.actionIcon,
            { color: isDarkMode ? '#FFE55C' : '#FFE55C' },
          ]}
        >
          {isPinned ? '📌' : '📍'}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => setIsEditing(!isEditing)}
      >
        <Text
          style={[
            styles.actionText,
            { color: isDarkMode ? '#FFE55C' : '#FFE55C' },
          ]}
        >
          {isEditing ? '완료' : '편집'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#FFFFFF' : '#FFFFFF' },
      ]}
    >
      <AppHeader
        title=""
        showBackButton={true}
        backButtonText="메모"
        onBackPress={onBack}
        rightActions={menuButton}
        isDarkMode={isDarkMode}
      />

      <ScrollView style={styles.content}>
        {isEditing ? (
          <MemoEditor
            title={title}
            content={content}
            onTitleChange={setTitle}
            onContentChange={setContent}
            isDarkMode={isDarkMode}
          />
        ) : (
          <MemoViewer memo={{ title, content }} isDarkMode={isDarkMode} />
        )}

        {isEditing && (
          <DeleteButton onPress={handleDelete} isDarkMode={isDarkMode} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionButton: {
    padding: 4,
  },
  actionIcon: {
    fontSize: 18,
  },
  actionText: {
    fontSize: 17,
    fontWeight: '600',
  },
});

export default MemoContentScreen;
