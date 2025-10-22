import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { DayCell } from './DayCell';
import { Event } from '../hooks/useCalendarEvents';
import { CalendarLocale } from '../utils/holidays';

interface CalendarGridProps {
    calendarDays: Date[];
    currentDate: Date;
    selectedDate: Date | null;
    locale: CalendarLocale;
    getEventsForDate: (date: Date) => Event[];
    onDateSelect: (date: Date) => void;
    isDarkMode?: boolean;
}

export const CalendarGrid: React.FC<CalendarGridProps> = React.memo(({
    calendarDays,
    currentDate,
    selectedDate,
    locale,
    getEventsForDate,
    onDateSelect,
    isDarkMode = false,
}) => {
    return (
        <View style={styles.calendarContainer}>
            <ScrollView style={styles.calendarScrollView}>
                <View style={styles.calendarGrid}>
                    {calendarDays.map((day, index) => {
                        const dayEvents = getEventsForDate(day);

                        return (
                            <DayCell
                                key={`date-${index}-${day.toISOString()}`}
                                day={day}
                                index={index}
                                currentDate={currentDate}
                                selectedDate={selectedDate}
                                dayEvents={dayEvents}
                                locale={locale}
                                onPress={onDateSelect}
                                isDarkMode={isDarkMode}
                            />
                        );
                    })}
                </View>
            </ScrollView>
        </View>
    );
});

CalendarGrid.displayName = 'CalendarGrid';

const styles = StyleSheet.create({
    calendarContainer: {
        flex: 1,
        marginHorizontal: 16,
        marginTop: 8,
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
    },
    calendarScrollView: {
        flex: 1,
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
});

