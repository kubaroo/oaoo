import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
  Vibration,
  Animated,
  ScrollView,
  ImageBackground,
} from 'react-native';
import {
  PanGestureHandler,
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import { PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { apiClient } from '../../../shared/services/api';
import {
  getTheme,
  DARK_THEME,
  LIGHT_THEME,
} from '../../../shared/constants/themes';
import { GridItem } from '../types/grid';
import { EditModeEnterModal, EditModeExitModal } from './EditModeModal';
import { FloatingActionButtons } from './FloatingActionButtons';
import { DEFAULT_ITEM_SIZE, ALL_AVAILABLE_ITEMS } from '../constants/defaultItems';
import { AddItemModal } from './AddItemModal';
import { ColorPickerModal } from './ColorPickerModal';
import { SizePickerModal, FontSizePickerModal, IconTypePickerModal } from './CustomizationModals';
import { IconPickerModal } from './IconPickerModal';
import { CustomizationMenu } from './CustomizationMenu';
import { IconSelectionModal } from './IconSelectionModal';
import { ItemOptionsModal } from './ItemOptionsModal';
import { BackgroundPickerModal } from './BackgroundPickerModal';
import { getGridPosition, findNearestGridPosition, COLOR_PALETTE } from '../utils/gridUtils';
import { useGridItems } from '../hooks/useGridItems';
import { useSettingsPersistence } from '../hooks/useSettingsPersistence';
import { useGridGesture } from '../hooks/useGridGesture';
import { styles } from '../styles/FreeDraggableGridStyles';

interface FreeDraggableGridProps {
  userId?: string;
  isLoggedIn: boolean;
  customSettings?: any;
  onOpenMemo?: () => void;
  onOpenGoal?: () => void;
  onOpenAiChat?: () => void;
  onOpenCalendar?: () => void;
  onOpenDiary?: () => void;
  onMenuPress?: () => void;
}

const { width, height } = Dimensions.get('window');
const MARGIN = 10;

export const FreeDraggableGrid: React.FC<FreeDraggableGridProps> = ({
  userId,
  isLoggedIn,
  customSettings,
  onOpenMemo,
  onOpenGoal,
  onOpenCalendar,
  onOpenAiChat,
  onOpenDiary,
  onMenuPress,
}) => {
  // 상태 관리
  const [isEditMode, setIsEditMode] = useState(false);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [colorPickerType, setColorPickerType] = useState<'background' | 'text' | null>(null);
  const [selectedItem, setSelectedItem] = useState<GridItem | null>(null);
  const [showSizePicker, setShowSizePicker] = useState(false);
  const [showFontSizePicker, setShowFontSizePicker] = useState(false);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [showIconTypePicker, setShowIconTypePicker] = useState(false);
  const [showEditModeAlert, setShowEditModeAlert] = useState(false);
  const [showExitEditAlert, setShowExitEditAlert] = useState(false);
  const [showCustomizationMenu, setShowCustomizationMenu] = useState(false);
  const [showItemOptionsModal, setShowItemOptionsModal] = useState(false);
  const [selectedItemForOptions, setSelectedItemForOptions] = useState<GridItem | null>(null);
  const [showBackgroundPicker, setShowBackgroundPicker] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [backgroundColor, setBackgroundColor] = useState('#f5f5f5');
  const [isInitialized, setIsInitialized] = useState(false);

  // 커스텀 훅 사용
  const gridItemsHook = useGridItems(customSettings, isInitialized, setIsInitialized, isLoggedIn);
  const {
    gridItems,
    setGridItems,
    updateItemPosition: updatePosition,
    updateItemColor: updateColor,
    updateItemTextColor: updateTextColor,
    updateItemSize: updateSize,
    updateItemFontSize: updateFontSize,
    updateItemIcon,
    updateItemName: updateName,
    hideItem,
    addItem,
    resetPositions
  } = gridItemsHook;

  const settingsPersistence = useSettingsPersistence(userId, customSettings);
  const {
    saveItemPositions: savePositions,
    saveItemNames: saveNames,
    saveItemCustomization: saveCustomization,
    saveHiddenItems,
    saveAllSettings
  } = settingsPersistence;

  const gridGesture = useGridGesture(isEditMode, setDraggedItem, updatePosition);
  const { animatedValues, handleGestureEvent, handleGestureStateChange, getAnimatedStyle } = gridGesture;

  // customSettings 변경 시 재초기화
  useEffect(() => {
    if (customSettings !== undefined) {
      console.log('🔄 customSettings 변경 감지, 재초기화 준비');
      setIsInitialized(false);
    }
  }, [customSettings]);

  // 로그아웃 시 모든 상태 초기화
  useEffect(() => {
    if (!isLoggedIn) {
      console.log('🚪 로그아웃 감지 - 모든 설정 초기화');
      setIsEditMode(false);
      setBackgroundImage(null);
      setBackgroundColor('#f5f5f5');
      setSelectedItem(null);
      setSelectedItemForOptions(null);
      setShowColorPicker(false);
      setShowSizePicker(false);
      setShowFontSizePicker(false);
      setShowAddItemModal(false);
      setShowIconTypePicker(false);
      setShowEditModeAlert(false);
      setShowExitEditAlert(false);
      setShowCustomizationMenu(false);
      setShowItemOptionsModal(false);
      setShowBackgroundPicker(false);
      setIsInitialized(false);
    }
  }, [isLoggedIn]);

  // 배경화면 설정 로드
  useEffect(() => {
    if (customSettings?.background) {
      if (customSettings.background.type === 'image' && customSettings.background.uri) {
        setBackgroundImage(customSettings.background.uri);
        setBackgroundColor('transparent');
      } else if (customSettings.background.type === 'color' && customSettings.background.color) {
        setBackgroundColor(customSettings.background.color);
        setBackgroundImage(null);
      }
    }
  }, [customSettings?.background]);

  // 배경화면 저장
  const saveBackgroundSettings = (type: 'color' | 'image', value: string) => {
    if (!userId) return;

    const backgroundSettings = {
      type,
      [type === 'color' ? 'color' : 'uri']: value,
    };

    const updatedSettings = {
      ...customSettings,
      background: backgroundSettings,
    };

    apiClient.updateCustomSettings(userId, updatedSettings)
      .then((response) => {
        if (response.success) {
          console.log('✅ 배경화면 설정 저장됨');
        }
      })
      .catch((error) => {
        console.error('❌ 배경화면 설정 저장 실패:', error);
      });
  };


  const saveItemPositions = async (items: GridItem[]) => {
    if (!isLoggedIn || !userId) return;

    try {
      const positions = items.reduce(
        (acc, item) => ({
          ...acc,
          [item.id]: { x: item.x, y: item.y },
        }),
        {}
      );

      const response = await apiClient.updateCustomSettings(userId, {
        itemPositions: positions,
      });

      if (response.success) {
        console.log('아이템 위치 저장 완료');
      }
    } catch (error) {
      console.log('아이템 위치 저장 실패:', error);
    }
  };

  const handleItemPress = (item: GridItem) => {
    // 편집 모드에서는 클릭 시 커스터마이징 메뉴 표시
    if (isEditMode) {
      setSelectedItem(item);

      const isDarkMode = customSettings?.isDarkMode || false;

      // 다크모드일 때 사용 가능한 옵션만 표시
      const menuOptions = [
        {
          text: '名前変更',
          onPress: () => showNameEditDialog(item),
        },
        {
          text: 'アイコン変更',
          onPress: () => {
            setShowIconTypePicker(true);
          },
        },
        {
          text: 'サイズ変更',
          onPress: () => {
            setShowSizePicker(true);
          },
        },
        // 다크모드가 아닐 때만 색상 변경 옵션 추가
        ...(!isDarkMode ? [
          {
            text: '背景色変更',
            onPress: () => {
              setColorPickerType('background');
              setShowColorPicker(true);
            },
          },
          {
            text: 'テキスト色変更',
            onPress: () => {
              setColorPickerType('text');
              setShowColorPicker(true);
            },
          },
        ] : []),
        {
          text: 'フォントサイズ変更',
          onPress: () => {
            setShowFontSizePicker(true);
          },
        },
        {
          text: 'キャンセル',
          style: 'cancel' as const,
        },
      ];

      Alert.alert(
        `${item.title} カスタマイズ`,
        isDarkMode ? 'ダークモードでは色の変更はできません' : 'オプションを選択してください',
        menuOptions
      );
      return;
    }

    // 일반 모드에서는 각 아이템별 액션
    switch (item.id) {
      case 'memo':
        onOpenMemo?.();
        break;
      case 'calendar':
        onOpenCalendar?.();
        break;
      case 'ai-chat':
        onOpenAiChat?.();
        break;
      case 'household':
        Alert.alert('家計簿', '家計簿機能を開きます');
        break;
      case 'goal':
        onOpenGoal?.();
        break;
      case 'todo':
        Alert.alert('やること', 'やること機能を開きます');
        break;
      case 'habit':
        Alert.alert('習慣', '習慣トラッカーを開きます');
        break;
      case 'diary':
        onOpenDiary?.();
        break;
    }
  };

  const handleLongPress = (item: GridItem) => {
    if (!isLoggedIn) {
      Alert.alert('ログイン必要', 'アイテムを設定するにはログインが必要です');
      return;
    }

    Vibration.vibrate(100);
    setSelectedItemForOptions(item);
    setShowItemOptionsModal(true);
  };

  const showNameEditDialog = (item: GridItem) => {
    Alert.prompt(
      '名前変更',
      `${item.title} の新しい名前を入力してください`,
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '保存',
          onPress: (newName: string | undefined) => {
            if (newName && newName.trim()) {
              updateItemName(item.id, newName.trim());
            } else {
              Alert.alert('エラー', '名前を入力してください');
            }
          },
        },
      ],
      'plain-text',
      item.title
    );
  };

  const updateItemName = (itemId: string, newName: string) => {
    const updatedItems = gridItems.map((item) =>
      item.id === itemId ? { ...item, title: newName } : item
    );
    setGridItems(updatedItems);

    // 서버에 저장 (사용자가 로그인한 경우)
    if (userId) {
      saveItemNames(updatedItems);
    }

    Alert.alert('完了', '名前が変更されました！');
  };

  const saveItemNames = async (items: GridItem[]) => {
    try {
      const itemNames = items.reduce(
        (acc, item) => {
          acc[item.id] = item.title;
          return acc;
        },
        {} as { [key: string]: string }
      );

      console.log('아이템 이름 저장 시도:', userId, itemNames);
      const response = await apiClient.updateCustomSettings(userId!, {
        itemNames: itemNames,
      });
      console.log('아이템 이름 저장 응답:', response);
    } catch (error) {
      console.error('アイテム名保存エラー:', error);
    }
  };

  const updateItemSize = (itemId: string, size: number) => {
    const updatedItems = gridItems.map((item) =>
      item.id === itemId ? { ...item, size } : item
    );
    setGridItems(updatedItems);
    saveItemCustomization(updatedItems);
    Alert.alert('完了', 'サイズが変更されました！');
  };

  const updateItemColor = (itemId: string, color: string) => {
    const updatedItems = gridItems.map((item) =>
      item.id === itemId ? { ...item, color } : item
    );
    setGridItems(updatedItems);
    saveItemCustomization(updatedItems);
    Alert.alert('完了', '背景色が変更されました！');
  };

  const updateItemTextColor = (itemId: string, textColor: string) => {
    const updatedItems = gridItems.map((item) =>
      item.id === itemId ? { ...item, textColor } : item
    );
    setGridItems(updatedItems);
    saveItemCustomization(updatedItems);
    Alert.alert('完了', 'テキスト色が変更されました！');
  };

  const updateItemFontSize = (itemId: string, fontSize: number) => {
    const updatedItems = gridItems.map((item) =>
      item.id === itemId ? { ...item, fontSize } : item
    );
    setGridItems(updatedItems);
    saveItemCustomization(updatedItems);
    Alert.alert('完了', 'フォントサイズが変更されました！');
  };

  // 아이콘 타입 변경
  const updateItemIconType = (
    itemId: string,
    iconType: 'emoji' | 'material' | 'text'
  ) => {
    const updatedItems = gridItems.map((item) =>
      item.id === itemId ? { ...item, iconType } : item
    );
    setGridItems(updatedItems);
    saveItemCustomization(updatedItems);
    Alert.alert('完了', 'アイコンタイプが変更されました！');
  };

  // 커스터마이징 저장
  const saveItemCustomization = async (items: GridItem[]) => {
    if (!userId) return;

    try {
      const customization = items.reduce(
        (acc, item) => ({
          ...acc,
          [item.id]: {
            color: item.color,
            textColor: item.textColor,
            size: item.size,
            fontSize: item.fontSize,
            iconType: item.iconType,
            materialIconName: item.materialIconName,
          },
        }),
        {}
      );

      await apiClient.updateCustomSettings(userId, {
        itemCustomization: customization,
      });
    } catch (error) {
      console.error('カスタマイズ保存エラー:', error);
    }
  };

  const exitEditMode = () => {
    console.log('✓ exitEditMode 호출됨');
    setShowExitEditAlert(true);
  };

  const confirmExitEditMode = () => {
    setIsEditMode(false);
    setDraggedItem(null);
    setShowExitEditAlert(false);
  };

  const enterEditMode = () => {
    setIsEditMode(true);
    setShowEditModeAlert(false);
  };

  const handleEnterEditModeFromOptions = () => {
    setIsEditMode(true);
  };

  const handleCustomizeItemFromOptions = () => {
    if (selectedItemForOptions) {
      setSelectedItem(selectedItemForOptions);
      setShowCustomizationMenu(true);
    }
  };

  const handleHideItemFromOptions = () => {
    if (selectedItemForOptions) {
      hideItemWithSave(selectedItemForOptions);
    }
  };

  const handleBackgroundColorChange = (color: string) => {
    setBackgroundColor(color);
    setBackgroundImage(null);
    saveBackgroundSettings('color', color);
  };

  const handleBackgroundImageChange = (imageUri: string) => {
    setBackgroundImage(imageUri);
    setBackgroundColor('transparent');
    saveBackgroundSettings('image', imageUri);
  };

  // 아이템 숨기기 (범용) - 훅의 hideItem을 래핑하여 API 저장 추가
  const hideItemWithSave = (item: GridItem) => {
    const updatedItems = hideItem(item);

    // 커스텀 설정에 숨김 상태 저장
    if (customSettings && userId && updatedItems) {
      saveHiddenItems({
        ...customSettings.hiddenItems,
        [item.id]: true,
      });
    }
  };


  // 새 아이템 추가
  const handleAddNewItem = (itemType: string) => {
    // 모든 가능한 아이템 (ALL_AVAILABLE_ITEMS 사용)
    const newItem = ALL_AVAILABLE_ITEMS.find((item) => item.id === itemType);
    if (!newItem) return;

    // 이미 바탕화면에 있는지 확인
    const isAlreadyAdded = gridItems.some((item) => item.id === itemType);
    if (isAlreadyAdded) {
      Alert.alert('既に追加済み', 'このアイテムは既に追加されています');
      return;
    }

    // 현재 아이템 개수로 다음 위치 계산
    const nextIndex = gridItems.length;

    if (nextIndex >= 9) {
      Alert.alert('エラー', 'これ以上アイテムを追加できません (最大9個)');
      return;
    }

    const newPosition = getGridPosition(nextIndex);

    // 새 아이템 추가 (GridItem 타입으로 변환)
    const newGridItem: GridItem = {
      ...newItem,
      x: newPosition.x,
      y: newPosition.y,
    };

    const updatedItems = [...gridItems, newGridItem];
    setGridItems(updatedItems);

    // 애니메이션 값 설정
    if (!animatedValues[newItem.id]) {
      animatedValues[newItem.id] = {
        x: new Animated.Value(newPosition.x),
        y: new Animated.Value(newPosition.y),
      };
    }

    // 숨겨진 아이템이었다면 숨김 상태 제거
    if (customSettings && userId && customSettings.hiddenItems?.[itemType]) {
      const updatedSettings = {
        ...customSettings,
        hiddenItems: {
          ...customSettings.hiddenItems,
          [itemType]: false,
        },
      };

      // API로 설정 저장
      apiClient.updateCustomSettings(userId, updatedSettings).then((response) => {
        if (response.success) {
          console.log(`✅ ${newItem.title} 아이콘 복원됨`);
        }
      }).catch((error) => {
        console.error(`❌ ${newItem.title} 아이콘 복원 실패:`, error);
      });
    }

    // 서버에 저장
    saveItemPositions(updatedItems);
    saveItemNames(updatedItems);
    saveItemCustomization(updatedItems);

    setShowAddItemModal(false);
    Alert.alert('完了', `${newItem.title}が追加されました！`);
  };

  const resetItemPositions = () => {
    console.log('🔄 resetItemPositions 호출됨');
    Alert.alert('位置リセット', 'すべてのアイコンを初期位置に戻しますか？', [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: 'リセット',
        style: 'destructive',
        onPress: () => {
          console.log('🔄 리셋 실행됨');
          // 모든 아이템의 위치를 그리드 순서대로 재배치
          const resetItems = gridItems.map((item, index) => {
            const newPosition = getGridPosition(index);
            return {
              ...item,
              x: newPosition.x,
              y: newPosition.y,
            };
          });

          setGridItems(resetItems);

          // 애니메이션 값 업데이트
          resetItems.forEach((item) => {
            if (animatedValues[item.id]) {
              animatedValues[item.id].x.setValue(item.x);
              animatedValues[item.id].y.setValue(item.y);
            }
          });

          // 서버에 저장
          saveItemPositions(resetItems);
          Alert.alert('完了', '位置がリセットされました！');
        },
      },
    ]);
  };

  const onGestureEvent = (itemId: string) => (event: any) => {
    if (!isEditMode) return;

    const { translationX, translationY } = event.nativeEvent;
    const item = gridItems.find((i) => i.id === itemId);
    if (!item || !animatedValues[itemId]) return;

    // 초기 위치에서 이동한 만큼 더하기
    const itemSize = item.size || DEFAULT_ITEM_SIZE;
    const newX = Math.max(0, Math.min(width - itemSize, item.x + translationX));
    const newY = Math.max(
      0,
      Math.min(height - itemSize - 200, item.y + translationY)
    );

    animatedValues[itemId].x.setValue(newX);
    animatedValues[itemId].y.setValue(newY);
  };

  const onHandlerStateChange = (itemId: string) => (event: any) => {
    if (!isEditMode) return;

    const { state, translationX, translationY } = event.nativeEvent;

    if (state === 5) {
      // END state
      const item = gridItems.find((i) => i.id === itemId);
      if (!item) return;

      // 최종 위치 계산
      const itemSize = item.size || DEFAULT_ITEM_SIZE;
      const newX = Math.max(
        0,
        Math.min(width - itemSize, item.x + translationX)
      );
      const newY = Math.max(
        0,
        Math.min(height - itemSize - 200, item.y + translationY)
      );

      // 그리드 아이템 위치 업데이트
      const updatedItems = gridItems.map((i) =>
        i.id === itemId ? { ...i, x: newX, y: newY } : i
      );

      setGridItems(updatedItems);

      // 애니메이션 값 초기화
      animatedValues[itemId].x.setValue(newX);
      animatedValues[itemId].y.setValue(newY);

      saveItemPositions(updatedItems);
      setDraggedItem(null);
      Vibration.vibrate(50);
    } else if (state === 4) {
      // ACTIVE state - 드래그 시작
      setDraggedItem(itemId);
      Vibration.vibrate(30);
    }
  };

  const renderGridItem = (item: GridItem) => {
    const isDarkMode = customSettings?.isDarkMode || false;

    // 커스텀 색상 적용
    const itemBackgroundColor = isDarkMode
      ? '#FFD700' // 다크모드일 때는 항상 금색 (#FFD700)
      : item.color; // 라이트모드일 때 아이템 색상 적용

    const itemTextColor = isDarkMode
      ? '#000000' // 다크모드일 때는 검은색
      : (item.textColor || '#ffffff'); // 라이트모드일 때는 커스텀 색상
    const itemSize = item.size || DEFAULT_ITEM_SIZE;
    const itemFontSize = item.fontSize || 28;

    if (!animatedValues[item.id]) {
      animatedValues[item.id] = {
        x: new Animated.Value(item.x),
        y: new Animated.Value(item.y),
      };
    }

    return (
      <PanGestureHandler
        key={item.id}
        onGestureEvent={onGestureEvent(item.id)}
        onHandlerStateChange={onHandlerStateChange(item.id)}
        enabled={isEditMode}
      >
        <Animated.View
          style={[
            styles.gridItem,
            {
              backgroundColor: itemBackgroundColor,
              width: itemSize,
              height: itemSize,
              left: animatedValues[item.id].x,
              top: animatedValues[item.id].y,
              transform: [{ scale: draggedItem === item.id ? 1.1 : 1 }],
              opacity: draggedItem === item.id ? 0.8 : 1,
              zIndex: draggedItem === item.id ? 1000 : 1,
            },
            isEditMode && styles.editModeItem,
          ]}
        >
          <TouchableOpacity
            style={styles.itemTouchable}
            onPress={() => handleItemPress(item)}
            onLongPress={() => handleLongPress(item)}
            delayLongPress={500}
          >
            {/* 아이콘 타입에 따라 다르게 렌더링 */}
            {item.iconType === 'material' && item.materialIconName ? (
              <MaterialIcons
                name={item.materialIconName as any}
                size={itemFontSize}
                color={itemTextColor}
                style={{ marginBottom: 4 }}
              />
            ) : item.iconType === 'text' ? (
              <Text
                style={[
                  styles.gridItemIcon,
                  {
                    fontSize: itemFontSize,
                    color: itemTextColor,
                  },
                ]}
              >
                {item.title}
              </Text>
            ) : (
              <Text
                style={[
                  styles.gridItemIcon,
                  {
                    fontSize: itemFontSize,
                    color: itemTextColor,
                  },
                ]}
              >
                {item.icon}
              </Text>
            )}

            {item.iconType !== 'text' && (
              <Text
                style={[
                  styles.gridItemTitle,
                  {
                    fontSize: itemFontSize * 0.4,
                    color: itemTextColor,
                  },
                ]}
              >
                {item.title}
              </Text>
            )}

            {isEditMode && (
              <View style={styles.dragIndicator}>
                <Text style={[styles.dragIcon, { color: itemTextColor }]}>
                  ⇄
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </Animated.View>
      </PanGestureHandler>
    );
  };

  // 커스텀 스타일 적용
  const getCustomStyles = () => {
    const isDarkMode = customSettings?.isDarkMode || false;
    const themeColors = getTheme(isDarkMode);
    const background = customSettings?.background;

    // 다크모드일 때는 무조건 검은색 배경
    if (isDarkMode) {
      return {
        container: {
          ...styles.container,
          backgroundColor: '#000000',
        },
      };
    }

    return {
      container: {
        ...styles.container,
        backgroundColor: backgroundImage ? 'transparent' : backgroundColor,
      },
    };
  };

  const customStyles = getCustomStyles();
  const insets = useSafeAreaInsets();
  const isDarkMode = customSettings?.isDarkMode || false;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ImageBackground
        source={isDarkMode ? undefined : (backgroundImage ? { uri: backgroundImage } : undefined)}
        style={{ flex: 1 }}
        resizeMode="cover"
      >
        <View style={customStyles.container}>
          {/* 헤더: Rotora 타이틀과 햄버거 메뉴 */}
          <View
            style={[
              styles.header,
              {
                paddingTop: insets.top + 15,
                backgroundColor: isDarkMode ? '#1a1a1a' : '#f5f5f5',
              },
            ]}
          >
            <Text
              style={[
                styles.headerTitle,
                { color: isDarkMode ? '#FFE55C' : '#333' },
              ]}
            >
              Rotora
            </Text>
            <TouchableOpacity
              style={styles.menuButton}
              onPress={onMenuPress}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <View style={styles.hamburger}>
                <View
                  style={[
                    styles.hamburgerLine,
                    { backgroundColor: isDarkMode ? '#FFE55C' : '#333' },
                  ]}
                />
                <View
                  style={[
                    styles.hamburgerLine,
                    { backgroundColor: isDarkMode ? '#FFE55C' : '#333' },
                  ]}
                />
                <View
                  style={[
                    styles.hamburgerLine,
                    { backgroundColor: isDarkMode ? '#FFE55C' : '#333' },
                  ]}
                />
              </View>
            </TouchableOpacity>
          </View>

          <EditModeEnterModal
            visible={showEditModeAlert}
            onClose={() => setShowEditModeAlert(false)}
            onConfirm={enterEditMode}
            primaryColor={customSettings?.theme?.primary}
          />

          <EditModeExitModal
            visible={showExitEditAlert}
            onClose={() => setShowExitEditAlert(false)}
            onConfirm={confirmExitEditMode}
            primaryColor={customSettings?.theme?.primary}
          />

          <TouchableOpacity
            style={styles.freeGridContainer}
            activeOpacity={1}
            onLongPress={() => {
              if (isLoggedIn && !isEditMode) {
                Vibration.vibrate(100);
                setShowEditModeAlert(true);
              }
            }}
            delayLongPress={800}
          >
            {gridItems.map((item) => renderGridItem(item))}

            {/* 추가 버튼 */}
            {!isEditMode && isLoggedIn && (
              <TouchableOpacity
                style={styles.addButton}
                onPress={() => setShowAddItemModal(true)}
                activeOpacity={0.7}
              >
                <Text style={styles.addButtonIcon}>➕</Text>
                <Text style={styles.addButtonText}>追加</Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>

          {isEditMode && (
            <FloatingActionButtons
              showRestoreButton={false}
              onRestore={() => { }}
              onReset={resetItemPositions}
              onDone={exitEditMode}
              onBackgroundChange={() => setShowBackgroundPicker(true)}
              primaryColor={customSettings?.theme?.primary}
            />
          )}

          {!isEditMode && isLoggedIn && (
            <View style={styles.helpContainer}>
              <Text
                style={[
                  styles.helpText,
                  { color: customSettings?.theme?.text || '#666666' },
                ]}
              >
                💡 画面を長押しで編集モード\nアイコン長押しでカスタマイズ
              </Text>
            </View>
          )}

          <ColorPickerModal
            visible={showColorPicker}
            title={colorPickerType === 'background' ? '背景色選択' : 'テキスト色選択'}
            selectedColor={selectedItem?.color || '#2196F3'}
            colors={COLOR_PALETTE}
            onClose={() => {
              setShowColorPicker(false);
              setSelectedItem(null);
            }}
            onSelectColor={(color) => {
              if (selectedItem) {
                if (colorPickerType === 'background') {
                  updateItemColor(selectedItem.id, color);
                } else {
                  updateItemTextColor(selectedItem.id, color);
                }
              }
              setSelectedItem(null);
            }}
          />

          <SizePickerModal
            visible={showSizePicker}
            selectedSize={selectedItem?.size || 100}
            onClose={() => {
              setShowSizePicker(false);
              setSelectedItem(null);
            }}
            onSelectSize={(size) => {
              if (selectedItem) {
                updateItemSize(selectedItem.id, size);
              }
              setSelectedItem(null);
            }}
          />

          <IconSelectionModal
            visible={showIconTypePicker}
            selectedItem={selectedItem}
            gridItems={gridItems}
            onClose={() => {
              setShowIconTypePicker(false);
              setSelectedItem(null);
            }}
            onUpdateItem={(updatedItems) => {
              setGridItems(updatedItems);
              saveCustomization(updatedItems);
            }}
          />


          <FontSizePickerModal
            visible={showFontSizePicker}
            selectedFontSize={selectedItem?.fontSize || 28}
            onClose={() => {
              setShowFontSizePicker(false);
              setSelectedItem(null);
            }}
            onSelectFontSize={(fontSize) => {
              if (selectedItem) {
                updateItemFontSize(selectedItem.id, fontSize);
              }
              setSelectedItem(null);
            }}
          />

          <AddItemModal
            visible={showAddItemModal}
            gridItems={gridItems}
            onClose={() => setShowAddItemModal(false)}
            onAddItem={handleAddNewItem}
          />

          <ItemOptionsModal
            visible={showItemOptionsModal}
            item={selectedItemForOptions}
            isEditMode={isEditMode}
            onClose={() => {
              setShowItemOptionsModal(false);
              setSelectedItemForOptions(null);
            }}
            onEnterEditMode={handleEnterEditModeFromOptions}
            onHideItem={handleHideItemFromOptions}
            onCustomizeItem={handleCustomizeItemFromOptions}
          />

          <CustomizationMenu
            visible={showCustomizationMenu}
            selectedItem={selectedItem}
            onClose={() => {
              setShowCustomizationMenu(false);
              setSelectedItem(null);
            }}
            onChangeName={(name) => {
              if (selectedItem) {
                updateName(selectedItem.id, name);
                saveNames(gridItems);
              }
            }}
            onSelectBackgroundColor={() => {
              setColorPickerType('background');
              setShowColorPicker(true);
            }}
            onSelectTextColor={() => {
              setColorPickerType('text');
              setShowColorPicker(true);
            }}
            onSelectSize={() => setShowSizePicker(true)}
            onSelectFontSize={() => setShowFontSizePicker(true)}
            onSelectIcon={() => setShowIconTypePicker(true)}
          />

          <BackgroundPickerModal
            visible={showBackgroundPicker}
            currentBackground={backgroundImage || backgroundColor}
            onClose={() => setShowBackgroundPicker(false)}
            onSelectColor={handleBackgroundColorChange}
            onSelectImage={handleBackgroundImageChange}
          />
        </View>
      </ImageBackground>
    </GestureHandlerRootView>
  );
};
