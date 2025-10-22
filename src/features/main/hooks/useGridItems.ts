import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { GridItem, ItemDefinition } from '../types/grid';
import { ALL_AVAILABLE_ITEMS, DEFAULT_ITEM_SIZE } from '../constants/defaultItems';
import { getGridPosition } from '../utils/gridUtils';

export const useGridItems = (
  customSettings: any,
  isInitialized: boolean,
  setIsInitialized: (value: boolean) => void,
  isLoggedIn?: boolean
) => {
  const [gridItems, setGridItems] = useState<GridItem[]>([]);

  // 로그아웃 시 기본 아이템으로 리셋
  useEffect(() => {
    if (isLoggedIn === false) {
      console.log('🚪 로그아웃 - 기본 아이템으로 리셋');
      const availableItems = ALL_AVAILABLE_ITEMS;
      const defaultItems: GridItem[] = availableItems
        .slice(0, 3)
        .map((item, index) => ({
          ...item,
          x: getGridPosition(index).x,
          y: getGridPosition(index).y,
        }));
      setGridItems(defaultItems);
      setIsInitialized(true);
    }
  }, [isLoggedIn]);

  // 초기 로드 및 설정 변경 감지
  useEffect(() => {
    const availableItems = ALL_AVAILABLE_ITEMS;

    // 로그인 상태가 아니면 처리하지 않음
    if (isLoggedIn === false) {
      return;
    }

    // customSettings가 로드되었고 itemPositions가 있는 경우
    if (customSettings && customSettings.itemPositions && Object.keys(customSettings.itemPositions).length > 0) {
      const restoredItems: GridItem[] = [];
      const savedIds = Object.keys(customSettings.itemPositions);

      console.log('🔄 저장된 아이템 복원 중...', savedIds);

      savedIds.forEach((id) => {
        const position = customSettings.itemPositions![id];
        let baseItem = availableItems.find((item) => item.id === id);

        if (
          baseItem ||
          id === 'memo' ||
          id === 'calendar' ||
          id === 'household'
        ) {
          restoredItems.push({
            id,
            title: customSettings.itemNames?.[id] || baseItem?.title || id,
            icon: baseItem?.icon || '+',
            iconType: customSettings.itemCustomization?.[id]?.iconType || baseItem?.iconType || 'emoji',
            materialIconName: customSettings.itemCustomization?.[id]?.materialIconName || baseItem?.materialIconName,
            color:
              customSettings.itemCustomization?.[id]?.color ||
              baseItem?.color ||
              '#757575',
            textColor:
              customSettings.itemCustomization?.[id]?.textColor ||
              baseItem?.textColor ||
              '#FFFFFF',
            size:
              customSettings.itemCustomization?.[id]?.size ||
              baseItem?.size ||
              DEFAULT_ITEM_SIZE,
            fontSize:
              customSettings.itemCustomization?.[id]?.fontSize ||
              baseItem?.fontSize ||
              28,
            x: position.x,
            y: position.y,
          });
        }
      });

      if (restoredItems.length > 0) {
        // 숨겨진 아이템 제거
        const filteredItems = restoredItems.filter((item) => {
          const isHidden = customSettings.hiddenItems?.[item.id];
          return !isHidden;
        });

        console.log('✅ 복원된 아이템:', filteredItems.length, '개');
        setGridItems(filteredItems);
      } else {
        // 저장된 아이템이 없으면 기본 아이템 표시
        console.log('📝 기본 아이템 표시');
        const defaultItems: GridItem[] = availableItems
          .slice(0, 3)
          .map((item, index) => ({
            ...item,
            x: getGridPosition(index).x,
            y: getGridPosition(index).y,
          }));
        setGridItems(defaultItems);
      }
    } else if (customSettings !== undefined) {
      // customSettings가 로드되었지만 itemPositions가 없는 경우 (첫 사용자)
      console.log('🆕 새 사용자 - 기본 아이템 표시');
      const defaultItems: GridItem[] = availableItems
        .slice(0, 3)
        .map((item, index) => ({
          ...item,
          x: getGridPosition(index).x,
          y: getGridPosition(index).y,
        }));
      setGridItems(defaultItems);
    }
    // customSettings가 undefined인 경우 (아직 로드 중)는 아무것도 하지 않음

    if (!isInitialized && customSettings !== undefined && isLoggedIn === true) {
      setIsInitialized(true);
    }
  }, [customSettings, isInitialized, setIsInitialized, isLoggedIn]);

  const updateItemPosition = (id: string, x: number, y: number) => {
    setGridItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, x, y } : item))
    );
  };

  const updateItemColor = (id: string, color: string) => {
    setGridItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, color } : item))
    );
  };

  const updateItemTextColor = (id: string, textColor: string) => {
    setGridItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, textColor } : item))
    );
  };

  const updateItemSize = (id: string, size: number) => {
    setGridItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, size } : item))
    );
  };

  const updateItemFontSize = (id: string, fontSize: number) => {
    setGridItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, fontSize } : item))
    );
  };

  const updateItemIcon = (id: string, icon: string, iconType?: 'emoji' | 'material') => {
    setGridItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, icon, iconType } : item
      )
    );
  };

  const updateItemName = (id: string, title: string) => {
    setGridItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, title } : item))
    );
  };

  const hideItem = (item: GridItem) => {
    const updatedItems = gridItems.filter((gridItem) => gridItem.id !== item.id);
    setGridItems(updatedItems);
    return updatedItems;
  };

  const addItem = (newItem: ItemDefinition) => {
    const nextIndex = gridItems.length;

    if (nextIndex >= 9) {
      Alert.alert('エラー', 'これ以上アイテムを追加できません (最大9個)');
      return null;
    }

    const newPosition = getGridPosition(nextIndex);
    const newGridItem: GridItem = {
      ...newItem,
      x: newPosition.x,
      y: newPosition.y,
    };

    const updatedItems = [...gridItems, newGridItem];
    setGridItems(updatedItems);
    return updatedItems;
  };

  const resetPositions = () => {
    const resetItems = gridItems.map((item, index) => {
      const newPosition = getGridPosition(index);
      return {
        ...item,
        x: newPosition.x,
        y: newPosition.y,
      };
    });
    setGridItems(resetItems);
    return resetItems;
  };

  return {
    gridItems,
    setGridItems,
    updateItemPosition,
    updateItemColor,
    updateItemTextColor,
    updateItemSize,
    updateItemFontSize,
    updateItemIcon,
    updateItemName,
    hideItem,
    addItem,
    resetPositions,
  };
};

