import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface FloatingActionButtonsProps {
    showRestoreButton: boolean;
    onRestore: () => void;
    onReset: () => void;
    onDone: () => void;
    onBackgroundChange: () => void;
    primaryColor?: string;
}

export const FloatingActionButtons: React.FC<FloatingActionButtonsProps> = ({
    showRestoreButton,
    onRestore,
    onReset,
    onDone,
    onBackgroundChange,
    primaryColor = '#2196F3',
}) => {
    return (
        <View style={styles.floatingEditActions}>
            {showRestoreButton && (
                <TouchableOpacity
                    style={styles.floatingRestoreButton}
                    onPress={onRestore}
                    activeOpacity={0.7}
                >
                    <Text style={styles.floatingButtonText}>➕</Text>
                </TouchableOpacity>
            )}
            <TouchableOpacity
                style={styles.floatingBackgroundButton}
                onPress={onBackgroundChange}
                activeOpacity={0.7}
            >
                <Text style={styles.floatingButtonText}>🖼️</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.floatingResetButton}
                onPress={onReset}
                activeOpacity={0.7}
            >
                <Text style={styles.floatingButtonText}>🔄</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.floatingDoneButton, { backgroundColor: primaryColor }]}
                onPress={onDone}
                activeOpacity={0.7}
            >
                <Text style={styles.floatingButtonText}>✓</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    floatingEditActions: {
        position: 'absolute',
        bottom: 30,
        right: 20,
        flexDirection: 'row',
        gap: 12,
        zIndex: 9999,
    },
    floatingRestoreButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#4CAF50',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    floatingBackgroundButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#9C27B0',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    floatingResetButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        borderWidth: 1,
        borderColor: '#e0e0e0',
    },
    floatingDoneButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    floatingButtonText: {
        fontSize: 20,
        fontWeight: 'bold',
    },
});

