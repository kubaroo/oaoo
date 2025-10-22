import { ItemDefinition } from '../types/grid';

export const DEFAULT_ITEM_SIZE = 90; // 3열에 맞게 크기 조정

export const DEFAULT_ITEMS: ItemDefinition[] = [
  // 기본 아이템들
  {
    id: 'memo',
    title: 'メモ',
    icon: '📝',
    iconType: 'emoji',
    materialIconName: 'edit-note',
    color: '#FF9800',
    textColor: '#FFFFFF',
    size: DEFAULT_ITEM_SIZE,
    fontSize: 40,
  },
  {
    id: 'calendar',
    title: 'カレンダー',
    icon: '📅',
    iconType: 'emoji',
    materialIconName: 'calendar-today',
    color: '#4CAF50',
    textColor: '#FFFFFF',
    size: DEFAULT_ITEM_SIZE,
    fontSize: 40,
  },
  {
    id: 'household',
    title: '家計簿',
    icon: '💰',
    iconType: 'emoji',
    materialIconName: 'account-balance-wallet',
    color: '#9C27B0',
    textColor: '#FFFFFF',
    size: DEFAULT_ITEM_SIZE,
    fontSize: 40,
  },
];

export const ADDITIONAL_ITEMS: ItemDefinition[] = [
  {
    id: 'goal',
    title: '目標',
    icon: '🎯',
    iconType: 'emoji',
    materialIconName: 'flag',
    color: '#FF5722',
    textColor: '#FFFFFF',
    size: DEFAULT_ITEM_SIZE,
    fontSize: 40,
  },
  {
    id: 'ai-chat',
    title: 'AI チャット',
    icon: '🤖',
    iconType: 'emoji',
    materialIconName: 'smart-toy',
    color: '#9C27B0',
    textColor: '#FFFFFF',
    size: DEFAULT_ITEM_SIZE,
    fontSize: 40,
  },
  {
    id: 'diary',
    title: '日記',
    icon: '📖',
    iconType: 'emoji',
    materialIconName: 'book',
    color: '#FF9800',
    textColor: '#FFFFFF',
    size: DEFAULT_ITEM_SIZE,
    fontSize: 40,
  },
  {
    id: 'todo',
    title: 'やること',
    icon: '✅',
    iconType: 'emoji',
    materialIconName: 'check-circle',
    color: '#00BCD4',
    textColor: '#FFFFFF',
    size: DEFAULT_ITEM_SIZE,
    fontSize: 40,
  },
  {
    id: 'habit',
    title: '習慣',
    icon: '📊',
    iconType: 'emoji',
    materialIconName: 'trending-up',
    color: '#8BC34A',
    textColor: '#FFFFFF',
    size: DEFAULT_ITEM_SIZE,
    fontSize: 40,
  },
  {
    id: 'diary',
    title: '日記',
    icon: '📔',
    iconType: 'emoji',
    materialIconName: 'book',
    color: '#FFC107',
    textColor: '#FFFFFF',
    size: DEFAULT_ITEM_SIZE,
    fontSize: 40,
  },
];

export const ALL_AVAILABLE_ITEMS: ItemDefinition[] = [
  ...DEFAULT_ITEMS,
  ...ADDITIONAL_ITEMS,
];

