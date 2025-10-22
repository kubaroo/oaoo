import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Event } from '../hooks/useCalendarEvents';
import { getHolidayForDate, CalendarLocale } from '../utils/holidays';

interface EventListProps {
    selectedDate: Date | null;
    events: Event[];
    getEventsForDate: (date: Date) => Event[];
    locale: CalendarLocale;
    monthName: string;
    onAddEvent: () => void;
}

export const EventList: React.FC<EventListProps> = React.memo(({
    selectedDate,
    events,
    getEventsForDate,
    locale,
    monthName,
    onAddEvent,
}) => {
    if (!selectedDate) return null;

    const dayEvents = getEventsForDate(selectedDate);

    return (
        <View style={styles.selectedDateSection}>
            <View style={styles.selectedDateHeader}>
                <View style={styles.selectedDateInfo}>
                    <Text style={styles.selectedDateText}>
                        {selectedDate.getFullYear()}年 {monthName} {selectedDate.getDate()}日
                    </Text>
                    {getHolidayForDate(selectedDate, locale) && (
                        <Text style={styles.holidayName}>
                            {getHolidayForDate(selectedDate, locale)?.name}
                        </Text>
                    )}
                </View>
                <TouchableOpacity
                    style={styles.addEventButton}
                    onPress={onAddEvent}
                >
                    <MaterialIcons name="add" size={20} color="#fff" />
                    <Text style={styles.addEventButtonText}>予定追加</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.eventsListContainer} showsVerticalScrollIndicator={true}>
                {dayEvents.length > 0 ? (
                    <>
                        <View style={styles.eventsHeader}>
                            <MaterialIcons name="event" size={20} color="#667eea" />
                            <Text style={styles.eventsHeaderText}>
                                {dayEvents.length}件の予定
                            </Text>
                        </View>
                        {dayEvents.map((event, index) => (
                            <View
                                key={event.id}
                                style={[
                                    styles.eventItem,
                                    { marginBottom: index === dayEvents.length - 1 ? 20 : 8 }
                                ]}
                            >
                                <View style={[styles.eventColorBar, { backgroundColor: event.color }]} />
                                <View style={styles.eventContent}>
                                    <View style={styles.eventHeader}>
                                        <Text style={styles.eventTitle}>{event.title}</Text>
                                        <Text style={styles.eventTime}>
                                            {event.isAllDay
                                                ? '終日'
                                                : new Date(event.startDate).toLocaleTimeString('ja-JP', {
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })
                                            }
                                        </Text>
                                    </View>
                                    {event.description && (
                                        <Text style={styles.eventDescription}>{event.description}</Text>
                                    )}
                                    {event.location && (
                                        <View style={styles.eventLocationRow}>
                                            <MaterialIcons name="location-on" size={16} color="#718096" />
                                            <Text style={styles.eventLocation}>{event.location}</Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        ))}
                    </>
                ) : (
                    <View style={styles.noEventsContainer}>
                        <View style={styles.noEventsIconContainer}>
                            <MaterialIcons name="event-available" size={64} color="#667eea" />
                        </View>
                        <Text style={styles.noEventsText}>この日に予定はありません</Text>
                        <Text style={styles.noEventsSubText}>上の「予定追加」ボタンで新しい予定を作成できます</Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
});

EventList.displayName = 'EventList';

const styles = StyleSheet.create({
    selectedDateSection: {
        flex: 1,
        marginHorizontal: 16,
        marginTop: 8,
        marginBottom: 16,
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
    },
    selectedDateHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    selectedDateInfo: {
        flex: 1,
    },
    selectedDateText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    holidayName: {
        fontSize: 12,
        color: '#f44336',
        marginTop: 4,
    },
    addEventButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#667eea',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
        gap: 4,
    },
    addEventButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    eventsListContainer: {
        flex: 1,
    },
    eventsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
    },
    eventsHeaderText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#667eea',
    },
    eventItem: {
        flexDirection: 'row',
        backgroundColor: '#f8fafc',
        borderRadius: 8,
        overflow: 'hidden',
    },
    eventColorBar: {
        width: 4,
    },
    eventContent: {
        flex: 1,
        padding: 12,
    },
    eventHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    eventTitle: {
        flex: 1,
        fontSize: 15,
        fontWeight: '600',
        color: '#1a202c',
    },
    eventTime: {
        fontSize: 12,
        color: '#718096',
        marginLeft: 8,
    },
    eventDescription: {
        fontSize: 13,
        color: '#4a5568',
        marginBottom: 4,
    },
    eventLocationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    eventLocation: {
        fontSize: 12,
        color: '#718096',
    },
    noEventsContainer: {
        alignItems: 'center',
        paddingVertical: 40,
    },
    noEventsIconContainer: {
        marginBottom: 16,
        opacity: 0.5,
    },
    noEventsText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#4a5568',
        marginBottom: 8,
    },
    noEventsSubText: {
        fontSize: 13,
        color: '#718096',
        textAlign: 'center',
        paddingHorizontal: 20,
    },
});

