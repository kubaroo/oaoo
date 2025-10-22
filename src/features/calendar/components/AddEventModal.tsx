import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    TextInput,
    Switch,
    ScrollView,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';

interface AddEventModalProps {
    visible: boolean;
    selectedDate: Date | null;
    onClose: () => void;
    onSave: (eventData: any) => void;
}

export const AddEventModal: React.FC<AddEventModalProps> = ({
    visible,
    selectedDate,
    onClose,
    onSave,
}) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [isAllDay, setIsAllDay] = useState(false);
    const [location, setLocation] = useState('');
    const [color, setColor] = useState('#2196F3');

    const handleSave = () => {
        if (!title.trim()) {
            Alert.alert('エラー', 'タイトルを入力してください');
            return;
        }

        if (!selectedDate) {
            Alert.alert('エラー', '日付を選択してください');
            return;
        }

        const eventData = {
            title: title.trim(),
            description: description.trim(),
            startDate: selectedDate.toISOString(),
            endDate: selectedDate.toISOString(),
            isAllDay,
            location: location.trim(),
            color,
        };

        onSave(eventData);

        // 초기화
        setTitle('');
        setDescription('');
        setIsAllDay(false);
        setLocation('');
        setColor('#2196F3');
    };

    const COLORS = [
        '#2196F3',
        '#4CAF50',
        '#FF9800',
        '#F44336',
        '#9C27B0',
        '#00BCD4',
    ];

    if (!visible) return null;

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.container}>
                    {/* 헤더 */}
                    <View style={styles.header}>
                        <Text style={styles.title}>予定追加</Text>
                        <TouchableOpacity onPress={onClose}>
                            <MaterialIcons name="close" size={24} color="#666" />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.content}>
                        {/* 제목 */}
                        <View style={styles.field}>
                            <Text style={styles.label}>タイトル *</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="予定のタイトルを入力"
                                value={title}
                                onChangeText={setTitle}
                            />
                        </View>

                        {/* 설명 */}
                        <View style={styles.field}>
                            <Text style={styles.label}>説明</Text>
                            <TextInput
                                style={[styles.input, styles.textArea]}
                                placeholder="詳細を入力（任意）"
                                value={description}
                                onChangeText={setDescription}
                                multiline
                                numberOfLines={3}
                            />
                        </View>

                        {/* 장소 */}
                        <View style={styles.field}>
                            <Text style={styles.label}>場所</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="場所を入力（任意）"
                                value={location}
                                onChangeText={setLocation}
                            />
                        </View>

                        {/* 종일 */}
                        <View style={styles.switchField}>
                            <Text style={styles.label}>終日</Text>
                            <Switch
                                value={isAllDay}
                                onValueChange={setIsAllDay}
                                trackColor={{ false: '#ccc', true: '#2196F3' }}
                            />
                        </View>

                        {/* 색상 선택 */}
                        <View style={styles.field}>
                            <Text style={styles.label}>カラー</Text>
                            <View style={styles.colorRow}>
                                {COLORS.map((c) => (
                                    <TouchableOpacity
                                        key={c}
                                        style={[
                                            styles.colorOption,
                                            { backgroundColor: c },
                                            color === c && styles.selectedColor,
                                        ]}
                                        onPress={() => setColor(c)}
                                    >
                                        {color === c && (
                                            <MaterialIcons name="check" size={20} color="#fff" />
                                        )}
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </ScrollView>

                    {/* 저장 버튼 */}
                    <View style={styles.footer}>
                        <LinearGradient
                            colors={['#667eea', '#764ba2']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.saveButton}
                        >
                            <TouchableOpacity
                                style={styles.saveButtonInner}
                                onPress={handleSave}
                            >
                                <MaterialIcons name="save" size={20} color="#fff" />
                                <Text style={styles.saveButtonText}>保存</Text>
                            </TouchableOpacity>
                        </LinearGradient>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'flex-end',
    },
    container: {
        backgroundColor: '#ffffff',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        maxHeight: '90%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -8 },
        shadowOpacity: 0.2,
        shadowRadius: 24,
        elevation: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 24,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f5f9',
        backgroundColor: '#fafbfc',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#1a202c',
        textShadowColor: 'rgba(0, 0, 0, 0.1)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
    content: {
        padding: 24,
        backgroundColor: '#ffffff',
    },
    field: {
        marginBottom: 24,
    },
    label: {
        fontSize: 16,
        fontWeight: '700',
        color: '#4a5568',
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    input: {
        borderWidth: 2,
        borderColor: '#e2e8f0',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 16,
        backgroundColor: '#f8fafc',
        color: '#2d3748',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    textArea: {
        minHeight: 100,
        textAlignVertical: 'top',
        paddingTop: 14,
    },
    switchField: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
        backgroundColor: '#f8fafc',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    colorRow: {
        flexDirection: 'row',
        gap: 16,
        flexWrap: 'wrap',
    },
    colorOption: {
        width: 52,
        height: 52,
        borderRadius: 26,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: 'transparent',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
    },
    selectedColor: {
        borderColor: '#ffffff',
        transform: [{ scale: 1.1 }],
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 10,
    },
    footer: {
        paddingHorizontal: 24,
        paddingVertical: 20,
        borderTopWidth: 1,
        borderTopColor: '#f1f5f9',
        backgroundColor: '#fafbfc',
    },
    saveButton: {
        borderRadius: 20,
        shadowColor: '#667eea',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    saveButtonInner: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        paddingHorizontal: 24,
        gap: 8,
    },
    saveButtonText: {
        fontSize: 18,
        fontWeight: '800',
        color: '#ffffff',
        textShadowColor: 'rgba(0, 0, 0, 0.2)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
});

