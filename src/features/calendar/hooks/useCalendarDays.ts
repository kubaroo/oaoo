import { useMemo } from 'react';

export const useCalendarDays = (currentDate: Date) => {
    // 달력 날짜 생성
    const getCalendarDays = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        // 이번 달 첫날
        const firstDay = new Date(year, month, 1);
        // 이번 달 마지막날
        const lastDay = new Date(year, month + 1, 0);

        // 첫 주의 시작일 (일요일부터 시작하도록)
        const startDayOfWeek = firstDay.getDay();

        const days: Date[] = [];

        // 이전 달 날짜들
        for (let i = startDayOfWeek - 1; i >= 0; i--) {
            days.push(new Date(year, month, -i));
        }

        // 이번 달 날짜들
        for (let i = 1; i <= lastDay.getDate(); i++) {
            days.push(new Date(year, month, i));
        }

        // 다음 달 날짜들 (6주 기준)
        const remainingDays = 42 - days.length;
        for (let i = 1; i <= remainingDays; i++) {
            days.push(new Date(year, month + 1, i));
        }

        return days;
    }, [currentDate]);

    return getCalendarDays;
};

