import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Goal } from '../../../shared/types';

interface GoalItemProps {
    goal: Goal;
    onPress: () => void;
    onProgressUpdate?: (goalId: string, newProgress: number) => void;
    isDarkMode: boolean;
}

const GoalItem: React.FC<GoalItemProps> = ({
    goal,
    onPress,
    onProgressUpdate,
    isDarkMode,
}) => {
    // 진행률에 따른 색상
    const getProgressColor = (progress: number) => {
        if (progress >= 80) return '#4CAF50';
        if (progress >= 50) return '#FF9800';
        return '#2196F3';
    };

    // D-Day 계산
    const getDday = () => {
        if (!goal.targetDate) return null;
        const target = new Date(goal.targetDate);
        const today = new Date();
        const diff = Math.ceil(
            (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
        );
        return diff;
    };

    const dday = getDday();

    return (
        <TouchableOpacity
            style={[
                styles.container,
                { backgroundColor: isDarkMode ? '#2C2C2E' : '#FFFFFF' },
                goal.isCompleted && styles.completed,
            ]}
            onPress={onPress}
        >
            <View style={styles.header}>
                <Text
                    style={[
                        styles.title,
                        { color: isDarkMode ? '#FFFFFF' : '#000000' },
                        goal.isCompleted && styles.completedText,
                    ]}
                >
                    {goal.title}
                </Text>
                {dday !== null && !goal.isCompleted && (
                    <View
                        style={[
                            styles.ddayBadge,
                            { backgroundColor: dday < 0 ? '#FF5252' : '#2196F3' },
                        ]}
                    >
                        <Text style={styles.ddayText}>
                            {dday === 0
                                ? 'D-Day'
                                : dday > 0
                                    ? `D-${dday}`
                                    : `D+${Math.abs(dday)}`}
                        </Text>
                    </View>
                )}
            </View>

            {goal.description && (
                <Text
                    style={[
                        styles.description,
                        { color: isDarkMode ? '#8E8E93' : '#666666' },
                    ]}
                    numberOfLines={2}
                >
                    {goal.description}
                </Text>
            )}

            {/* 진행률 바와 조정 버튼 */}
            <View style={styles.progressSection}>
                <View style={styles.progressContainer}>
                    <TouchableOpacity
                        style={styles.progressButton}
                        onPress={(e) => {
                            e.stopPropagation();
                            const newProgress = Math.max(0, goal.progress - 10);
                            onProgressUpdate?.(goal.id, newProgress);
                        }}
                        disabled={goal.isCompleted}
                    >
                        <Text style={styles.progressButtonText}>-</Text>
                    </TouchableOpacity>

                    <View style={styles.progressBarContainer}>
                        <View
                            style={[
                                styles.progressBar,
                                { backgroundColor: isDarkMode ? '#3A3A3C' : '#E0E0E0' },
                            ]}
                        >
                            <View
                                style={[
                                    styles.progressFill,
                                    {
                                        width: `${goal.progress}%`,
                                        backgroundColor: goal.isCompleted
                                            ? '#4CAF50'
                                            : getProgressColor(goal.progress),
                                    },
                                ]}
                            />
                        </View>
                        <Text
                            style={[
                                styles.progressText,
                                { color: isDarkMode ? '#8E8E93' : '#666666' },
                            ]}
                        >
                            {goal.progress}%
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.progressButton}
                        onPress={(e) => {
                            e.stopPropagation();
                            const newProgress = Math.min(100, goal.progress + 10);
                            onProgressUpdate?.(goal.id, newProgress);
                        }}
                        disabled={goal.isCompleted}
                    >
                        <Text style={styles.progressButtonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {goal.category && (
                <View style={styles.footer}>
                    <Text style={[styles.category, { color: '#2196F3' }]}>
                        #{goal.category}
                    </Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    completed: {
        opacity: 0.6,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        flex: 1,
    },
    completedText: {
        textDecorationLine: 'line-through',
    },
    ddayBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        marginLeft: 8,
    },
    ddayText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 14,
        marginBottom: 12,
    },
    progressSection: {
        marginBottom: 8,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    progressButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#2196F3',
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressButtonText: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: 'bold',
    },
    progressBarContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    progressBar: {
        flex: 1,
        height: 8,
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 4,
    },
    progressText: {
        fontSize: 14,
        fontWeight: 'bold',
        minWidth: 45,
        textAlign: 'right',
    },
    footer: {
        marginTop: 8,
    },
    category: {
        fontSize: 12,
        fontWeight: '600',
    },
});

export default GoalItem;
