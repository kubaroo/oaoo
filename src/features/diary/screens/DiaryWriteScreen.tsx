import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { CustomSettings } from '../../../shared/types';

interface DiaryWriteScreenProps {
    userId: string;
    onClose: () => void;
    onSave: (diary: { title: string; content: string; date: string }) => void;
    customSettings?: CustomSettings | null;
    initialDate?: Date;
}

const getColors = (isDarkMode: boolean) => ({
    background: isDarkMode ? '#000000' : '#f5f5f5',
    gradientStart: isDarkMode ? '#1a1a2e' : '#667eea',
    gradientEnd: isDarkMode ? '#16213e' : '#764ba2',
    headerText: '#fff',
    surface: isDarkMode ? '#1a1a2e' : '#ffffff',
    text: isDarkMode ? '#e2e8f0' : '#333333',
    textSecondary: isDarkMode ? '#a0aec0' : '#666666',
    inputBackground: isDarkMode ? '#2d3748' : '#f8f9fa',
    inputBorder: isDarkMode ? '#4a5568' : '#e2e8f0',
    inputFocus: isDarkMode ? '#FFD700' : '#FF9800',
    saveButton: isDarkMode ? '#FFD700' : '#FF9800',
    saveButtonText: isDarkMode ? '#000000' : '#ffffff',
    cancelButton: isDarkMode ? '#4a5568' : '#6c757d',
    cancelButtonText: isDarkMode ? '#e2e8f0' : '#ffffff',
});

export const DiaryWriteScreen: React.FC<DiaryWriteScreenProps> = ({
    userId,
    onClose,
    onSave,
    customSettings,
    initialDate = new Date(),
}) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [date, setDate] = useState(initialDate.toISOString().split('T')[0]);
    const [isSaving, setIsSaving] = useState(false);

    const isDarkMode = customSettings?.isDarkMode || false;
    const colors = getColors(isDarkMode);

    // 스와이프 제스처 설정
    const swipeGesture = Gesture.Pan()
        .onEnd((event) => {
            // 오른쪽으로 스와이프 (velocityX > 0이고 거리가 충분할 때)
            if (event.velocityX > 500 && event.translationX > 100) {
                handleCancel();
            }
        })
        .runOnJS(true);

    const handleSave = async () => {
        if (!title.trim()) {
            Alert.alert('제목 필요', '일기 제목을 입력해주세요.');
            return;
        }

        if (!content.trim()) {
            Alert.alert('내용 필요', '일기 내용을 입력해주세요.');
            return;
        }

        setIsSaving(true);
        try {
            await onSave({
                title: title.trim(),
                content: content.trim(),
                date,
            });
            Alert.alert('저장 완료', '일기가 저장되었습니다.');
            onClose();
        } catch (error) {
            console.error('일기 저장 오류:', error);
            Alert.alert('저장 실패', '일기 저장에 실패했습니다.');
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        if (title.trim() || content.trim()) {
            Alert.alert(
                '작성 취소',
                '작성 중인 내용이 있습니다. 정말 취소하시겠습니까?',
                [
                    { text: '계속 작성', style: 'cancel' },
                    { text: '취소', style: 'destructive', onPress: onClose },
                ]
            );
        } else {
            onClose();
        }
    };

    return (
        <GestureDetector gesture={swipeGesture}>
            <LinearGradient
                colors={[colors.gradientStart, colors.gradientEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.container}
            >
                <SafeAreaView style={styles.safeArea}>
                    {/* 헤더 */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={handleCancel} style={styles.backButton}>
                            <MaterialIcons name="arrow-back" size={24} color={colors.headerText} />
                        </TouchableOpacity>
                        <Text style={[styles.headerTitle, { color: colors.headerText }]}>일기 작성</Text>
                        <TouchableOpacity
                            onPress={handleSave}
                            style={[styles.saveButton, { backgroundColor: colors.saveButton }]}
                            disabled={isSaving}
                        >
                            <Text style={[styles.saveButtonText, { color: colors.saveButtonText }]}>
                                {isSaving ? '저장 중...' : '저장'}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* 일기 작성 폼 */}
                    <KeyboardAvoidingView
                        style={styles.content}
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
                    >
                        <View style={[styles.form, { backgroundColor: colors.surface }]}>
                            {/* 제목 입력 */}
                            <View style={styles.inputGroup}>
                                <Text style={[styles.label, { color: colors.text }]}>제목</Text>
                                <TextInput
                                    style={[
                                        styles.titleInput,
                                        {
                                            backgroundColor: colors.inputBackground,
                                            borderColor: colors.inputBorder,
                                            color: colors.text,
                                        },
                                    ]}
                                    placeholder="일기 제목을 입력하세요"
                                    placeholderTextColor={colors.textSecondary}
                                    value={title}
                                    onChangeText={setTitle}
                                    maxLength={100}
                                />
                            </View>

                            {/* 날짜 입력 */}
                            <View style={styles.inputGroup}>
                                <Text style={[styles.label, { color: colors.text }]}>날짜</Text>
                                <TextInput
                                    style={[
                                        styles.dateInput,
                                        {
                                            backgroundColor: colors.inputBackground,
                                            borderColor: colors.inputBorder,
                                            color: colors.text,
                                        },
                                    ]}
                                    value={date}
                                    onChangeText={setDate}
                                    placeholder="YYYY-MM-DD"
                                    placeholderTextColor={colors.textSecondary}
                                />
                            </View>

                            {/* 내용 입력 */}
                            <View style={styles.inputGroup}>
                                <Text style={[styles.label, { color: colors.text }]}>내용</Text>
                                <TextInput
                                    style={[
                                        styles.contentInput,
                                        {
                                            backgroundColor: colors.inputBackground,
                                            borderColor: colors.inputBorder,
                                            color: colors.text,
                                        },
                                    ]}
                                    placeholder="오늘 하루는 어땠나요?"
                                    placeholderTextColor={colors.textSecondary}
                                    value={content}
                                    onChangeText={setContent}
                                    multiline
                                    textAlignVertical="top"
                                    maxLength={2000}
                                />
                                <Text style={[styles.charCount, { color: colors.textSecondary }]}>
                                    {content.length}/2000
                                </Text>
                            </View>
                        </View>
                    </KeyboardAvoidingView>
                </SafeAreaView>
            </LinearGradient>
        </GestureDetector>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    saveButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    saveButtonText: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        padding: 16,
    },
    form: {
        flex: 1,
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    titleInput: {
        height: 50,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        fontSize: 16,
    },
    dateInput: {
        height: 50,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        fontSize: 16,
    },
    contentInput: {
        height: 300,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingTop: 12,
        fontSize: 16,
        lineHeight: 24,
    },
    charCount: {
        fontSize: 12,
        textAlign: 'right',
        marginTop: 4,
    },
});

export default DiaryWriteScreen;
