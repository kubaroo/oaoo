import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
} from 'react-native';
import { GridItem } from '../types/grid';

interface CustomizationMenuProps {
    visible: boolean;
    selectedItem: GridItem | null;
    onClose: () => void;
    onChangeName: (name: string) => void;
    onSelectBackgroundColor: () => void;
    onSelectTextColor: () => void;
    onSelectSize: () => void;
    onSelectFontSize: () => void;
    onSelectIcon: () => void;
}

export const CustomizationMenu: React.FC<CustomizationMenuProps> = ({
    visible,
    selectedItem,
    onClose,
    onChangeName,
    onSelectBackgroundColor,
    onSelectTextColor,
    onSelectSize,
    onSelectFontSize,
    onSelectIcon,
}) => {
    if (!visible || !selectedItem) return null;

    return (
        <View style={styles.overlay}>
            <TouchableOpacity style={styles.backdrop} onPress={onClose} />
            <View style={styles.container}>
                <Text style={styles.title}>{selectedItem.title} の設定</Text>

                {/* 名前変更 */}
                <View style={styles.section}>
                    <Text style={styles.label}>名前</Text>
                    <TextInput
                        style={styles.input}
                        value={selectedItem.title}
                        onChangeText={onChangeName}
                        placeholder="名前を入力"
                    />
                </View>

                {/* オプションボタン */}
                <View style={styles.optionsGrid}>
                    <TouchableOpacity
                        style={styles.optionButton}
                        onPress={onSelectBackgroundColor}
                    >
                        <View style={[styles.colorPreview, { backgroundColor: selectedItem.color }]} />
                        <Text style={styles.optionText}>背景色</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.optionButton}
                        onPress={onSelectTextColor}
                    >
                        <View style={[styles.colorPreview, { backgroundColor: selectedItem.textColor || '#FFF' }]} />
                        <Text style={styles.optionText}>文字色</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.optionButton}
                        onPress={onSelectSize}
                    >
                        <Text style={styles.optionIcon}>📏</Text>
                        <Text style={styles.optionText}>サイズ</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.optionButton}
                        onPress={onSelectFontSize}
                    >
                        <Text style={styles.optionIcon}>🔤</Text>
                        <Text style={styles.optionText}>フォント</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.optionButton}
                        onPress={onSelectIcon}
                    >
                        <Text style={styles.optionIcon}>{selectedItem.icon}</Text>
                        <Text style={styles.optionText}>アイコン</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Text style={styles.closeButtonText}>閉じる</Text>
                </TouchableOpacity>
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
        maxWidth: 400,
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
        marginBottom: 20,
        textAlign: 'center',
    },
    section: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 12,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#f5f5f5',
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 20,
    },
    optionButton: {
        width: '30%',
        aspectRatio: 1,
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 12,
    },
    optionIcon: {
        fontSize: 32,
        marginBottom: 4,
    },
    optionText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#333',
        textAlign: 'center',
    },
    colorPreview: {
        width: 32,
        height: 32,
        borderRadius: 16,
        marginBottom: 4,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    closeButton: {
        backgroundColor: '#2196F3',
        borderRadius: 12,
        padding: 14,
        alignItems: 'center',
    },
    closeButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});


