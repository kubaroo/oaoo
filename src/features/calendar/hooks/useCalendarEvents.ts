import { useState, useEffect, useCallback } from 'react';
import { Alert } from 'react-native';
import { apiClient } from '../../../shared/services/api';

export interface Event {
    id: string;
    title: string;
    description?: string;
    startDate: Date;
    endDate: Date;
    isAllDay: boolean;
    location?: string;
    color: string;
}

export const useCalendarEvents = (userId: string, currentDate: Date) => {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(false);

    // 일정 로드
    const loadEvents = useCallback(async () => {
        setLoading(true);
        try {
            // 현재 월의 첫날과 마지막날
            const startDate = new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                1
            );
            const endDate = new Date(
                currentDate.getFullYear(),
                currentDate.getMonth() + 1,
                0
            );

            console.log('📅 일정 로드 요청:', {
                userId,
                startDate: startDate.toISOString(),
                endDate: endDate.toISOString()
            });

            const response = await apiClient.get(`/events/${userId}`, {
                params: {
                    startDate: startDate.toISOString(),
                    endDate: endDate.toISOString(),
                },
            });

            console.log('📅 일정 로드 응답:', response);

            if (response.success && response.events) {
                const processedEvents = response.events.map((e: any) => ({
                    ...e,
                    startDate: new Date(e.startDate),
                    endDate: new Date(e.endDate),
                }));

                console.log('📅 처리된 일정 목록:', processedEvents);
                setEvents(processedEvents);
            } else {
                console.log('📅 일정 없음 또는 오류:', response);
                setEvents([]);
            }
        } catch (error) {
            console.error('❌ 일정 로드 오류:', error);
            setEvents([]);
        } finally {
            setLoading(false);
        }
    }, [userId, currentDate]);

    useEffect(() => {
        loadEvents();
    }, [loadEvents]);

    // 해당 날짜의 일정 가져오기
    const getEventsForDate = useCallback((date: Date): Event[] => {
        const filteredEvents = events.filter((event) => {
            const eventDate = new Date(event.startDate);
            const isSameDate = (
                eventDate.getFullYear() === date.getFullYear() &&
                eventDate.getMonth() === date.getMonth() &&
                eventDate.getDate() === date.getDate()
            );

            if (isSameDate) {
                console.log('📅 날짜 일치하는 일정 발견:', {
                    event: event.title,
                    eventDate: eventDate.toDateString(),
                    selectedDate: date.toDateString()
                });
            }

            return isSameDate;
        });

        console.log('📅 선택된 날짜의 일정:', {
            selectedDate: date.toDateString(),
            totalEvents: events.length,
            filteredEvents: filteredEvents.length,
            events: filteredEvents.map(e => e.title)
        });

        return filteredEvents;
    }, [events]);

    // 일정 저장
    const saveEvent = useCallback(async (eventData: any, onSuccess?: (event: Event) => void) => {
        try {
            console.log('📅 일정 저장 시도:', eventData);
            const response = await apiClient.post(`/events/${userId}`, eventData);
            console.log('📅 일정 저장 응답:', response);

            if (response.success) {
                // 새로 추가된 일정을 즉시 상태에 반영
                const newEvent = {
                    ...response.event,
                    startDate: new Date(response.event.startDate),
                    endDate: new Date(response.event.endDate),
                };

                setEvents(prevEvents => [...prevEvents, newEvent]);
                console.log('📅 새 일정 상태에 추가:', newEvent);

                Alert.alert('完了', '予定が追加されました！');
                
                if (onSuccess) {
                    onSuccess(newEvent);
                }

                return newEvent;
            } else {
                Alert.alert('エラー', response.message || '予定の追加에失敗しました');
                return null;
            }
        } catch (error) {
            console.error('❌ 일정 저장 오류:', error);
            Alert.alert('エラー', '予定の追加に失敗しました');
            return null;
        }
    }, [userId]);

    return {
        events,
        loading,
        loadEvents,
        getEventsForDate,
        saveEvent,
    };
};

