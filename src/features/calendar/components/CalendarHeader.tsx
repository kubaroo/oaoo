import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface CalendarHeaderProps {
    onClose: () => void;
    isDarkMode?: boolean;
}

export const CalendarHeader: React.FC<CalendarHeaderProps> = ({ onClose, isDarkMode = false }) => {
    return (
        <View style={[styles.header, isDarkMode && styles.headerDark]}>
            <TouchableOpacity onPress={onClose} style={styles.backButton}>
                <MaterialIcons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>カレンダー</Text>
            <View style={styles.headerRight} />
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    headerDark: {
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
    },
    headerRight: {
        width: 40,
    },
});

