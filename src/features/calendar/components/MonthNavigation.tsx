import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface MonthNavigationProps {
    currentDate: Date;
    monthName: string;
    onPreviousMonth: () => void;
    onNextMonth: () => void;
    isDarkMode?: boolean;
}

export const MonthNavigation: React.FC<MonthNavigationProps> = ({
    currentDate,
    monthName,
    onPreviousMonth,
    onNextMonth,
    isDarkMode = false,
}) => {
    const iconColor = isDarkMode ? '#63b3ed' : '#2196F3';
    const navButtonStyle = isDarkMode ? styles.navButtonDark : styles.navButton;

    return (
        <View style={[styles.monthNav, isDarkMode && styles.monthNavDark]}>
            <TouchableOpacity onPress={onPreviousMonth} style={navButtonStyle}>
                <MaterialIcons name="chevron-left" size={28} color={iconColor} />
            </TouchableOpacity>
            <Text style={[styles.monthText, isDarkMode && styles.monthTextDark]}>
                {currentDate.getFullYear()}年 {monthName}
            </Text>
            <TouchableOpacity onPress={onNextMonth} style={navButtonStyle}>
                <MaterialIcons name="chevron-right" size={28} color={iconColor} />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    monthNav: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        marginHorizontal: 16,
        marginTop: 8,
        borderRadius: 12,
    },
    monthNavDark: {
        backgroundColor: 'rgba(45, 55, 72, 0.95)',
    },
    navButton: {
        padding: 4,
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        borderRadius: 8,
    },
    navButtonDark: {
        padding: 4,
        backgroundColor: 'rgba(99, 179, 237, 0.2)',
        borderRadius: 8,
    },
    monthText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    monthTextDark: {
        color: '#e2e8f0',
    },
});

