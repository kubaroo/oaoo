import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface IconPickerModalProps {
    visible: boolean;
    onClose: () => void;
    onSelectEmoji: (emoji: string) => void;
    onSelectMaterialIcon: (iconName: string) => void;
}

const EMOJI_LIST = [
    '📝', '📅', '💰', '🎯', '✅', '📊', '📔', '🌟',
    '❤️', '🔥', '💡', '🎨', '🎵', '📷', '🎬', '📚',
    '✈️', '🏠', '🚗', '🍔', '☕', '🎮', '💻', '📱',
    '⚡', '🌈', '🎁', '🎉', '🎊', '🎈', '🎀', '🎂',
    '🍕', '🍎', '🍇', '🍉', '🍊', '🍋', '🍌', '🍍',
    '🥤', '🍹', '🍺', '🍻', '🥂', '🍷', '🥃', '🍸',
    '⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏉', '🎱',
    '🏓', '🏸', '🥊', '🥋', '🥅', '⛳', '⛸️', '🎣',
    '🎽', '🎿', '🛷', '🥌', '🎯', '🎪', '🎭', '🎨',
    '🎬', '🎤', '🎧', '🎼', '🎹', '🥁', '🎷', '🎺',
    '🎸', '🎻', '🎲', '🎯', '🎳', '🎮', '🎰', '🧩',
];

const MATERIAL_ICON_LIST = [
    'home', 'favorite', 'star', 'settings', 'account-circle',
    'search', 'shopping-cart', 'work', 'schedule', 'event',
    'info', 'help', 'lock', 'key', 'vpn-key',
    'visibility', 'delete', 'edit', 'create', 'add',
    'remove', 'done', 'check', 'close', 'cancel',
    'save', 'bookmark', 'label', 'lightbulb', 'dashboard',
    'trending-up', 'show-chart', 'assessment', 'pie-chart', 'bar-chart',
    'attach-money', 'account-balance', 'credit-card', 'payment', 'receipt',
    'mail', 'message', 'chat', 'notifications', 'phone',
    'camera', 'photo', 'image', 'videocam', 'music-note',
    'headset', 'mic', 'volume-up', 'play-arrow', 'pause',
    'stop', 'fast-forward', 'fast-rewind', 'skip-next', 'skip-previous',
    'fitness-center', 'restaurant', 'local-cafe', 'local-dining', 'cake',
    'directions-car', 'directions-bus', 'flight', 'directions-bike', 'directions-walk',
    'hotel', 'local-hotel', 'beach-access', 'pool', 'spa',
    'wb-sunny', 'wb-cloudy', 'ac-unit', 'opacity', 'gradient',
];

export const IconPickerModal: React.FC<IconPickerModalProps> = ({
    visible,
    onClose,
    onSelectEmoji,
    onSelectMaterialIcon,
}) => {
    if (!visible) return null;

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
                                onPress={() => {
                                    onSelectEmoji(emoji);
                                    onClose();
                                }}
                            >
                                <Text style={styles.emojiText}>{emoji}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Material Icons 섹션 */}
                    <Text style={styles.sectionTitle}>🎨 Material Icons</Text>
                    <View style={styles.iconGrid}>
                        {MATERIAL_ICON_LIST.map((iconName, index) => (
                            <TouchableOpacity
                                key={`icon-${index}`}
                                style={styles.iconOption}
                                onPress={() => {
                                    onSelectMaterialIcon(iconName);
                                    onClose();
                                }}
                            >
                                <MaterialIcons name={iconName as any} size={32} color="#333" />
                                <Text style={styles.iconLabel} numberOfLines={1}>
                                    {iconName}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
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
        zIndex: 1000,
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
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        width: '90%',
        maxWidth: 500,
        height: '85%',
        maxHeight: 700,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 16,
        textAlign: 'center',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 16,
        marginBottom: 12,
        color: '#333',
    },
    emojiGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        justifyContent: 'center',
    },
    emojiOption: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        backgroundColor: '#f5f5f5',
    },
    emojiText: {
        fontSize: 28,
    },
    iconGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        justifyContent: 'center',
    },
    iconOption: {
        width: 80,
        height: 80,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        backgroundColor: '#f5f5f5',
        padding: 8,
    },
    iconLabel: {
        fontSize: 10,
        color: '#666',
        textAlign: 'center',
        marginTop: 4,
    },
});


