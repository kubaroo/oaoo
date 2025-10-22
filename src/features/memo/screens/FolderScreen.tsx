import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomSettings } from '../../../shared/types';
import { AppHeader, FolderItem, SectionHeader } from '../components';
import { apiClient } from '../../../shared/services/api';

interface Folder {
  id: string;
  name: string;
  count: number;
  icon: string;
  type: string;
  backgroundColor?: string;
  textColor?: string;
}

interface FolderScreenProps {
  customSettings?: CustomSettings | null;
  userId?: string;
  onClose: () => void;
  onFolderSelect: (folder: Folder) => void;
  onOpenTrash?: () => void;
}

const FolderScreen: React.FC<FolderScreenProps> = ({
  customSettings,
  userId,
  onClose,
  onFolderSelect,
  onOpenTrash,
}) => {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedSections, setExpandedSections] = useState<{
    [key: string]: boolean;
  }>({
    system: true,
    icloud: true,
    custom: true,
  });

  const isDarkMode = customSettings?.isDarkMode || false;

  useEffect(() => {
    if (userId) {
      setLoading(true);
      loadFolders();
    }
  }, [userId]);

  const loadFolders = async () => {
    try {
      const response = await apiClient.getFolders(userId!);
      if (response.success && response.folders) {
        const foldersWithCount = response.folders.map((folder: any) => ({
          ...folder,
          count: folder._count?.memos || 0,
        }));
        setFolders(foldersWithCount);
      } else {
        setFolders([]);
      }
    } catch (error) {
      console.error('폴더 로드 오류:', error);
      setFolders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFolder = () => {
    Alert.prompt('새 폴더', '폴더 이름을 입력하세요', async (name: string) => {
      if (name && name.trim()) {
        try {
          const response = await apiClient.createFolder(userId!, name.trim());
          if (response.success) {
            loadFolders();
          }
        } catch (error) {
          console.error('폴더 생성 오류:', error);
          Alert.alert('오류', '폴더 생성 중 오류가 발생했습니다.');
        }
      }
    });
  };

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleFolderPress = (folder: Folder) => {
    onFolderSelect(folder);
  };

  const handleFolderLongPress = (folder: Folder) => {
    // 시스템 폴더는 삭제만 불가
    if (folder.type === 'system') {
      Alert.alert('알림', '시스템 폴더는 삭제할 수 없습니다.');
      return;
    }

    // 다크모드가 아닐 때만 커스터마이징 옵션 표시
    const buttons = [];

    if (!isDarkMode) {
      buttons.push({
        text: '색상 변경',
        onPress: () => handleCustomizeFolder(folder),
      });
    }

    buttons.push(
      {
        text: '삭제',
        style: 'destructive' as const,
        onPress: () => handleDeleteFolder(folder),
      },
      {
        text: '취소',
        style: 'cancel' as const,
      }
    );

    Alert.alert(folder.name, '옵션을 선택하세요', buttons);
  };

  const handleDeleteFolder = (folder: Folder) => {
    Alert.alert(
      '폴더 삭제',
      `"${folder.name}" 폴더를 삭제하시겠습니까?\n폴더 안의 모든 메모도 함께 삭제됩니다.`,
      [
        {
          text: '취소',
          style: 'cancel',
        },
        {
          text: '삭제',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await apiClient.moveToTrash(userId!, folder.id);
              if (response.success) {
                Alert.alert(
                  '완료',
                  '폴더가 휴지통으로 이동되었습니다.\n10일 후 자동으로 삭제됩니다.'
                );
                loadFolders();
              } else {
                Alert.alert('오류', '폴더 삭제 중 오류가 발생했습니다.');
              }
            } catch (error) {
              console.error('폴더 삭제 오류:', error);
              Alert.alert('오류', '폴더 삭제 중 오류가 발생했습니다.');
            }
          },
        },
      ]
    );
  };

  const handleCustomizeFolder = (folder: Folder) => {
    Alert.alert(
      '색상 커스터마이징',
      `"${folder.name}" 폴더의 색상을 변경하세요`,
      [
        {
          text: '배경색 변경',
          onPress: () => showColorPicker(folder, 'background'),
        },
        {
          text: '텍스트색 변경',
          onPress: () => showColorPicker(folder, 'text'),
        },
        {
          text: '초기화',
          onPress: async () => {
            try {
              const response = await apiClient.updateFolder(
                userId!,
                folder.id,
                {
                  backgroundColor: null as any,
                  textColor: null as any,
                }
              );
              if (response.success) {
                loadFolders();
              }
            } catch (error) {
              console.error('폴더 색상 초기화 오류:', error);
            }
          },
        },
        {
          text: '취소',
          style: 'cancel',
        },
      ]
    );
  };

  const showColorPicker = (folder: Folder, type: 'background' | 'text') => {
    const colors = [
      { name: '빨강', value: '#FF5252' },
      { name: '파랑', value: '#2196F3' },
      { name: '초록', value: '#4CAF50' },
      { name: '노랑', value: '#FFE55C' },
      { name: '보라', value: '#9C27B0' },
      { name: '주황', value: '#FF9800' },
      { name: '분홍', value: '#E91E63' },
      { name: '청록', value: '#00BCD4' },
    ];

    const buttons = colors.map((color) => ({
      text: color.name,
      onPress: async () => {
        try {
          const updateData =
            type === 'background'
              ? { backgroundColor: color.value }
              : { textColor: color.value };

          console.log('🎨 폴더 색상 변경 시도:', {
            userId,
            folderId: folder.id,
            updateData,
          });

          const response = await apiClient.updateFolder(
            userId!,
            folder.id,
            updateData
          );

          console.log('🎨 폴더 색상 변경 응답:', response);

          if (response.success) {
            Alert.alert('완료', '색상이 변경되었습니다.');
            loadFolders();
          } else {
            Alert.alert('오류', '색상 변경에 실패했습니다.');
          }
        } catch (error) {
          console.error('폴더 색상 변경 오류:', error);
          Alert.alert('오류', '색상 변경 중 오류가 발생했습니다.');
        }
      },
    }));

    buttons.push({
      text: '취소',
      onPress: () => { },
    });

    Alert.alert(
      type === 'background' ? '배경색 선택' : '텍스트색 선택',
      '원하는 색상을 선택하세요',
      buttons
    );
  };

  const renderFolderItem = ({ item }: { item: Folder }) => (
    <FolderItem
      folder={item}
      onPress={() => handleFolderPress(item)}
      onLongPress={() => handleFolderLongPress(item)}
      isDarkMode={isDarkMode}
    />
  );

  // 폴더를 타입별로 그룹화
  const { systemFolders, icloudFolders, customFolders } = useMemo(
    () => ({
      systemFolders: folders.filter((f) => f.type === 'system'),
      icloudFolders: folders.filter((f) => f.type === 'icloud'),
      customFolders: folders.filter((f) => f.type === 'custom'),
    }),
    [folders]
  );

  const renderSection = (
    title: string,
    section: string,
    folderList: Folder[]
  ) => {
    if (folderList.length === 0) return null;

    return (
      <View style={styles.section}>
        <SectionHeader
          title={title}
          isExpanded={expandedSections[section]}
          onToggle={() => toggleSection(section)}
          isDarkMode={isDarkMode}
        />

        {expandedSections[section] && (
          <FlatList
            data={folderList}
            keyExtractor={(item) => item.id}
            renderItem={renderFolderItem}
            scrollEnabled={false}
            ItemSeparatorComponent={() => (
              <View
                style={[
                  styles.separator,
                  { backgroundColor: isDarkMode ? '#2C2C2E' : '#E5E5EA' },
                ]}
              />
            )}
          />
        )}
      </View>
    );
  };

  const editButton = (
    <TouchableOpacity style={styles.editButton}>
      <Text style={styles.editButtonText}>편집</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#000000' : '#F2F2F7' },
      ]}
    >
      <AppHeader
        title="폴더"
        rightActions={editButton}
        isDarkMode={isDarkMode}
      />

      <View
        style={[
          styles.content,
          { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
        ]}
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <Text
              style={[
                styles.loadingText,
                { color: isDarkMode ? '#FFFFFF' : '#000000' },
              ]}
            >
              로딩 중...
            </Text>
          </View>
        ) : (
          <>
            {renderSection('시스템', 'system', systemFolders)}
            {renderSection('iCloud', 'icloud', icloudFolders)}
            {renderSection('내 폴더', 'custom', customFolders)}
          </>
        )}
      </View>

      <View
        style={[
          styles.bottomToolbar,
          {
            backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF',
            borderTopColor: isDarkMode ? '#2C2C2E' : '#E5E5EA',
          },
        ]}
      >
        <TouchableOpacity
          style={styles.toolbarButton}
          onPress={handleCreateFolder}
        >
          <Text style={styles.toolbarIcon}>📁+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolbarButton} onPress={onOpenTrash}>
          <Text style={styles.toolbarIcon}>🗑️</Text>
        </TouchableOpacity>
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
    backgroundColor: 'transparent',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 52,
    backgroundColor: '#E5E5EA',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
  },
  bottomToolbar: {
    height: 83,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  toolbarButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButton: {
    padding: 4,
  },
  editButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#FFE55C',
  },
  toolbarIcon: {
    fontSize: 24,
    color: '#FFE55C',
  },
});

export default FolderScreen;
