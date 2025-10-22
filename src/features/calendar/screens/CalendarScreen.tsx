import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { CalendarHeader } from '../components/CalendarHeader';
import { LocaleSelector } from '../components/LocaleSelector';
import { MonthNavigation } from '../components/MonthNavigation';
import { CalendarGrid } from '../components/CalendarGrid';
import { EventList } from '../components/EventList';
import { AddEventModal } from '../components/AddEventModal';
import { useLocale } from '../hooks/useLocale';
import { useCalendarDays } from '../hooks/useCalendarDays';
import { useCalendarEvents } from '../hooks/useCalendarEvents';
import { CalendarLocale } from '../utils/holidays';
import { CustomSettings } from '../../../shared/types';

interface CalendarScreenProps {
    userId: string;
    onClose: () => void;
    customSettings?: CustomSettings | null;
}

export const CalendarScreen: React.FC<CalendarScreenProps> = ({
    userId,
    onClose,
    customSettings,
}) => {
    const [locale, setLocale] = useState<CalendarLocale>('ja');
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [showAddEventModal, setShowAddEventModal] = useState(false);

    const isDarkMode = customSettings?.isDarkMode || false;

    // Custom hooks
    const { getDayNames, getMonthName } = useLocale(locale);
    const calendarDays = useCalendarDays(currentDate);
    const { events, getEventsForDate, saveEvent } = useCalendarEvents(userId, currentDate);

    // 이전 달
    const goToPreviousMonth = useCallback(() => {
        setCurrentDate(
            new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
        );
    }, [currentDate]);

    // 다음 달
    const goToNextMonth = useCallback(() => {
        setCurrentDate(
            new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
        );
    }, [currentDate]);

    // 일정 저장 핸들러
    const handleSaveEvent = useCallback(async (eventData: any) => {
        const newEvent = await saveEvent(eventData, (event) => {
            // 일정을 추가한 날짜를 자동으로 선택
            setSelectedDate(new Date(event.startDate));
            setShowAddEventModal(false);
        });
    }, [saveEvent]);

    // 날짜 선택 핸들러
    const handleDateSelect = useCallback((date: Date) => {
        setSelectedDate(date);
    }, []);

    // 스와이프 제스처 설정
    const swipeGesture = Gesture.Pan()
        .onEnd((event) => {
            // 오른쪽으로 스와이프 (velocityX > 0이고 거리가 충분할 때)
            if (event.velocityX > 500 && event.translationX > 100) {
                onClose();
            }
        })
        .runOnJS(true);

    const dayNames = getDayNames();
    const monthName = getMonthName(currentDate.getMonth());

    // 다크모드 색상
    const gradientColors: [string, string] = isDarkMode
        ? ['#1a1a2e', '#16213e']
        : ['#667eea', '#764ba2'];

    return (
        <GestureDetector gesture={swipeGesture}>
            <LinearGradient
                colors={gradientColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.container}
            >
                <SafeAreaView style={styles.safeArea}>
                    {/* 헤더 */}
                    <CalendarHeader onClose={onClose} isDarkMode={isDarkMode} />

                    {/* 로케일 선택 */}
                    <LocaleSelector locale={locale} onLocaleChange={setLocale} isDarkMode={isDarkMode} />

                    {/* 월 네비게이션 */}
                    <MonthNavigation
                        currentDate={currentDate}
                        monthName={monthName}
                        onPreviousMonth={goToPreviousMonth}
                        onNextMonth={goToNextMonth}
                        isDarkMode={isDarkMode}
                    />

                    {/* 요일 헤더 */}
                    <View style={[
                        styles.dayNamesRow,
                        isDarkMode && styles.dayNamesRowDark
                    ]}>
                        {dayNames.map((day, index) => (
                            <View key={`day-${index}`} style={styles.dayNameCell}>
                                <Text
                                    style={[
                                        styles.dayName,
                                        isDarkMode && styles.dayNameDark,
                                        index === 0 && (isDarkMode ? styles.sundayTextDark : styles.sundayText),
                                        index === 6 && (isDarkMode ? styles.saturdayTextDark : styles.saturdayText),
                                    ]}
                                >
                                    {day}
                                </Text>
                            </View>
                        ))}
                    </View>

                    {/* 달력 그리드 */}
                    <CalendarGrid
                        calendarDays={calendarDays}
                        currentDate={currentDate}
                        selectedDate={selectedDate}
                        locale={locale}
                        getEventsForDate={getEventsForDate}
                        onDateSelect={handleDateSelect}
                        isDarkMode={isDarkMode}
                    />

                    {/* 선택된 날짜의 일정 목록 */}
                    <EventList
                        selectedDate={selectedDate}
                        events={events}
                        getEventsForDate={getEventsForDate}
                        locale={locale}
                        monthName={selectedDate ? getMonthName(selectedDate.getMonth()) : ''}
                        onAddEvent={() => setShowAddEventModal(true)}
                    />

                    {/* 일정 추가 모달 */}
                    <AddEventModal
                        visible={showAddEventModal}
                        selectedDate={selectedDate || new Date()}
                        onClose={() => setShowAddEventModal(false)}
                        onSave={handleSaveEvent}
                    />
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
    dayNamesRow: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        marginHorizontal: 16,
        marginTop: 8,
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        paddingVertical: 8,
    },
    dayNamesRowDark: {
        backgroundColor: 'rgba(45, 55, 72, 0.95)',
    },
    dayNameCell: {
        width: '14.28%',
        alignItems: 'center',
    },
    dayName: {
        fontSize: 12,
        fontWeight: '600',
        color: '#333',
    },
    dayNameDark: {
        color: '#e2e8f0',
    },
    sundayText: {
        color: '#f44336',
    },
    sundayTextDark: {
        color: '#fc8181',
    },
    saturdayText: {
        color: '#2196F3',
    },
    saturdayTextDark: {
        color: '#63b3ed',
    },
});

export default CalendarScreen;
