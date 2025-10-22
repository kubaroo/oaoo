import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CalendarLocale } from '../utils/holidays';

interface LocaleSelectorProps {
    locale: CalendarLocale;
    onLocaleChange: (locale: CalendarLocale) => void;
    isDarkMode?: boolean;
}

export const LocaleSelector: React.FC<LocaleSelectorProps> = ({
    locale,
    onLocaleChange,
    isDarkMode = false,
}) => {
    const activeStyle = isDarkMode ? styles.activeLocaleDark : styles.activeLocale;
    const activeTextStyle = isDarkMode ? styles.activeLocaleTextDark : styles.activeLocaleText;

    return (
        <View style={styles.localeSelector}>
            <TouchableOpacity
                style={[styles.localeButton, locale === 'ja' && activeStyle]}
                onPress={() => onLocaleChange('ja')}
            >
                <Text style={[styles.localeText, locale === 'ja' && activeTextStyle]}>
                    🇯🇵 日本
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.localeButton, locale === 'en' && activeStyle]}
                onPress={() => onLocaleChange('en')}
            >
                <Text style={[styles.localeText, locale === 'en' && activeTextStyle]}>
                    🇺🇸 US
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.localeButton, locale === 'ko' && activeStyle]}
                onPress={() => onLocaleChange('ko')}
            >
                <Text style={[styles.localeText, locale === 'ko' && activeTextStyle]}>
                    🇰🇷 한국
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    localeSelector: {
        flexDirection: 'row',
        justifyContent: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        gap: 8,
    },
    localeButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
    activeLocale: {
        backgroundColor: '#fff',
    },
    activeLocaleDark: {
        backgroundColor: '#2d3748',
    },
    localeText: {
        fontSize: 14,
        color: '#fff',
        fontWeight: '600',
    },
    activeLocaleText: {
        color: '#667eea',
    },
    activeLocaleTextDark: {
        color: '#90cdf4',
    },
});

