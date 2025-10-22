import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    Switch,
    Platform,
} from 'react-native';
import { Goal } from '../../../shared/types';

interface GoalFormProps {
    initialGoal?: Goal;
    onSave: (goalData: Partial<Goal>) => void;
    onCancel: () => void;
    isDarkMode: boolean;
}

const GoalForm: React.FC<GoalFormProps> = ({
    initialGoal,
    onSave,
    onCancel,
    isDarkMode,
}) => {
    const [title, setTitle] = useState(initialGoal?.title || '');
    const [description, setDescription] = useState(initialGoal?.description || '');
    const [targetDate, setTargetDate] = useState(
        initialGoal?.targetDate
            ? new Date(initialGoal.targetDate).toISOString().split('T')[0]
            : ''
    );
    const [category, setCategory] = useState(initialGoal?.category || '');
    const [reminder, setReminder] = useState(initialGoal?.reminder || false);
    const [reminderTime, setReminderTime] = useState(
        initialGoal?.reminderTime || ''
    );

    const handleSave = () => {
        if (!title.trim()) {
            alert('목표 제목을 입력してください');
            return;
        }

        onSave({
            title: title.trim(),
            description: description.trim() || undefined,
            targetDate: targetDate ? new Date(targetDate).toISOString() : undefined,
            category: category.trim() || undefined,
            reminder,
            reminderTime: reminder && reminderTime ? reminderTime : undefined,
        });
    };

    return (
        <ScrollView
            style={[
                styles.container,
                { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
            ]}
        >
            <View style={styles.form}>
                {/* 제목 */}
                <View style={styles.inputGroup}>
                    <Text
                        style={[
                            styles.label,
                            { color: isDarkMode ? '#FFFFFF' : '#333333' },
                        ]}
                    >
                        目標タイトル *
                    </Text>
                    <TextInput
                        style={[
                            styles.input,
                            {
                                backgroundColor: isDarkMode ? '#2C2C2E' : '#F5F5F5',
                                color: isDarkMode ? '#FFFFFF' : '#000000',
                            },
                        ]}
                        placeholder="例: 10kg減量"
                        placeholderTextColor={isDarkMode ? '#8E8E93' : '#999999'}
                        value={title}
                        onChangeText={setTitle}
                    />
                </View>

                {/* 내용 */}
                <View style={styles.inputGroup}>
                    <Text
                        style={[
                            styles.label,
                            { color: isDarkMode ? '#FFFFFF' : '#333333' },
                        ]}
                    >
                        目標内容
                    </Text>
                    <TextInput
                        style={[
                            styles.textArea,
                            {
                                backgroundColor: isDarkMode ? '#2C2C2E' : '#F5F5F5',
                                color: isDarkMode ? '#FFFFFF' : '#000000',
                            },
                        ]}
                        placeholder="詳細な説明を入力してください"
                        placeholderTextColor={isDarkMode ? '#8E8E93' : '#999999'}
                        value={description}
                        onChangeText={setDescription}
                        multiline
                        numberOfLines={4}
                    />
                </View>

                {/* 목표 날짜 */}
                <View style={styles.inputGroup}>
                    <Text
                        style={[
                            styles.label,
                            { color: isDarkMode ? '#FFFFFF' : '#333333' },
                        ]}
                    >
                        目標達成日
                    </Text>
                    <TextInput
                        style={[
                            styles.input,
                            {
                                backgroundColor: isDarkMode ? '#2C2C2E' : '#F5F5F5',
                                color: isDarkMode ? '#FFFFFF' : '#000000',
                            },
                        ]}
                        placeholder="YYYY-MM-DD"
                        placeholderTextColor={isDarkMode ? '#8E8E93' : '#999999'}
                        value={targetDate}
                        onChangeText={setTargetDate}
                    />
                </View>

                {/* 카테고리 */}
                <View style={styles.inputGroup}>
                    <Text
                        style={[
                            styles.label,
                            { color: isDarkMode ? '#FFFFFF' : '#333333' },
                        ]}
                    >
                        カテゴリー
                    </Text>
                    <View style={styles.categoryButtons}>
                        {['健康', '学習', '仕事', '趣味', '財政'].map((cat) => (
                            <TouchableOpacity
                                key={cat}
                                style={[
                                    styles.categoryButton,
                                    category === cat && styles.categoryButtonActive,
                                    {
                                        backgroundColor:
                                            category === cat
                                                ? '#2196F3'
                                                : isDarkMode
                                                    ? '#2C2C2E'
                                                    : '#F5F5F5',
                                    },
                                ]}
                                onPress={() => setCategory(cat)}
                            >
                                <Text
                                    style={[
                                        styles.categoryButtonText,
                                        {
                                            color:
                                                category === cat
                                                    ? '#FFFFFF'
                                                    : isDarkMode
                                                        ? '#FFFFFF'
                                                        : '#333333',
                                        },
                                    ]}
                                >
                                    {cat}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* 리마인더 */}
                <View style={styles.inputGroup}>
                    <View style={styles.switchRow}>
                        <Text
                            style={[
                                styles.label,
                                { color: isDarkMode ? '#FFFFFF' : '#333333' },
                            ]}
                        >
                            リマインダー
                        </Text>
                        <Switch value={reminder} onValueChange={setReminder} />
                    </View>
                    {reminder && (
                        <TextInput
                            style={[
                                styles.input,
                                {
                                    backgroundColor: isDarkMode ? '#2C2C2E' : '#F5F5F5',
                                    color: isDarkMode ? '#FFFFFF' : '#000000',
                                    marginTop: 8,
                                },
                            ]}
                            placeholder="HH:MM (例: 09:00)"
                            placeholderTextColor={isDarkMode ? '#8E8E93' : '#999999'}
                            value={reminderTime}
                            onChangeText={setReminderTime}
                        />
                    )}
                </View>

                {/* 버튼 */}
                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={[styles.button, styles.cancelButton]}
                        onPress={onCancel}
                    >
                        <Text style={styles.cancelButtonText}>キャンセル</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.button, styles.saveButton]}
                        onPress={handleSave}
                    >
                        <Text style={styles.saveButtonText}>保存</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    form: {
        padding: 20,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    input: {
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
    },
    textArea: {
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        minHeight: 100,
        textAlignVertical: 'top',
    },
    categoryButtons: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    categoryButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 16,
    },
    categoryButtonActive: {
        backgroundColor: '#2196F3',
    },
    categoryButtonText: {
        fontSize: 14,
        fontWeight: '500',
    },
    switchRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 20,
    },
    button: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: '#E0E0E0',
    },
    saveButton: {
        backgroundColor: '#2196F3',
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#666666',
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
});

export default GoalForm;


