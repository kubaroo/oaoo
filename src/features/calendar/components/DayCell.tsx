import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { isHoliday, CalendarLocale } from '../utils/holidays';
import { Event } from '../hooks/useCalendarEvents';
import { getColors } from '../utils/colors';

interface DayCellProps {
    day: Date;
    index: number;
    currentDate: Date;
    selectedDate: Date | null;
    dayEvents: Event[];
    locale: CalendarLocale;
    onPress: (date: Date) => void;
    isDarkMode?: boolean;
}

export const DayCell: React.FC<DayCellProps> = React.memo(({
    day,
    index,
    currentDate,
    selectedDate,
    dayEvents,
    locale,
    onPress,
    isDarkMode = false,
}) => {
    const isCurrentMonth = day.getMonth() === currentDate.getMonth();
    const isToday = day.toDateString() === new Date().toDateString();
    const isSelected = selectedDate?.toDateString() === day.toDateString();
    const isSunday = index % 7 === 0;
    const isSaturday = index % 7 === 6;
    const isHolidayDay = isHoliday(day, locale);

    const themeColors = getColors(isDarkMode);

    return (
        <TouchableOpacity
            style={[
                styles.dayCell,
                { backgroundColor: themeColors.background },
                !isCurrentMonth && { backgroundColor: themeColors.otherMonth },
                isToday && { backgroundColor: themeColors.today },
                isSelected && { backgroundColor: themeColors.selected },
                { borderColor: themeColors.border },
            ]}
            onPress={() => onPress(day)}
        >
            <Text
                style={[
                    { color: themeColors.text },
                    !isCurrentMonth && { color: themeColors.otherMonthText },
                    isToday && { color: themeColors.todayText, fontWeight: 'bold' },
                    isSelected && { color: themeColors.selectedText, fontWeight: 'bold' },
                    isSunday && { color: themeColors.sunday },
                    isSaturday && { color: themeColors.saturday },
                    isHolidayDay && { color: themeColors.holiday, fontWeight: 'bold' },
                    styles.dayText,
                ]}
            >
                {day.getDate()}
            </Text>

            {/* 공휴일 표시 */}
            {isHolidayDay && isCurrentMonth && (
                <View style={styles.holidayDot} />
            )}

            {/* 일정 표시 */}
            {dayEvents.length > 0 && isCurrentMonth && (
                <View style={styles.eventIndicator}>
                    {dayEvents.slice(0, 3).map((event, idx) => (
                        <View
                            key={`event-${event.id}-${idx}`}
                            style={[
                                styles.eventDot,
                                { backgroundColor: event.color || '#2196F3' }
                            ]}
                        />
                    ))}
                    {dayEvents.length > 3 && (
                        <Text style={styles.moreEvents}>+{dayEvents.length - 3}</Text>
                    )}
                </View>
            )}
        </TouchableOpacity>
    );
}, (prevProps, nextProps) => {
    // 성능 최적화: 필요한 props만 변경되었을 때만 리렌더링
    return (
        prevProps.day.toDateString() === nextProps.day.toDateString() &&
        prevProps.selectedDate?.toDateString() === nextProps.selectedDate?.toDateString() &&
        prevProps.dayEvents.length === nextProps.dayEvents.length &&
        prevProps.locale === nextProps.locale &&
        prevProps.isDarkMode === nextProps.isDarkMode
    );
});

DayCell.displayName = 'DayCell';

const styles = StyleSheet.create({
    dayCell: {
        width: '14.28%',
        aspectRatio: 1,
        padding: 4,
        alignItems: 'center',
        justifyContent: 'flex-start',
        borderWidth: 0.5,
        borderColor: '#eee',
        backgroundColor: '#fff',
    },
    otherMonthDay: {
        backgroundColor: '#f5f5f5',
    },
    today: {
        backgroundColor: '#e3f2fd',
    },
    selectedDay: {
        backgroundColor: '#2196F3',
    },
    dayText: {
        fontSize: 14,
        color: '#333',
        fontWeight: '500',
    },
    otherMonthText: {
        color: '#999',
    },
    todayText: {
        color: '#2196F3',
        fontWeight: 'bold',
    },
    selectedDayText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    sundayText: {
        color: '#f44336',
    },
    saturdayText: {
        color: '#2196F3',
    },
    holidayText: {
        color: '#f44336',
        fontWeight: 'bold',
    },
    holidayDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#f44336',
        marginTop: 2,
    },
    eventIndicator: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 2,
        marginTop: 2,
        alignItems: 'center',
    },
    eventDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
    },
    moreEvents: {
        fontSize: 8,
        color: '#666',
        marginLeft: 2,
    },
});

