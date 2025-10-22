import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    Pressable,
    Vibration,
} from 'react-native';
import { GridItem } from '../types/grid';

interface ItemOptionsModalProps {
    visible: boolean;
    item: GridItem | null;
    isEditMode: boolean;
    onClose: () => void;
    onEnterEditMode: () => void;
    onHideItem: () => void;
    onCustomizeItem: () => void;
}

export const ItemOptionsModal: React.FC<ItemOptionsModalProps> = ({
    visible,
    item,
    isEditMode,
    onClose,
    onEnterEditMode,
    onHideItem,
    onCustomizeItem,
}) => {
    if (!visible || !item) return null;

    const handleOptionPress = (action: () => void) => {
        Vibration.vibrate(50);
        action();
        onClose();
    };

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <Pressable style={styles.overlay} onPress={onClose}>
                <View style={styles.container}>
                    {/* 헤더 */}
                    <View style={styles.header}>
                        <View style={[styles.iconPreview, { backgroundColor: item.color }]}>
                            <Text style={styles.iconText}>{item.icon}</Text>
                        </View>
                        <Text style={styles.title}>{item.title}</Text>
                        <Text style={styles.subtitle}>オプションを選択してください</Text>
                    </View>

                    {/* 옵션 버튼들 */}
                    <View style={styles.optionsContainer}>
                        {!isEditMode && (
                            <TouchableOpacity
                                style={[styles.optionButton, styles.editButton]}
                                onPress={() => handleOptionPress(onEnterEditMode)}
                                activeOpacity={0.8}
                            >
                                <View style={styles.optionIcon}>
                                    <Text style={styles.optionEmoji}>✏️</Text>
                                </View>
                                <View style={styles.optionContent}>
                                    <Text style={styles.optionTitle}>編集モード</Text>
                                    <Text style={styles.optionDescription}>アイコンを自由に配置してカスタマイズ</Text>
                                </View>
                            </TouchableOpacity>
                        )}

                        <TouchableOpacity
                            style={[styles.optionButton, styles.customizeButton]}
                            onPress={() => handleOptionPress(onCustomizeItem)}
                            activeOpacity={0.8}
                        >
                            <View style={styles.optionIcon}>
                                <Text style={styles.optionEmoji}>🎨</Text>
                            </View>
                            <View style={styles.optionContent}>
                                <Text style={styles.optionTitle}>カスタマイズ</Text>
                                <Text style={styles.optionDescription}>色、サイズ、アイコン変更</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.optionButton, styles.hideButton]}
                            onPress={() => handleOptionPress(onHideItem)}
                            activeOpacity={0.8}
                        >
                            <View style={styles.optionIcon}>
                                <Text style={styles.optionEmoji}>👁️‍🗨️</Text>
                            </View>
                            <View style={styles.optionContent}>
                                <Text style={styles.optionTitle}>非表示</Text>
                                <Text style={styles.optionDescription}>このアイコンを画面から非表示</Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    {/* 취소 버튼 */}
                    <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={onClose}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.cancelText}>キャンセル</Text>
                    </TouchableOpacity>
                </View>
            </Pressable>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    container: {
        backgroundColor: '#fff',
        borderRadius: 24,
        width: '100%',
        maxWidth: 340,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 15,
    },
    header: {
        alignItems: 'center',
        paddingTop: 32,
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    iconPreview: {
        width: 80,
        height: 80,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    iconText: {
        fontSize: 40,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
    },
    optionsContainer: {
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    optionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    editButton: {
        backgroundColor: '#E3F2FD',
        borderColor: '#2196F3',
    },
    customizeButton: {
        backgroundColor: '#F3E5F5',
        borderColor: '#9C27B0',
    },
    hideButton: {
        backgroundColor: '#FFEBEE',
        borderColor: '#F44336',
    },
    optionIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    optionEmoji: {
        fontSize: 24,
    },
    optionContent: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    optionDescription: {
        fontSize: 14,
        color: '#666',
        lineHeight: 20,
    },
    cancelButton: {
        margin: 24,
        marginTop: 0,
        padding: 16,
        borderRadius: 16,
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
    },
    cancelText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#666',
    },
});
