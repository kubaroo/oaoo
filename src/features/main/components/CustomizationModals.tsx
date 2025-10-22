import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';

interface SizePickerModalProps {
    visible: boolean;
    selectedSize: number;
    onClose: () => void;
    onSelectSize: (size: number) => void;
}

export const SizePickerModal: React.FC<SizePickerModalProps> = ({
    visible,
    selectedSize,
    onClose,
    onSelectSize,
}) => {
    if (!visible) return null;

    const sizes = [70, 80, 90, 100, 110, 120]; // 3열에 맞게 조정

    return (
        <View style={styles.overlay}>
            <TouchableOpacity style={styles.backdrop} onPress={onClose} />
            <View style={styles.container}>
                <Text style={styles.title}>アイコンサイズ</Text>
                <View style={styles.optionsContainer}>
                    {sizes.map((size) => (
                        <TouchableOpacity
                            key={size}
                            style={[
                                styles.option,
                                selectedSize === size && styles.selectedOption,
                            ]}
                            onPress={() => {
                                onSelectSize(size);
                                onClose();
                            }}
                        >
                            <Text
                                style={[
                                    styles.optionText,
                                    selectedSize === size && styles.selectedOptionText,
                                ]}
                            >
                                {size}px
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </View>
    );
};

interface FontSizePickerModalProps {
    visible: boolean;
    selectedFontSize: number;
    onClose: () => void;
    onSelectFontSize: (fontSize: number) => void;
}

export const FontSizePickerModal: React.FC<FontSizePickerModalProps> = ({
    visible,
    selectedFontSize,
    onClose,
    onSelectFontSize,
}) => {
    if (!visible) return null;

    const fontSizes = [24, 28, 32, 36, 40, 44, 48];

    return (
        <View style={styles.overlay}>
            <TouchableOpacity style={styles.backdrop} onPress={onClose} />
            <View style={styles.container}>
                <Text style={styles.title}>フォントサイズ</Text>
                <View style={styles.optionsContainer}>
                    {fontSizes.map((fontSize) => (
                        <TouchableOpacity
                            key={fontSize}
                            style={[
                                styles.option,
                                selectedFontSize === fontSize && styles.selectedOption,
                            ]}
                            onPress={() => {
                                onSelectFontSize(fontSize);
                                onClose();
                            }}
                        >
                            <Text
                                style={[
                                    styles.optionText,
                                    { fontSize: Math.min(fontSize * 0.5, 24) },
                                    selectedFontSize === fontSize && styles.selectedOptionText,
                                ]}
                            >
                                {fontSize}px
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </View>
    );
};

interface IconTypePickerModalProps {
    visible: boolean;
    selectedIconType: 'emoji' | 'material' | 'text';
    onClose: () => void;
    onSelectIconType: (iconType: 'emoji' | 'material' | 'text') => void;
}

export const IconTypePickerModal: React.FC<IconTypePickerModalProps> = ({
    visible,
    selectedIconType,
    onClose,
    onSelectIconType,
}) => {
    if (!visible) return null;

    const iconTypes: Array<{ value: 'emoji' | 'material' | 'text'; label: string }> = [
        { value: 'emoji', label: '絵文字' },
        { value: 'material', label: 'Material Icons' },
        { value: 'text', label: 'テキスト' },
    ];

    return (
        <View style={styles.overlay}>
            <TouchableOpacity style={styles.backdrop} onPress={onClose} />
            <View style={styles.container}>
                <Text style={styles.title}>アイコンタイプ</Text>
                <View style={styles.optionsContainer}>
                    {iconTypes.map((type) => (
                        <TouchableOpacity
                            key={type.value}
                            style={[
                                styles.option,
                                styles.wideOption,
                                selectedIconType === type.value && styles.selectedOption,
                            ]}
                            onPress={() => {
                                onSelectIconType(type.value);
                                onClose();
                            }}
                        >
                            <Text
                                style={[
                                    styles.optionText,
                                    selectedIconType === type.value && styles.selectedOptionText,
                                ]}
                            >
                                {type.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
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
        width: '80%',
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
        marginBottom: 16,
        textAlign: 'center',
    },
    optionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        justifyContent: 'center',
    },
    option: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 12,
        backgroundColor: '#f5f5f5',
        minWidth: 80,
        alignItems: 'center',
    },
    wideOption: {
        width: '100%',
    },
    selectedOption: {
        backgroundColor: '#2196F3',
    },
    optionText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    selectedOptionText: {
        color: '#fff',
    },
});

