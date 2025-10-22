import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { CustomSettings } from '../../../shared/types';

interface Diary {
    id: string;
    title: string;
    content: string;
    date: string;
    createdAt: Date;
    updatedAt: Date;
}

interface DiaryScreenProps {
    userId: string;
    onClose: () => void;
    onOpenWrite: () => void;
    customSettings?: CustomSettings | null;
}

const getColors = (isDarkMode: boolean) => ({
    background: isDarkMode ? '#000000' : '#f5f5f5',
    gradientStart: isDarkMode ? '#1a1a2e' : '#667eea',
    gradientEnd: isDarkMode ? '#16213e' : '#764ba2',
    headerText: '#fff',
    surface: isDarkMode ? '#1a1a2e' : '#ffffff',
    text: isDarkMode ? '#e2e8f0' : '#333333',
    textSecondary: isDarkMode ? '#a0aec0' : '#666666',
    primary: isDarkMode ? '#FFD700' : '#FF9800',
    addButton: isDarkMode ? '#FFD700' : '#FF9800',
    addButtonText: isDarkMode ? '#000000' : '#ffffff',
    emptyText: isDarkMode ? '#a0aec0' : '#999999',
});

export const DiaryScreen: React.FC<DiaryScreenProps> = ({
    userId,
    onClose,
    onOpenWrite,
    customSettings,
}) => {
    const [diaries, setDiaries] = useState<Diary[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const isDarkMode = customSettings?.isDarkMode || false;
    const colors = getColors(isDarkMode);

    // 스와이프 제스처 설정
    const swipeGesture = Gesture.Pan()
        .onEnd((event) => {
            // 오른쪽으로 스와이프 (velocityX > 0이고 거리가 충분할 때)
            if (event.velocityX > 500 && event.translationX > 100) {
                onClose();
            }
        })
        .runOnJS(true);

    const loadDiaries = async () => {
        setIsLoading(true);
        try {
            // TODO: 실제 API 호출로 교체
            // const response = await apiClient.get(`/diaries/${userId}`);
            // setDiaries(response.diaries || []);

            // 임시 더미 데이터
            setDiaries([]);
        } catch (error) {
            console.error('일기 로드 오류:', error);
            Alert.alert('오류', '일기를 불러오는데 실패했습니다.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadDiaries();
    }, []);

    const handleAddDiary = () => {
        onOpenWrite();
    };

    const renderEmptyState = () => (
        <View style={styles.emptyContainer}>
            <View style={[styles.emptyIconContainer, { backgroundColor: colors.primary + '20' }]}>
                <MaterialIcons name="book" size={64} color={colors.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
                작성된 일기가 없습니다
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.emptyText }]}>
                오른쪽 하단의 + 버튼을 눌러 첫 번째 일기를 작성해보세요
            </Text>
        </View>
    );

    const renderDiaryList = () => (
        <ScrollView style={styles.diaryList} showsVerticalScrollIndicator={false}>
            {diaries.map((diary) => (
                <TouchableOpacity
                    key={diary.id}
                    style={[styles.diaryItem, { backgroundColor: colors.surface }]}
                    onPress={() => {
                        // TODO: 일기 상세보기
                        Alert.alert('일기 상세', diary.title);
                    }}
                >
                    <View style={styles.diaryItemHeader}>
                        <Text style={[styles.diaryTitle, { color: colors.text }]} numberOfLines={1}>
                            {diary.title}
                        </Text>
                        <Text style={[styles.diaryDate, { color: colors.textSecondary }]}>
                            {new Date(diary.date).toLocaleDateString('ja-JP')}
                        </Text>
                    </View>
                    <Text style={[styles.diaryContent, { color: colors.textSecondary }]} numberOfLines={2}>
                        {diary.content}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );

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
                        <TouchableOpacity onPress={onClose} style={styles.backButton}>
                            <MaterialIcons name="arrow-back" size={24} color={colors.headerText} />
                        </TouchableOpacity>
                        <Text style={[styles.headerTitle, { color: colors.headerText }]}>日記</Text>
                        <View style={styles.headerRight} />
                    </View>

                    {/* 일기 목록 또는 빈 상태 */}
                    <View style={[styles.content, { backgroundColor: colors.surface }]}>
                        {diaries.length === 0 ? renderEmptyState() : renderDiaryList()}
                    </View>

                    {/* 추가 버튼 */}
                    <TouchableOpacity
                        style={[styles.addButton, { backgroundColor: colors.addButton }]}
                        onPress={handleAddDiary}
                    >
                        <MaterialIcons name="add" size={24} color={colors.addButtonText} />
                    </TouchableOpacity>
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
    headerRight: {
        width: 40,
    },
    content: {
        flex: 1,
        marginHorizontal: 16,
        marginTop: 16,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    emptyIconContainer: {
        width: 120,
        height: 120,
        borderRadius: 60,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
        textAlign: 'center',
    },
    emptySubtitle: {
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 20,
    },
    diaryList: {
        flex: 1,
        padding: 16,
    },
    diaryItem: {
        padding: 16,
        borderRadius: 8,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    diaryItemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    diaryTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        flex: 1,
        marginRight: 8,
    },
    diaryDate: {
        fontSize: 12,
    },
    diaryContent: {
        fontSize: 14,
        lineHeight: 20,
    },
    addButton: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
});

export default DiaryScreen;
