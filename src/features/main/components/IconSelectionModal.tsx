import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { GridItem } from '../types/grid';

interface IconSelectionModalProps {
    visible: boolean;
    selectedItem: GridItem | null;
    onClose: () => void;
    onUpdateItem: (updatedItems: GridItem[]) => void;
    gridItems: GridItem[];
}

const EMOJI_LIST = [
    '📝', '📅', '💰', '🎯', '✅', '📊', '📔', '🌟',
    '❤️', '🔥', '💡', '🎨', '🎵', '📷', '🎬', '📚',
    '✈️', '🏠', '🚗', '🍔', '☕', '🎮', '💻', '📱',
    '⚡', '🌈', '🌺', '🎁', '🔔', '📌', '🔖', '🏃',
    '🏋️', '🧘', '🎓', '💼', '👔', '🎤', '🎧', '📖',
    '✏️', '📐', '📈', '📉', '🗂️', '📋', '🌍', '🌙',
    '☀️', '🌤️', '🌧️', '❄️', '🍀', '🦋', '🐶', '🐱',
    '🦁', '🐼', '🐨', '🦊', '🐸', '🍎', '🍊', '🍋',
    '🍌', '🍉', '🍇', '🍓', '🥑', '⚽', '🏀', '🎾',
    '🏐', '🏈', '⚾', '🥎', '🎱',
];

const MATERIAL_ICONS = [
    { name: 'edit-note', label: 'メモ' },
    { name: 'calendar-today', label: 'カレンダー' },
    { name: 'account-balance-wallet', label: '財布' },
    { name: 'flag', label: '目標' },
    { name: 'check-circle', label: 'チェック' },
    { name: 'trending-up', label: 'グラフ' },
    { name: 'book', label: '本' },
    { name: 'home', label: 'ホーム' },
    { name: 'favorite', label: 'ハート' },
    { name: 'star', label: 'スター' },
    { name: 'settings', label: '設定' },
    { name: 'notifications', label: '通知' },
    { name: 'email', label: 'メール' },
    { name: 'phone', label: '電話' },
    { name: 'person', label: '人' },
    { name: 'search', label: '検索' },
    { name: 'camera', label: 'カメラ' },
    { name: 'location-on', label: '場所' },
    { name: 'music-note', label: '音楽' },
    { name: 'movie', label: '映画' },
    { name: 'fitness-center', label: '運動' },
    { name: 'restaurant', label: '食事' },
    { name: 'local-cafe', label: 'カフェ' },
    { name: 'shopping-cart', label: '買い物' },
    { name: 'flight', label: '飛行機' },
    { name: 'directions-car', label: '車' },
    { name: 'lightbulb', label: '電球' },
    { name: 'palette', label: 'パレット' },
    { name: 'emoji-events', label: 'トロフィー' },
    { name: 'school', label: '学校' },
    { name: 'work', label: '仕事' },
    { name: 'pets', label: 'ペット' },
];

export const IconSelectionModal: React.FC<IconSelectionModalProps> = ({
    visible,
    selectedItem,
    onClose,
    onUpdateItem,
    gridItems,
}) => {
    if (!visible || !selectedItem) return null;

    const handleEmojiSelect = (emoji: string) => {
        const updatedItems = gridItems.map((item) =>
            item.id === selectedItem.id
                ? {
                    ...item,
                    icon: emoji,
                    iconType: 'emoji' as const,
                }
                : item
        );
        onUpdateItem(updatedItems);
        onClose();
        Alert.alert('完了', 'アイコンが変更されました！');
    };

    const handleMaterialIconSelect = (iconName: string) => {
        const updatedItems = gridItems.map((item) =>
            item.id === selectedItem.id
                ? {
                    ...item,
                    iconType: 'material' as const,
                    materialIconName: iconName,
                }
                : item
        );
        onUpdateItem(updatedItems);
        onClose();
        Alert.alert('完了', 'アイコンが変更されました！');
    };

    const handleNoIconSelect = () => {
        const updatedItems = gridItems.map((item) =>
            item.id === selectedItem.id
                ? {
                    ...item,
                    icon: selectedItem.title.charAt(0),
                    iconType: 'text' as const,
                }
                : item
        );
        onUpdateItem(updatedItems);
        onClose();
        Alert.alert('完了', 'テキストアイコンに変更されました！');
    };

    return (
        <View style={styles.overlay}>
            <TouchableOpacity style={styles.backdrop} onPress={onClose} />
            <View style={styles.container}>
                <Text style={styles.title}>アイコン選択</Text>

                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={true}
                >
                    {/* 이모지 섹션 */}
                    <Text style={styles.sectionTitle}>📱 絵文字</Text>
                    <View style={styles.emojiGrid}>
                        {EMOJI_LIST.map((emoji, index) => (
                            <TouchableOpacity
                                key={`emoji-${index}`}
                                style={styles.emojiOption}
                                onPress={() => handleEmojiSelect(emoji)}
                            >
                                <Text style={styles.emojiText}>{emoji}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Material Icons 섹션 */}
                    <Text style={styles.sectionTitle}>🎨 Material Icons</Text>
                    <View style={styles.materialGrid}>
                        {MATERIAL_ICONS.map((icon) => (
                            <TouchableOpacity
                                key={icon.name}
                                style={styles.materialOption}
                                onPress={() => handleMaterialIconSelect(icon.name)}
                            >
                                <MaterialIcons
                                    name={icon.name as any}
                                    size={32}
                                    color="#2196F3"
                                />
                                <Text style={styles.materialLabel}>{icon.label}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* 없음 옵션 */}
                    <TouchableOpacity
                        style={styles.noIconOption}
                        onPress={handleNoIconSelect}
                    >
                        <Text style={styles.noIconText}>
                            アイコンなし (テキスト表示)
                        </Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2000,
    },
    backdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    container: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 24,
        width: '85%',
        maxWidth: 400,
        height: '85%',
        maxHeight: 700,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: '#333',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 16,
        marginBottom: 12,
    },
    emojiGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        gap: 8,
        paddingBottom: 16,
    },
    emojiOption: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        backgroundColor: '#f9f9f9',
    },
    emojiText: {
        fontSize: 28,
    },
    materialGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        gap: 12,
        paddingBottom: 16,
    },
    materialOption: {
        alignItems: 'center',
        padding: 8,
        borderRadius: 8,
        backgroundColor: '#f9f9f9',
        minWidth: 70,
    },
    materialLabel: {
        fontSize: 10,
        color: '#666',
        marginTop: 4,
    },
    noIconOption: {
        backgroundColor: '#e3f2fd',
        padding: 16,
        borderRadius: 12,
        marginTop: 16,
        alignItems: 'center',
    },
    noIconText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2196F3',
    },
});

