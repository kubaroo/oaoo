import React, { useState, useCallback } from 'react';
import { View } from 'react-native';
import {
  PanGestureHandler,
  State,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import { CustomSettings } from '../../../shared/types';
import FolderScreen from './FolderScreen';
import MemoListScreen from './MemoListScreen';
import MemoContentScreen from './MemoContentScreen';
import TrashScreen from './TrashScreen';

interface Memo {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  folderId: string;
  isPinned: boolean;
}

interface Folder {
  id: string;
  name: string;
  count: number;
  icon: string;
  type: string;
}

type ScreenState = 'folder' | 'memoList' | 'memoContent' | 'trash';

interface MemoScreenProps {
  customSettings?: CustomSettings | null;
  userId?: string;
  onClose: () => void;
}

const MemoScreen: React.FC<MemoScreenProps> = ({
  customSettings,
  userId,
  onClose,
}) => {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('folder');
  const [selectedFolder, setSelectedFolder] = useState<Folder | null>(null);
  const [selectedMemo, setSelectedMemo] = useState<Memo | null>(null);

  // 스와이프 제스처 핸들러
  const handlePanGesture = (event: any) => {
    const { translationX, state } = event.nativeEvent;

    if (state === State.END) {
      // 오른쪽으로 스와이프 (translationX > 50)
      if (translationX > 50) {
        handleSwipeBack();
      }
    }
  };

  const handleSwipeBack = () => {
    switch (currentScreen) {
      case 'memoContent':
        setCurrentScreen('memoList');
        setSelectedMemo(null);
        break;
      case 'memoList':
        setCurrentScreen('folder');
        setSelectedFolder(null);
        break;
      case 'trash':
        setCurrentScreen('folder');
        break;
      case 'folder':
        onClose();
        break;
    }
  };

  const handleFolderSelect = useCallback((folder: Folder) => {
    setSelectedFolder(folder);
    setCurrentScreen('memoList');
  }, []);

  const handleMemoSelect = useCallback((memo: Memo) => {
    setSelectedMemo(memo);
    setCurrentScreen('memoContent');
  }, []);

  const handleBackToFolder = useCallback(() => {
    setCurrentScreen('folder');
    setSelectedFolder(null);
  }, []);

  const handleBackToMemoList = useCallback(() => {
    setCurrentScreen('memoList');
    setSelectedMemo(null);
  }, []);

  const handleMemoUpdate = (updatedMemo: Memo) => {
    setSelectedMemo(updatedMemo);
  };

  const handleMemoDelete = () => {
    setCurrentScreen('memoList');
    setSelectedMemo(null);
  };

  const handleOpenTrash = useCallback(() => {
    setCurrentScreen('trash');
  }, []);

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'folder':
        return (
          <FolderScreen
            customSettings={customSettings}
            userId={userId}
            onClose={onClose}
            onFolderSelect={handleFolderSelect}
            onOpenTrash={handleOpenTrash}
          />
        );
      case 'trash':
        return (
          <TrashScreen
            customSettings={customSettings}
            userId={userId}
            onClose={() => setCurrentScreen('folder')}
          />
        );
      case 'memoList':
        return (
          <MemoListScreen
            customSettings={customSettings}
            selectedFolder={selectedFolder!}
            userId={userId}
            onBack={handleBackToFolder}
            onMemoSelect={handleMemoSelect}
          />
        );
      case 'memoContent':
        return (
          <MemoContentScreen
            customSettings={customSettings}
            selectedMemo={selectedMemo!}
            userId={userId}
            onBack={handleBackToMemoList}
            onMemoUpdate={handleMemoUpdate}
            onMemoDelete={handleMemoDelete}
          />
        );
      default:
        return null;
    }
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PanGestureHandler onHandlerStateChange={handlePanGesture}>
        <View style={{ flex: 1 }}>{renderCurrentScreen()}</View>
      </PanGestureHandler>
    </GestureHandlerRootView>
  );
};

export default MemoScreen;
