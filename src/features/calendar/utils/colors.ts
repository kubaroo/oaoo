// 다크모드 색상 테마
export const colors = {
    light: {
        background: '#ffffff',
        surface: 'rgba(255, 255, 255, 0.95)',
        text: '#333',
        textSecondary: '#666',
        border: '#eee',
        primary: '#2196F3',
        sunday: '#f44336',
        saturday: '#2196F3',
        today: '#e3f2fd',
        todayText: '#2196F3',
        selected: '#2196F3',
        selectedText: '#fff',
        otherMonth: '#f5f5f5',
        otherMonthText: '#999',
        holiday: '#f44336',
        navButton: 'rgba(33, 150, 243, 0.1)',
    },
    dark: {
        background: '#1a1a2e',
        surface: 'rgba(45, 55, 72, 0.95)',
        text: '#e2e8f0',
        textSecondary: '#a0aec0',
        border: '#2d3748',
        primary: '#63b3ed',
        sunday: '#fc8181',
        saturday: '#63b3ed',
        today: '#2d3748',
        todayText: '#63b3ed',
        selected: '#63b3ed',
        selectedText: '#1a202c',
        otherMonth: '#2d3748',
        otherMonthText: '#4a5568',
        holiday: '#fc8181',
        navButton: 'rgba(99, 179, 237, 0.2)',
    },
};

export const getColors = (isDarkMode: boolean) => {
    return isDarkMode ? colors.dark : colors.light;
};

