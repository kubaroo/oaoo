import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomSettings, GridItem } from '../../../shared/types';
import { apiClient } from '../../../shared/services/api';

interface CustomizationScreenProps {
  onClose: () => void;
  userId: string;
  currentSettings?: CustomSettings;
  onSettingsUpdate: (settings: CustomSettings) => void;
}

const CustomizationScreen: React.FC<CustomizationScreenProps> = ({
  onClose,
  userId,
  currentSettings,
  onSettingsUpdate,
}) => {
  const [settings, setSettings] = useState<CustomSettings>({
    gridOrder: ['memo', 'calendar', 'household', 'empty'],
    theme: {
      background: '#f5f5f5',
      primary: '#2196F3',
      text: '#333333',
    },
    typography: {
      fontSize: 16,
      fontFamily: 'system',
      fontWeight: 'normal',
    },
    background: {
      type: 'color',
      value: '#f5f5f5',
      opacity: 1,
    },
    itemColors: {
      memo: '#FF9800',
      calendar: '#4CAF50',
      'ai-chat': '#9C27B0',
      household: '#9C27B0',
      empty: '#757575',
    },
    isDarkMode: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<
    'grid' | 'theme' | 'font' | 'background' | 'darkmode'
  >('grid');

  // 그리드 아이템 정의
  const gridItems: GridItem[] = [
    { id: 'memo', title: 'メモ', icon: 'M', color: '#FF9800' },
    { id: 'calendar', title: 'カレンダー', icon: 'C', color: '#4CAF50' },
    { id: 'ai-chat', title: 'AI チャット', icon: '🤖', color: '#9C27B0' },
    { id: 'household', title: '家計簿', icon: 'H', color: '#9C27B0' },
    { id: 'empty', title: '空き', icon: '+', color: '#757575' },
  ];

  // 색상 팔레트
  const colorPalette = [
    '#f5f5f5',
    '#ffffff',
    '#e3f2fd',
    '#f3e5f5',
    '#e8f5e8',
    '#fff3e0',
    '#fce4ec',
    '#f1f8e9',
    '#2196F3',
    '#9C27B0',
    '#4CAF50',
    '#FF9800',
    '#F44336',
    '#607D8B',
    '#795548',
    '#009688',
  ];

  // 폰트 옵션
  const fontSizes = [12, 14, 16, 18, 20, 24];
  const fontWeights = ['normal', 'bold'];
  const fontFamilies = ['system', 'serif', 'monospace'];

  useEffect(() => {
    if (currentSettings) {
      setSettings(currentSettings);
    }
  }, [currentSettings]);

  const handleSaveSettings = async () => {
    setIsLoading(true);
    try {
      console.log('커스텀 설정 저장 시도:', userId, settings);
      const response = await apiClient.updateCustomSettings(userId, settings);
      console.log('커스텀 설정 저장 응답:', response);

      if (response.success) {
        console.log('커스텀 설정 저장 성공');
        // 서버에서 받은 업데이트된 설정을 사용
        const updatedSettings = response.settings || settings;
        onSettingsUpdate(updatedSettings);
        Alert.alert('成功', '設定が保存されました！', [
          { text: 'OK', onPress: onClose },
        ]);
      } else {
        console.log('커스텀 설정 저장 실패:', response.message);
        Alert.alert('エラー', response.message || '設定の保存に失敗しました');
      }
    } catch (error) {
      console.error('설정 저장 오류:', error);
      Alert.alert('エラー', '設定の保存中にエラーが発生しました');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetSettings = () => {
    Alert.alert('確認', '設定を初期化しますか？', [
      { text: 'キャンセル', style: 'cancel' },
      {
        text: '初期化',
        style: 'destructive',
        onPress: async () => {
          setIsLoading(true);
          try {
            const response = await apiClient.resetCustomSettings(userId);
            if (response.success && response.settings) {
              setSettings(response.settings);
              onSettingsUpdate(response.settings);
              Alert.alert('成功', '設定が初期化されました');
            }
          } catch (error) {
            Alert.alert('エラー', '設定の初期化に失敗しました');
          } finally {
            setIsLoading(false);
          }
        },
      },
    ]);
  };

  const renderGridOrderTab = () => (
    <View style={styles.tabContent}>
      <Text style={styles.sectionTitle}>グリッド順序</Text>
      <Text style={styles.sectionDescription}>
        ドラッグ&ドロップで順序を変更できます
      </Text>

      <View style={styles.gridContainer}>
        {settings.gridOrder.map((itemId, index) => {
          const item = gridItems.find((gi) => gi.id === itemId);
          return (
            <TouchableOpacity
              key={`${itemId}-${index}`}
              style={[
                styles.gridItem,
                {
                  backgroundColor: settings.isDarkMode
                    ? '#FFD700' // 다크모드일 때는 항상 금색 (#FFD700)
                    : settings.itemColors?.[itemId] || item?.color, // 라이트모드일 때만 커스텀 색상 적용
                },
              ]}
              onLongPress={() => {
                // 簡단한 순서 변경 (아래/위로 이동)
                Alert.alert('グリッド移動', `${item?.title}を移動しますか？`, [
                  { text: 'キャンセル', style: 'cancel' },
                  ...(index > 0
                    ? [
                      {
                        text: '上に移動',
                        onPress: () => {
                          const newOrder = [...settings.gridOrder];
                          [newOrder[index], newOrder[index - 1]] = [
                            newOrder[index - 1],
                            newOrder[index],
                          ];
                          setSettings({ ...settings, gridOrder: newOrder });
                        },
                      },
                    ]
                    : []),
                  ...(index < settings.gridOrder.length - 1
                    ? [
                      {
                        text: '下に移動',
                        onPress: () => {
                          const newOrder = [...settings.gridOrder];
                          [newOrder[index], newOrder[index + 1]] = [
                            newOrder[index + 1],
                            newOrder[index],
                          ];
                          setSettings({ ...settings, gridOrder: newOrder });
                        },
                      },
                    ]
                    : []),
                ]);
              }}
            >
              <Text
                style={[
                  styles.gridItemIcon,
                  { color: settings.isDarkMode ? '#ffffff' : '#ffffff' },
                ]}
              >
                {item?.icon}
              </Text>
              <Text
                style={[
                  styles.gridItemTitle,
                  { color: settings.isDarkMode ? '#ffffff' : '#ffffff' },
                ]}
              >
                {item?.title}
              </Text>
              <Text style={styles.gridItemPosition}>{index + 1}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>アイテム色設定</Text>
      <Text style={styles.sectionDescription}>
        各アイテムの色をカスタマイズできます
      </Text>

      {settings.isDarkMode && (
        <View style={styles.disabledNotice}>
          <Text style={styles.disabledNoticeIcon}>🌙</Text>
          <Text style={styles.disabledNoticeText}>
            ダークモードが有効な場合、アイテムの色は変更できません
          </Text>
        </View>
      )}

      {gridItems.map((item) => (
        <View key={item.id} style={[
          styles.itemColorSection,
          settings.isDarkMode && styles.disabledSection
        ]}>
          <Text style={styles.itemColorTitle}>
            {item.icon} {item.title}
          </Text>
          <View style={styles.colorPalette}>
            {colorPalette.map((color) => (
              <TouchableOpacity
                key={`${item.id}-${color}`}
                style={[
                  styles.colorOption,
                  { backgroundColor: color },
                  settings.itemColors?.[item.id] === color &&
                  styles.selectedColor,
                  settings.isDarkMode && styles.disabledOption,
                ]}
                onPress={() => {
                  if (!settings.isDarkMode) {
                    setSettings({
                      ...settings,
                      itemColors: {
                        ...settings.itemColors,
                        [item.id]: color,
                      },
                    });
                  }
                }}
                disabled={settings.isDarkMode}
              />
            ))}
          </View>
        </View>
      ))}
    </View>
  );

  const renderThemeTab = () => (
    <View style={styles.tabContent}>
      <Text style={styles.sectionTitle}>カラーテーマ</Text>

      <View style={styles.colorSection}>
        <Text style={styles.colorSectionTitle}>背景色</Text>
        <View style={styles.colorPalette}>
          {colorPalette.map((color) => (
            <TouchableOpacity
              key={color}
              style={[
                styles.colorOption,
                { backgroundColor: color },
                settings.theme.background === color && styles.selectedColor,
              ]}
              onPress={() =>
                setSettings({
                  ...settings,
                  theme: { ...settings.theme, background: color },
                })
              }
            />
          ))}
        </View>
      </View>

      <View style={styles.colorSection}>
        <Text style={styles.colorSectionTitle}>プライマリカラー</Text>
        <View style={styles.colorPalette}>
          {colorPalette.slice(8).map((color) => (
            <TouchableOpacity
              key={color}
              style={[
                styles.colorOption,
                { backgroundColor: color },
                settings.theme.primary === color && styles.selectedColor,
              ]}
              onPress={() =>
                setSettings({
                  ...settings,
                  theme: { ...settings.theme, primary: color },
                })
              }
            />
          ))}
        </View>
      </View>

      <View style={styles.colorSection}>
        <Text style={styles.colorSectionTitle}>テキストカラー</Text>
        <View style={styles.colorPalette}>
          {['#333333', '#666666', '#000000', '#ffffff'].map((color) => (
            <TouchableOpacity
              key={color}
              style={[
                styles.colorOption,
                { backgroundColor: color },
                settings.theme.text === color && styles.selectedColor,
              ]}
              onPress={() =>
                setSettings({
                  ...settings,
                  theme: { ...settings.theme, text: color },
                })
              }
            />
          ))}
        </View>
      </View>
    </View>
  );

  const renderFontTab = () => (
    <View style={styles.tabContent}>
      <Text style={styles.sectionTitle}>フォントスタイル</Text>

      <View style={styles.fontSection}>
        <Text style={styles.fontSectionTitle}>フォントサイズ</Text>
        <View style={styles.fontOptions}>
          {fontSizes.map((size) => (
            <TouchableOpacity
              key={size}
              style={[
                styles.fontOption,
                settings.typography.fontSize === size &&
                styles.selectedFontOption,
              ]}
              onPress={() =>
                setSettings({
                  ...settings,
                  typography: { ...settings.typography, fontSize: size },
                })
              }
            >
              <Text style={[styles.fontOptionText, { fontSize: size / 1.2 }]}>
                {size}px
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.fontSection}>
        <Text style={styles.fontSectionTitle}>フォントウェイト</Text>
        <View style={styles.fontOptions}>
          {fontWeights.map((weight) => (
            <TouchableOpacity
              key={weight}
              style={[
                styles.fontOption,
                settings.typography.fontWeight === weight &&
                styles.selectedFontOption,
              ]}
              onPress={() =>
                setSettings({
                  ...settings,
                  typography: { ...settings.typography, fontWeight: weight },
                })
              }
            >
              <Text
                style={[styles.fontOptionText, { fontWeight: weight as any }]}
              >
                {weight === 'normal' ? '標準' : '太字'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.previewSection}>
        <Text style={styles.previewTitle}>プレビュー</Text>
        <Text
          style={[
            styles.previewText,
            {
              fontSize: settings.typography.fontSize,
              fontWeight: settings.typography.fontWeight as any,
              color: settings.theme.text,
            },
          ]}
        >
          これがあなたのフォント設定です
        </Text>
      </View>
    </View>
  );

  const renderBackgroundTab = () => (
    <View style={styles.tabContent}>
      <Text style={styles.sectionTitle}>背景設定</Text>

      {settings.isDarkMode && (
        <View style={styles.disabledNotice}>
          <Text style={styles.disabledNoticeIcon}>🌙</Text>
          <Text style={styles.disabledNoticeText}>
            ダークモードが有効な場合、背景設定は変更できません
          </Text>
        </View>
      )}

      <View style={[
        styles.backgroundTypeSection,
        settings.isDarkMode && styles.disabledSection
      ]}>
        <Text style={styles.sectionDescription}>背景タイプ</Text>
        <View style={styles.backgroundTypes}>
          {[
            { type: 'color' as const, title: '単色', icon: '🎨' },
            { type: 'gradient' as const, title: 'グラデーション', icon: '🌈' },
            { type: 'image' as const, title: '画像', icon: '🖼️' },
          ].map((bgType) => (
            <TouchableOpacity
              key={bgType.type}
              style={[
                styles.backgroundTypeOption,
                settings.background.type === bgType.type &&
                styles.selectedBackgroundType,
                settings.isDarkMode && styles.disabledOption,
              ]}
              onPress={() => {
                if (!settings.isDarkMode) {
                  setSettings({
                    ...settings,
                    background: { ...settings.background, type: bgType.type },
                  });
                }
              }}
              disabled={settings.isDarkMode}
            >
              <Text style={styles.backgroundTypeIcon}>{bgType.icon}</Text>
              <Text style={styles.backgroundTypeTitle}>{bgType.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {settings.background.type === 'color' && (
        <View style={[
          styles.colorSection,
          settings.isDarkMode && styles.disabledSection
        ]}>
          <Text style={styles.colorSectionTitle}>背景色選択</Text>
          <View style={styles.colorPalette}>
            {colorPalette.map((color) => (
              <TouchableOpacity
                key={color}
                style={[
                  styles.colorOption,
                  { backgroundColor: color },
                  settings.background.value === color && styles.selectedColor,
                  settings.isDarkMode && styles.disabledOption,
                ]}
                onPress={() => {
                  if (!settings.isDarkMode) {
                    setSettings({
                      ...settings,
                      background: { ...settings.background, value: color },
                    });
                  }
                }}
                disabled={settings.isDarkMode}
              />
            ))}
          </View>
        </View>
      )}
    </View>
  );

  const renderDarkModeTab = () => (
    <View style={styles.tabContent}>
      <Text style={styles.sectionTitle}>🌙 ダークモード</Text>
      <Text style={styles.sectionDescription}>
        iPhone メモ風のエレガントなダークモード
      </Text>

      <View style={styles.darkModeContainer}>
        <View style={styles.darkModePreview}>
          <View
            style={[
              styles.previewBox,
              {
                backgroundColor: settings.isDarkMode ? '#000000' : '#f5f5f5',
              },
            ]}
          >
            <Text
              style={[
                styles.previewText,
                {
                  color: settings.isDarkMode ? '#FFD700' : '#333333',
                },
              ]}
            >
              {settings.isDarkMode ? '🌙 ダーク' : '☀️ ライト'}
            </Text>
            <View style={styles.previewGrid}>
              <View
                style={[
                  styles.previewGridItem,
                  {
                    backgroundColor: settings.isDarkMode
                      ? '#FFD700'
                      : '#FF9800',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.previewGridIcon,
                    { color: settings.isDarkMode ? '#000000' : '#ffffff' },
                  ]}
                >
                  M
                </Text>
              </View>
              <View
                style={[
                  styles.previewGridItem,
                  {
                    backgroundColor: settings.isDarkMode
                      ? '#FFD700'
                      : '#4CAF50',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.previewGridIcon,
                    { color: settings.isDarkMode ? '#000000' : '#ffffff' },
                  ]}
                >
                  C
                </Text>
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.darkModeToggle,
            {
              backgroundColor: settings.isDarkMode ? '#FFD700' : '#2196F3',
            },
          ]}
          onPress={() =>
            setSettings({ ...settings, isDarkMode: !settings.isDarkMode })
          }
        >
          <Text
            style={[
              styles.darkModeToggleText,
              {
                color: settings.isDarkMode ? '#000000' : '#ffffff',
              },
            ]}
          >
            {settings.isDarkMode ? '🌙 ダークモード' : '☀️ ライトモード'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.darkModeDescription}>
          {settings.isDarkMode
            ? 'エレガントな黒と金色のテーマ。\n目に優しく、バッテリーを節約します。'
            : 'クリーンで明るいテーマ。\n日中の使用に最適です。'}
        </Text>
      </View>
    </View>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'grid':
        return renderGridOrderTab();
      case 'theme':
        return renderThemeTab();
      case 'font':
        return renderFontTab();
      case 'background':
        return renderBackgroundTab();
      case 'darkmode':
        return renderDarkModeTab();
      default:
        return renderGridOrderTab();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>カスタマイズ</Text>
        <View style={styles.headerPlaceholder} />
      </View>

      <View style={styles.tabContainer}>
        {[
          { key: 'grid', title: 'グリッド', icon: '▦' },
          { key: 'theme', title: 'テーマ', icon: '🎨' },
          { key: 'font', title: 'フォント', icon: 'Aa' },
          { key: 'background', title: '背景', icon: '🖼️' },
          { key: 'darkmode', title: 'ダーク', icon: '🌙' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.activeTab]}
            onPress={() => setActiveTab(tab.key as any)}
          >
            <Text style={styles.tabIcon}>{tab.icon}</Text>
            <Text
              style={[
                styles.tabTitle,
                activeTab === tab.key && styles.activeTabTitle,
              ]}
            >
              {tab.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderTabContent()}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          onPress={handleSaveSettings}
          style={[styles.saveButton, isLoading && styles.disabledButton]}
          disabled={isLoading}
        >
          <Text style={styles.saveButtonText}>
            {isLoading ? '保存中...' : '💾 保存'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleResetSettings}
          style={styles.resetButton}
        >
          <Text style={styles.resetButtonText}>🔄 設定をリセット</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  closeButton: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#666666',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  headerPlaceholder: {
    width: 30,
  },
  saveButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  disabledButton: {
    backgroundColor: '#cccccc',
    opacity: 0.6,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#2196F3',
  },
  tabIcon: {
    fontSize: 16,
    marginBottom: 4,
  },
  tabTitle: {
    fontSize: 12,
    color: '#666666',
  },
  activeTabTitle: {
    color: '#2196F3',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
  },
  tabContent: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  gridItemIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  gridItemTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  gridItemPosition: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.3)',
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    width: 20,
    height: 20,
    textAlign: 'center',
    lineHeight: 20,
    borderRadius: 10,
  },
  colorSection: {
    marginBottom: 30,
  },
  colorSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  colorPalette: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  colorOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  selectedColor: {
    borderColor: '#2196F3',
    borderWidth: 3,
  },
  itemColorSection: {
    marginBottom: 20,
    paddingHorizontal: 10,
    paddingVertical: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  itemColorTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  fontSection: {
    marginBottom: 30,
  },
  fontSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  fontOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  fontOption: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#ffffff',
  },
  selectedFontOption: {
    borderColor: '#2196F3',
    backgroundColor: '#e3f2fd',
  },
  fontOptionText: {
    color: '#333333',
  },
  previewSection: {
    marginTop: 20,
    padding: 20,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
  },
  previewTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666666',
    marginBottom: 10,
  },
  previewText: {
    textAlign: 'center',
  },
  backgroundTypeSection: {
    marginBottom: 30,
  },
  backgroundTypes: {
    flexDirection: 'row',
    gap: 10,
  },
  backgroundTypeOption: {
    flex: 1,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  selectedBackgroundType: {
    borderColor: '#2196F3',
    backgroundColor: '#e3f2fd',
  },
  backgroundTypeIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  backgroundTypeTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    backgroundColor: '#ffffff',
  },
  resetButton: {
    backgroundColor: '#ff5722',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  resetButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  // 다크모드 관련 스타일
  darkModeContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  darkModePreview: {
    marginBottom: 30,
  },
  previewBox: {
    width: 200,
    height: 120,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  previewGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  previewGridItem: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewGridIcon: {
    fontSize: 20,
  },
  darkModeToggle: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 25,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  darkModeToggleText: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  darkModeDescription: {
    textAlign: 'center',
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  disabledNotice: {
    backgroundColor: '#fff3cd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  disabledNoticeIcon: {
    fontSize: 24,
  },
  disabledNoticeText: {
    flex: 1,
    color: '#856404',
    fontSize: 13,
    lineHeight: 18,
  },
  disabledSection: {
    opacity: 0.5,
  },
  disabledOption: {
    opacity: 0.4,
  },
});

export default CustomizationScreen;
