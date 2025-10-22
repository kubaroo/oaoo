import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    FlatList,
    Modal,
    ScrollView,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    Swipeable,
    GestureHandlerRootView,
} from 'react-native-gesture-handler';
import { GoalItem, GoalForm } from '../components';
import { Goal, CustomSettings } from '../../../shared/types';
import { apiClient } from '../../../shared/services/api';

interface GoalScreenProps {
    customSettings?: CustomSettings | null;
    userId?: string;
    onClose: () => void;
}

const GoalScreen: React.FC<GoalScreenProps> = ({
    customSettings,
    userId,
    onClose,
}) => {
    const [goals, setGoals] = useState<Goal[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
    const [showAnalysis, setShowAnalysis] = useState(false);
    const [aiAnalysis, setAiAnalysis] = useState('');
    const [analyzingGoal, setAnalyzingGoal] = useState<Goal | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const isDarkMode = customSettings?.isDarkMode || false;

    useEffect(() => {
        if (userId) {
            loadGoals();
        }
    }, [userId]);

    const loadGoals = async () => {
        if (!userId) return;

        try {
            setLoading(true);
            const response = await apiClient.getGoals(userId);
            if (response.success && response.goals) {
                setGoals(response.goals);
            }
        } catch (error) {
            console.error('목표 로드 오류:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateGoal = () => {
        setSelectedGoal(null);
        setShowForm(true);
    };

    const handleEditGoal = (goal: Goal) => {
        setSelectedGoal(goal);
        setShowForm(true);
    };

    const handleGoalPress = async (goal: Goal) => {
        // 목표 클릭 시 AI 분석 표시
        setAnalyzingGoal(goal);
        setShowAnalysis(true);
        setIsAnalyzing(true);
        setAiAnalysis('');

        try {
            const response = await apiClient.analyzeGoal(userId!, goal.id);
            if (response.success && response.analysis) {
                setAiAnalysis(response.analysis);
            } else {
                setAiAnalysis('AI分析に失敗しました。もう一度お試しください。');
            }
        } catch (error) {
            console.error('AI 분석 오류:', error);
            setAiAnalysis('AI分析中にエラーが発生しました。');
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleSaveGoal = async (goalData: Partial<Goal>) => {
        if (!userId) return;

        try {
            let response;
            if (selectedGoal) {
                // 수정
                response = await apiClient.updateGoal(
                    userId,
                    selectedGoal.id,
                    goalData
                );
            } else {
                // 생성
                response = await apiClient.createGoal(userId, goalData);
            }

            if (response.success) {
                Alert.alert(
                    '成功',
                    selectedGoal ? '目標が更新されました' : '目標が作成されました'
                );
                setShowForm(false);
                setSelectedGoal(null);
                loadGoals();
            } else {
                Alert.alert('エラー', response.message || '保存に失敗しました');
            }
        } catch (error) {
            console.error('목표 저장 오류:', error);
            Alert.alert('エラー', '保存中にエラーが発生しました');
        }
    };

    const handleDeleteGoal = (goal: Goal) => {
        Alert.alert('目標削除', `"${goal.title}"を削除しますか？`, [
            { text: 'キャンセル', style: 'cancel' },
            {
                text: '削除',
                style: 'destructive',
                onPress: async () => {
                    try {
                        const response = await apiClient.deleteGoal(userId!, goal.id);
                        if (response.success) {
                            Alert.alert('完了', '目標が削除されました');
                            loadGoals();
                        }
                    } catch (error) {
                        console.error('목표 삭제 오류:', error);
                        Alert.alert('エラー', '削除に失敗しました');
                    }
                },
            },
        ]);
    };

    const handleProgressUpdate = async (goalId: string, newProgress: number) => {
        if (!userId) return;

        try {
            const response = await apiClient.updateGoal(userId, goalId, {
                progress: newProgress,
                isCompleted: newProgress >= 100,
            });

            if (response.success) {
                // 목록 새로고침
                loadGoals();

                if (newProgress >= 100) {
                    Alert.alert('🎉 おめでとうございます！', '目標を達成しました！');
                }
            }
        } catch (error) {
            console.error('진행률 업데이트 오류:', error);
        }
    };

    // 폼 화면 표시 중
    if (showForm) {
        return (
            <GestureHandlerRootView style={{ flex: 1 }}>
                <SafeAreaView
                    style={[
                        styles.container,
                        { backgroundColor: isDarkMode ? '#000000' : '#F2F2F7' },
                    ]}
                    edges={['top']}
                >
                    <View
                        style={[
                            styles.header,
                            { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
                        ]}
                    >
                        <TouchableOpacity
                            onPress={() => {
                                setShowForm(false);
                                setSelectedGoal(null);
                            }}
                        >
                            <Text style={[styles.headerButton, { color: '#2196F3' }]}>
                                キャンセル
                            </Text>
                        </TouchableOpacity>
                        <Text
                            style={[
                                styles.headerTitle,
                                { color: isDarkMode ? '#FFFFFF' : '#000000' },
                            ]}
                        >
                            {selectedGoal ? '目標編集' : '新規目標'}
                        </Text>
                        <View style={{ width: 80 }} />
                    </View>
                    <GoalForm
                        initialGoal={selectedGoal || undefined}
                        onSave={handleSaveGoal}
                        onCancel={() => {
                            setShowForm(false);
                            setSelectedGoal(null);
                        }}
                        isDarkMode={isDarkMode}
                    />
                </SafeAreaView>
            </GestureHandlerRootView>
        );
    }

    // 목표 목록 화면
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaView
                style={[
                    styles.container,
                    { backgroundColor: isDarkMode ? '#000000' : '#F2F2F7' },
                ]}
                edges={['top']}
            >
                {/* 헤더 */}
                <View
                    style={[
                        styles.header,
                        { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
                    ]}
                >
                    <TouchableOpacity onPress={onClose}>
                        <Text style={[styles.headerButton, { color: '#2196F3' }]}>
                            閉じる
                        </Text>
                    </TouchableOpacity>
                    <Text
                        style={[
                            styles.headerTitle,
                            { color: isDarkMode ? '#FFFFFF' : '#000000' },
                        ]}
                    >
                        目標
                    </Text>
                    <TouchableOpacity onPress={handleCreateGoal}>
                        <Text style={[styles.headerButton, { color: '#2196F3' }]}>
                            ＋ 追加
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* 목표 목록 */}
                <View style={styles.content}>
                    {loading ? (
                        <View style={styles.emptyContainer}>
                            <Text
                                style={[
                                    styles.emptyText,
                                    { color: isDarkMode ? '#8E8E93' : '#999999' },
                                ]}
                            >
                                読み込み中...
                            </Text>
                        </View>
                    ) : goals.length === 0 ? (
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyIcon}>🎯</Text>
                            <Text
                                style={[
                                    styles.emptyTitle,
                                    { color: isDarkMode ? '#FFFFFF' : '#000000' },
                                ]}
                            >
                                目標がありません
                            </Text>
                            <Text
                                style={[
                                    styles.emptyText,
                                    { color: isDarkMode ? '#8E8E93' : '#999999' },
                                ]}
                            >
                                右上の「＋ 追加」ボタンで{'\n'}新しい目標を作成しましょう
                            </Text>
                            <TouchableOpacity
                                style={styles.emptyButton}
                                onPress={handleCreateGoal}
                            >
                                <Text style={styles.emptyButtonText}>目標を作成</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <FlatList
                            data={goals}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => {
                                const renderRightActions = () => (
                                    <View style={styles.swipeActions}>
                                        <TouchableOpacity
                                            style={[styles.swipeButton, styles.editButton]}
                                            onPress={() => handleEditGoal(item)}
                                        >
                                            <Text style={styles.swipeButtonText}>編集</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={[styles.swipeButton, styles.deleteButton]}
                                            onPress={() => handleDeleteGoal(item)}
                                        >
                                            <Text style={styles.swipeButtonText}>削除</Text>
                                        </TouchableOpacity>
                                    </View>
                                );

                                return (
                                    <Swipeable renderRightActions={renderRightActions}>
                                        <GoalItem
                                            goal={item}
                                            onPress={() => handleGoalPress(item)}
                                            onProgressUpdate={handleProgressUpdate}
                                            isDarkMode={isDarkMode}
                                        />
                                    </Swipeable>
                                );
                            }}
                            contentContainerStyle={styles.listContainer}
                        />
                    )}
                </View>

                {/* AI 분석 모달 */}
                <Modal
                    visible={showAnalysis}
                    transparent={true}
                    animationType="slide"
                    onRequestClose={() => setShowAnalysis(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View
                            style={[
                                styles.analysisModal,
                                { backgroundColor: isDarkMode ? '#1C1C1E' : '#FFFFFF' },
                            ]}
                        >
                            <View style={styles.analysisHeader}>
                                <Text
                                    style={[
                                        styles.analysisTitle,
                                        { color: isDarkMode ? '#FFFFFF' : '#000000' },
                                    ]}
                                >
                                    🤖 AI分析
                                </Text>
                                <TouchableOpacity onPress={() => setShowAnalysis(false)}>
                                    <Text style={styles.closeButton}>✕</Text>
                                </TouchableOpacity>
                            </View>

                            {analyzingGoal && (
                                <View style={styles.goalInfo}>
                                    <Text
                                        style={[
                                            styles.goalTitle,
                                            { color: isDarkMode ? '#FFFFFF' : '#000000' },
                                        ]}
                                    >
                                        {analyzingGoal.title}
                                    </Text>
                                    <View style={styles.progressInfo}>
                                        <Text
                                            style={[
                                                styles.progressLabel,
                                                { color: isDarkMode ? '#8E8E93' : '#666666' },
                                            ]}
                                        >
                                            現在の進捗:
                                        </Text>
                                        <Text style={[styles.progressValue, { color: '#2196F3' }]}>
                                            {analyzingGoal.progress}%
                                        </Text>
                                    </View>
                                </View>
                            )}

                            <ScrollView style={styles.analysisContent}>
                                {isAnalyzing ? (
                                    <View style={styles.loadingContainer}>
                                        <ActivityIndicator size="large" color="#2196F3" />
                                        <Text
                                            style={[
                                                styles.loadingText,
                                                { color: isDarkMode ? '#8E8E93' : '#666666' },
                                            ]}
                                        >
                                            AI分析中...
                                        </Text>
                                    </View>
                                ) : (
                                    <Text
                                        style={[
                                            styles.analysisText,
                                            { color: isDarkMode ? '#FFFFFF' : '#000000' },
                                        ]}
                                    >
                                        {aiAnalysis}
                                    </Text>
                                )}
                            </ScrollView>

                            <TouchableOpacity
                                style={styles.closeAnalysisButton}
                                onPress={() => setShowAnalysis(false)}
                            >
                                <Text style={styles.closeAnalysisButtonText}>閉じる</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
            </SafeAreaView>
        </GestureHandlerRootView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5EA',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    headerButton: {
        fontSize: 16,
        minWidth: 80,
    },
    content: {
        flex: 1,
    },
    listContainer: {
        padding: 16,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyIcon: {
        fontSize: 80,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 16,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 32,
    },
    emptyButton: {
        backgroundColor: '#2196F3',
        paddingHorizontal: 32,
        paddingVertical: 14,
        borderRadius: 12,
    },
    emptyButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    swipeActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    swipeButton: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 80,
        height: '100%',
    },
    editButton: {
        backgroundColor: '#2196F3',
    },
    deleteButton: {
        backgroundColor: '#FF5252',
    },
    swipeButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    analysisModal: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingTop: 20,
        paddingBottom: 40,
        maxHeight: '80%',
    },
    analysisHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5EA',
    },
    analysisTitle: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    closeButton: {
        fontSize: 28,
        color: '#999999',
    },
    goalInfo: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5EA',
    },
    goalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    progressInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    progressLabel: {
        fontSize: 14,
    },
    progressValue: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    analysisContent: {
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    loadingContainer: {
        alignItems: 'center',
        paddingVertical: 40,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
    },
    analysisText: {
        fontSize: 16,
        lineHeight: 24,
    },
    closeAnalysisButton: {
        backgroundColor: '#2196F3',
        marginHorizontal: 20,
        marginTop: 16,
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    closeAnalysisButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default GoalScreen;
