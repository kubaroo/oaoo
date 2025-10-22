import { CalendarLocale } from '../utils/holidays';

export const useLocale = (locale: CalendarLocale) => {
    // 로케일별 요일 이름
    const getDayNames = (): string[] => {
        switch (locale) {
            case 'ja':
                return ['日', '月', '火', '水', '木', '金', '土'];
            case 'en':
                return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            case 'ko':
                return ['일', '월', '화', '수', '목', '금', '토'];
            default:
                return ['日', '月', '火', '水', '木', '金', '土'];
        }
    };

    // 로케일별 월 이름
    const getMonthName = (month: number): string => {
        switch (locale) {
            case 'ja':
                return `${month + 1}月`;
            case 'en':
                const months = [
                    'January',
                    'February',
                    'March',
                    'April',
                    'May',
                    'June',
                    'July',
                    'August',
                    'September',
                    'October',
                    'November',
                    'December',
                ];
                return months[month];
            case 'ko':
                return `${month + 1}월`;
            default:
                return `${month + 1}月`;
        }
    };

    // 로케일별 시작 요일 (0: 일요일, 1: 월요일)
    const getFirstDayOfWeek = (): number => {
        switch (locale) {
            case 'ja':
                return 0; // 일본: 일요일 시작
            case 'en':
                return 0; // 미국: 일요일 시작
            case 'ko':
                return 0; // 한국: 일요일 시작
            default:
                return 0;
        }
    };

    return {
        getDayNames,
        getMonthName,
        getFirstDayOfWeek,
    };
};

