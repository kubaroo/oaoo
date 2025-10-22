import React, { useState, useEffect } from 'react';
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
import { AppHeader, FolderItem } from '../components';
import { apiClient } from '../../../shared/services/api';

interface Folder {
  id: string;
  name: string;
  count: number;
  icon: string;
  type: string;
  deletedAt: string;
}

interface TrashScreenProps {
  customSettings?: CustomSettings | null;
  userId?: string;
  onClose: () => void;
}

const TrashScreen: React.FC<TrashScreenProps> = ({
  customSettings,
  userId,
  onClose,
}) => {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [loading, setLoading] = useState(false);

  const isDarkMode = customSettings?.isDarkMode || false;

  useEffect(() => {
    if (userId) {
      setLoading(true);
      loadTrashFolders();
    }
  }, [userId]);

  const loadTrashFolders = async () => {
    try {
      const response = await apiClient.getTrashFolders(userId!);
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
      console.error('휴지통 로드 오류:', error);
      setFolders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFolderLongPress = (folder: Folder) => {
    const daysLeft = getDaysLeft(folder.deletedAt);

    Alert.alert(folder.name, `${daysLeft}일 후 자동 삭제됩니다.`, [
      {
        text: '취소',
        style: 'cancel',
      },
      {
        text: '복구',
        onPress: async () => {
          try {
            const response = await apiClient.restoreFolder(userId!, folder.id);
            if (response.success) {
              Alert.alert('완료', '폴더가 복구되었습니다.');
              loadTrashFolders();
            } else {
              Alert.alert('오류', '폴더 복구 중 오류가 발생했습니다.');
            }
          } catch (error) {
            console.error('폴더 복구 오류:', error);
            Alert.alert('오류', '폴더 복구 중 오류가 발생했습니다.');
          }
        },
      },
      {
        text: '영구 삭제',
        style: 'destructive',
        onPress: () => {
          Alert.alert(
            '영구 삭제',
            `"${folder.name}" 폴더를 영구적으로 삭제하시겠습니까?\n이 작업은 되돌릴 수 없습니다.`,
            [
              {
                text: '취소',
                style: 'cancel',
              },
              {
                text: '영구 삭제',
                style: 'destructive',
                onPress: async () => {
                  try {
                    const response = await apiClient.permanentlyDeleteFolder(
                      userId!,
                      folder.id
                    );
                    if (response.success) {
                      Alert.alert('완료', '폴더가 영구 삭제되었습니다.');
                      loadTrashFolders();
                    } else {
                      Alert.alert('오류', '폴더 삭제 중 오류가 발생했습니다.');
                    }
                  } catch (error) {
                    console.error('폴더 영구 삭제 오류:', error);
                    Alert.alert('오류', '폴더 삭제 중 오류가 발생했습니다.');
                  }
                },
              },
            ]
          );
        },
      },
    ]);
  };

  const getDaysLeft = (deletedAt: string): number => {
    const deleted = new Date(deletedAt);
    const now = new Date();
    const diffTime =
      10 * 24 * 60 * 60 * 1000 - (now.getTime() - deleted.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  };

  const renderFolderItem = ({ item }: { item: Folder }) => {
    const daysLeft = getDaysLeft(item.deletedAt);
    return (
      <View>
        <FolderItem
          folder={item}
          onPress={() => { }}
          onLongPress={() => handleFolderLongPress(item)}
          isDarkMode={isDarkMode}
        />
        <Text
          style={[
            styles.daysLeft,
            { color: isDarkMode ? '#8E8E93' : '#999999' },
          ]}
        >
          {daysLeft}일 후 자동 삭제
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#000000' : '#F2F2F7' },
      ]}
    >
      <AppHeader title="휴지통" onBack={onClose} isDarkMode={isDarkMode} />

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
        ) : folders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text
              style={[
                styles.emptyText,
                { color: isDarkMode ? '#8E8E93' : '#999999' },
              ]}
            >
              휴지통이 비어있습니다
            </Text>
          </View>
        ) : (
          <FlatList
            data={folders}
            keyExtractor={(item) => item.id}
            renderItem={renderFolderItem}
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

      <View
        style={[
          styles.infoBox,
          { backgroundColor: isDarkMode ? '#000000' : '#F2F2F7' },
        ]}
      >
        <Text
          style={[
            styles.infoText,
            { color: isDarkMode ? '#8E8E93' : '#666666' },
          ]}
        >
          💡 길게 눌러서 복구하거나 영구 삭제할 수 있습니다.{'\n'}
          10일이 지나면 자동으로 삭제됩니다.
        </Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 52,
  },
  daysLeft: {
    fontSize: 12,
    paddingLeft: 52,
    paddingBottom: 8,
  },
  infoBox: {
    padding: 16,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
});

export default TrashScreen;
