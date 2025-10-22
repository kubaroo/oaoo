// 각 국가별 공휴일 데이터
export interface Holiday {
  date: string; // YYYY-MM-DD 형식
  name: string;
  type: 'national' | 'observance' | 'season';
}

// 일본 공휴일 (2025년 기준) - 정확한 날짜
const japanHolidays: Holiday[] = [
  { date: '2025-01-01', name: '元日', type: 'national' },
  { date: '2025-01-13', name: '成人の日', type: 'national' }, // 1월 두 번째 월요일
  { date: '2025-02-11', name: '建国記念の日', type: 'national' },
  { date: '2025-02-23', name: '天皇誕生日', type: 'national' },
  { date: '2025-03-20', name: '春分の日', type: 'national' },
  { date: '2025-04-29', name: '昭和の日', type: 'national' },
  { date: '2025-05-03', name: '憲法記念日', type: 'national' },
  { date: '2025-05-04', name: 'みどりの日', type: 'national' },
  { date: '2025-05-05', name: 'こどもの日', type: 'national' },
  { date: '2025-05-06', name: '振替休日', type: 'national' }, // 5월 5일이 월요일이므로 화요일이 대체휴일
  { date: '2025-07-21', name: '海の日', type: 'national' }, // 7월 세 번째 월요일
  { date: '2025-08-11', name: '山の日', type: 'national' },
  { date: '2025-09-15', name: '敬老の日', type: 'national' }, // 9월 세 번째 월요일
  { date: '2025-09-23', name: '秋分の日', type: 'national' },
  { date: '2025-10-13', name: 'スポーツの日', type: 'national' }, // 10월 두 번째 월요일
  { date: '2025-11-03', name: '文化の日', type: 'national' },
  { date: '2025-11-23', name: '勤労感謝の日', type: 'national' },
  { date: '2025-11-24', name: '振替休日', type: 'national' }, // 11월 23일이 일요일이므로 월요일이 대체휴일
];

// 미국 공휴일 (2025년 기준) - 정확한 날짜
const usHolidays: Holiday[] = [
  { date: '2025-01-01', name: "New Year's Day", type: 'national' },
  { date: '2025-01-20', name: 'Martin Luther King Jr. Day', type: 'national' }, // 1월 세 번째 월요일
  { date: '2025-02-17', name: "Presidents' Day", type: 'national' }, // 2월 세 번째 월요일
  { date: '2025-05-26', name: 'Memorial Day', type: 'national' }, // 5월 마지막 월요일
  { date: '2025-06-19', name: 'Juneteenth', type: 'national' },
  { date: '2025-07-04', name: 'Independence Day', type: 'national' },
  { date: '2025-09-01', name: 'Labor Day', type: 'national' }, // 9월 첫 번째 월요일
  { date: '2025-10-13', name: 'Columbus Day', type: 'national' }, // 10월 두 번째 월요일
  { date: '2025-11-11', name: 'Veterans Day', type: 'national' },
  { date: '2025-11-27', name: 'Thanksgiving Day', type: 'national' }, // 11월 네 번째 목요일
  { date: '2025-12-25', name: 'Christmas Day', type: 'national' },
  // 관찰일
  { date: '2025-02-14', name: "Valentine's Day", type: 'observance' },
  { date: '2025-03-17', name: "St. Patrick's Day", type: 'observance' },
  { date: '2025-10-31', name: 'Halloween', type: 'observance' },
];

// 한국 공휴일 (2025년 기준) - 정확한 날짜
const koreaHolidays: Holiday[] = [
  { date: '2025-01-01', name: '신정', type: 'national' },
  { date: '2025-01-28', name: '설날 연휴', type: 'national' }, // 음력 12월 29일
  { date: '2025-01-29', name: '설날', type: 'national' }, // 음력 1월 1일
  { date: '2025-01-30', name: '설날 연휴', type: 'national' }, // 음력 1월 2일
  { date: '2025-03-01', name: '삼일절', type: 'national' },
  { date: '2025-05-05', name: '어린이날', type: 'national' },
  { date: '2025-05-13', name: '부처님 오신 날', type: 'national' }, // 음력 4월 8일
  { date: '2025-06-06', name: '현충일', type: 'national' },
  { date: '2025-08-15', name: '광복절', type: 'national' },
  { date: '2025-10-06', name: '추석 연휴', type: 'national' }, // 음력 8월 14일
  { date: '2025-10-07', name: '추석', type: 'national' }, // 음력 8월 15일
  { date: '2025-10-08', name: '추석 연휴', type: 'national' }, // 음력 8월 16일
  { date: '2025-10-09', name: '한글날', type: 'national' },
  { date: '2025-12-25', name: '크리스마스', type: 'national' },
];

export type CalendarLocale = 'ja' | 'en' | 'ko';

export const getHolidaysForLocale = (locale: CalendarLocale): Holiday[] => {
  switch (locale) {
    case 'ja':
      return japanHolidays;
    case 'en':
      return usHolidays;
    case 'ko':
      return koreaHolidays;
    default:
      return japanHolidays;
  }
};

export const getHolidayForDate = (date: Date, locale: CalendarLocale): Holiday | null => {
  // 로컬 시간대 기준으로 날짜 문자열 생성 (시간대 문제 해결)
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const dateString = `${year}-${month}-${day}`;
  
  const holidays = getHolidaysForLocale(locale);
  return holidays.find(holiday => holiday.date === dateString) || null;
};

export const isHoliday = (date: Date, locale: CalendarLocale): boolean => {
  return getHolidayForDate(date, locale) !== null;
};
