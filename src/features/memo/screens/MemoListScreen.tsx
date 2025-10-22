import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomSettings } from '../../../shared/types';
import { AppHeader, MemoItem, SearchBar, EmptyState } from '../components';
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

interface Folder {
  id: string;
  name: string;
  count: number;
  icon: string;
  type: string;
}

interface MemoListScreenProps {
  customSettings?: CustomSettings | null;
  selectedFolder: Folder;
  userId?: string;
  onBack: () => void;
  onMemoSelect: (memo: Memo) => void;
}

const MemoListScreen: React.FC<MemoListScreenProps> = ({
  customSettings,
  selectedFolder,
  userId,
  onBack,
  onMemoSelect,
}) => {
  const [searchText, setSearchText] = useState('');
  const [memos, setMemos] = useState<Memo[]>([]);
  const [loading, setLoading] = useState(true);

  const isDarkMode = customSettings?.isDarkMode || false;

  useEffect(() => {
    if (userId && selectedFolder) {
      loadMemos();
    }
  }, [userId, selectedFolder]);

  const loadMemos = async () => {
    try {
      setLoading(true);
      const response = await apiClient.getFolderMemos(
        userId!,
        selectedFolder.id
      );
      if (response.success && response.memos) {
        setMemos(response.memos);
      }
    } catch (error) {
      console.error('메모 로드 오류:', error);
      Alert.alert('오류', '메모를 불러오는 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  // 검색 필터링
  const filteredMemos = searchText.trim()
    ? memos.filter(
        (memo) =>
          memo.title.toLowerCase().includes(searchText.toLowerCase()) ||
          memo.content.toLowerCase().includes(searchText.toLowerCase())
      )
    : memos;

  // 고정된 메모와 일반 메모 분리
  const pinnedMemos = filteredMemos.filter((memo) => memo.isPinned);
  const regularMemos = filteredMemos.filter((memo) => !memo.isPinned);

  const handleMemoPress = (memo: Memo) => {
    onMemoSelect(memo);
  };

  const handleNewMemo = async () => {
    try {
      const response = await apiClient.createMemo(
        userId!,
        selectedFolder.id,
        '새로운 메모',
        ''
      );

      if (response.success && response.memo) {
        setMemos([response.memo, ...memos]);
        onMemoSelect(response.memo);
      }
    } catch (error) {
      console.error('메모 생성 오류:', error);
      Alert.alert('오류', '메모 생성 중 오류가 발생했습니다.');
    }
  };

  const renderMemoItem = ({ item }: { item: Memo }) => (
    <MemoItem
      memo={item}
      onPress={() => handleMemoPress(item)}
      isDarkMode={isDarkMode}
    />
  );

  const renderSection = (title: string, memoList: Memo[]) => {
    if (memoList.length === 0) return null;

    return (
      <View style={styles.section}>
        <Text
          style={[
            styles.sectionTitle,
            { color: isDarkMode ? '#000000' : '#000000' },
          ]}
        >
          {title}
        </Text>
        <FlatList
          data={memoList}
          keyExtractor={(item) => item.id}
          renderItem={renderMemoItem}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
        />
      </View>
    );
  };

  const menuButton = (
    <TouchableOpacity style={styles.menuButton}>
      <Text
        style={[styles.menuIcon, { color: isDarkMode ? '#FFE55C' : '#FFE55C' }]}
      >
        ⋯
      </Text>
    </TouchableOpacity>
  );

  const newMemoButton = (
    <TouchableOpacity style={styles.newMemoButton} onPress={handleNewMemo}>
      <Text
        style={[
          styles.newMemoIcon,
          { color: isDarkMode ? '#FFE55C' : '#FFE55C' },
        ]}
      >
        ✏️
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#F2F2F7' : '#F2F2F7' },
      ]}
    >
      <AppHeader
        title={selectedFolder.name}
        showBackButton={true}
        backButtonText="폴더"
        onBackPress={onBack}
        rightActions={menuButton}
        isDarkMode={isDarkMode}
      />

      <SearchBar
        value={searchText}
        onChangeText={setSearchText}
        isDarkMode={isDarkMode}
      />

      <View style={styles.content}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text
              style={[
                styles.loadingText,
                { color: isDarkMode ? '#000000' : '#000000' },
              ]}
            >
              로딩 중...
            </Text>
          </View>
        ) : memos.length === 0 ? (
          <EmptyState
            title="메모가 없습니다."
            subtitle="새 메모를 작성해보세요."
            buttonText="새 메모 작성"
            onButtonPress={handleNewMemo}
            isDarkMode={isDarkMode}
          />
        ) : (
          <>
            {renderSection('고정된 메모', pinnedMemos)}
            {renderSection('메모', regularMemos)}
          </>
        )}
      </View>

      <View
        style={[
          styles.bottomInfo,
          { backgroundColor: isDarkMode ? '#FFFFFF' : '#FFFFFF' },
        ]}
      >
        <Text
          style={[
            styles.memoCount,
            { color: isDarkMode ? '#8E8E93' : '#8E8E93' },
          ]}
        >
          {memos.length}개의 메모
        </Text>
        {newMemoButton}
      </View>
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
  section: {
    paddingTop: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    paddingHorizontal: 16,
    paddingBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  itemSeparator: {
    height: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
  },
  menuButton: {
    padding: 4,
  },
  menuIcon: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomInfo: {
    height: 83,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E5E5EA',
  },
  memoCount: {
    fontSize: 17,
    paddingTop: 8,
  },
  newMemoButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  newMemoIcon: {
    fontSize: 24,
  },
});

export default MemoListScreen;
