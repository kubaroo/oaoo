import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { ALL_AVAILABLE_ITEMS } from '../constants/defaultItems';
import { GridItem } from '../types/grid';

interface AddItemModalProps {
    visible: boolean;
    gridItems: GridItem[];
    onClose: () => void;
    onAddItem: (itemId: string) => void;
}

export const AddItemModal: React.FC<AddItemModalProps> = ({
    visible,
    gridItems,
    onClose,
    onAddItem,
}) => {
    if (!visible) return null;

    // 아이템별 설명
    const descriptions: { [key: string]: string } = {
        memo: 'メモを記録',
        calendar: 'スケジュール管理',
        household: '家計簿管理',
        goal: 'AI分析で目標達成',
        todo: 'タスク管理',
        habit: '習慣トラッカー',
        diary: '日々の記録',
    };

    return (
        <View style={styles.overlay}>
            <TouchableOpacity style={styles.backdrop} onPress={onClose} />
            <View style={styles.container}>
                <Text style={styles.title}>機能を追加</Text>
                <ScrollView style={styles.scrollView}>
                    <View style={styles.grid}>
                        {ALL_AVAILABLE_ITEMS.map((item) => {
                            // 이미 바탕화면에 있는지 확인
                            const isAdded = gridItems.some(
                                (gridItem) => gridItem.id === item.id
                            );

                            return (
                                <TouchableOpacity
                                    key={item.id}
                                    style={[
                                        styles.option,
                                        isAdded && styles.optionDisabled,
                                    ]}
                                    onPress={() => !isAdded && onAddItem(item.id)}
                                    disabled={isAdded}
                                >
                                    <View
                                        style={[
                                            styles.iconContainer,
                                            { backgroundColor: isAdded ? '#ccc' : item.color },
                                        ]}
                                    >
                                        <Text style={styles.iconText}>{item.icon}</Text>
                                    </View>
                                    <Text style={styles.itemName}>{item.title}</Text>
                                    <Text style={styles.description}>
                                        {isAdded ? '追加済み' : descriptions[item.id] || item.title}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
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
        maxHeight: '80%',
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
        maxHeight: 400,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 16,
        paddingBottom: 16,
    },
    option: {
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        backgroundColor: '#f5f5f5',
        width: 140,
    },
    optionDisabled: {
        opacity: 0.5,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    iconText: {
        fontSize: 32,
    },
    itemName: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 4,
        textAlign: 'center',
    },
    description: {
        fontSize: 12,
        color: '#666',
        textAlign: 'center',
    },
});


