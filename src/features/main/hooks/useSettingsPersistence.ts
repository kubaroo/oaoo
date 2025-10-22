import { useCallback } from 'react';
import { apiClient } from '../../../shared/services/api';
import { GridItem } from '../types/grid';

export const useSettingsPersistence = (
  userId: string | undefined,
  customSettings: any
) => {
  const saveItemPositions = useCallback(
    (items: GridItem[]) => {
      if (!userId) return;

      const positions: any = {};
      items.forEach((item) => {
        positions[item.id] = { x: item.x, y: item.y };
      });

      const updatedSettings = {
        ...customSettings,
        itemPositions: positions,
      };

      apiClient
        .updateCustomSettings(userId, updatedSettings)
        .then((response) => {
          if (response.success) {
            console.log('✅ アイテム位置が保存されました');
          }
        })
        .catch((error) => {
          console.error('❌ アイテム位置の保存に失敗しました:', error);
        });
    },
    [userId, customSettings]
  );

  const saveItemNames = useCallback(
    (items: GridItem[]) => {
      if (!userId) return;

      const names: any = {};
      items.forEach((item) => {
        names[item.id] = item.title;
      });

      const updatedSettings = {
        ...customSettings,
        itemNames: names,
      };

      apiClient
        .updateCustomSettings(userId, updatedSettings)
        .then((response) => {
          if (response.success) {
            console.log('✅ アイテム名が保存されました');
          }
        })
        .catch((error) => {
          console.error('❌ アイテム名の保存に失敗しました:', error);
        });
    },
    [userId, customSettings]
  );

  const saveItemCustomization = useCallback(
    (items: GridItem[]) => {
      if (!userId) return;

      const customization: any = {};
      items.forEach((item) => {
        customization[item.id] = {
          color: item.color,
          textColor: item.textColor,
          size: item.size,
          fontSize: item.fontSize,
          icon: item.icon,
          iconType: item.iconType,
        };
      });

      const updatedSettings = {
        ...customSettings,
        itemCustomization: customization,
      };

      apiClient
        .updateCustomSettings(userId, updatedSettings)
        .then((response) => {
          if (response.success) {
            console.log('✅ カスタマイズが保存されました');
          }
        })
        .catch((error) => {
          console.error('❌ カスタマイズの保存に失敗しました:', error);
        });
    },
    [userId, customSettings]
  );

  const saveHiddenItems = useCallback(
    (hiddenItems: { [key: string]: boolean }) => {
      if (!userId) return;

      const updatedSettings = {
        ...customSettings,
        hiddenItems,
      };

      apiClient
        .updateCustomSettings(userId, updatedSettings)
        .then((response) => {
          if (response.success) {
            console.log('✅ 非表示アイテムが保存されました');
          }
        })
        .catch((error) => {
          console.error('❌ 非表示アイテムの保存に失敗しました:', error);
        });
    },
    [userId, customSettings]
  );

  const saveAllSettings = useCallback(
    (items: GridItem[]) => {
      saveItemPositions(items);
      saveItemNames(items);
      saveItemCustomization(items);
    },
    [saveItemPositions, saveItemNames, saveItemCustomization]
  );

  return {
    saveItemPositions,
    saveItemNames,
    saveItemCustomization,
    saveHiddenItems,
    saveAllSettings,
  };
};


