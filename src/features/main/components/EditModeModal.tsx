import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Pressable } from 'react-native';

interface EditModeModalProps {
    visible: boolean;
    onClose: () => void;
    onConfirm: () => void;
    primaryColor?: string;
}

export const EditModeEnterModal: React.FC<EditModeModalProps> = ({
    visible,
    onClose,
    onConfirm,
    primaryColor = '#2196F3',
}) => {
    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <Pressable style={styles.modalOverlay} onPress={onClose}>
                <View style={styles.editModeAlert}>
                    <View style={styles.alertHeader}>
                        <Text style={styles.alertTitle}>🎨 編集モード</Text>
                        <Text style={styles.alertSubtitle}>
                            アイコンをドラッグして移動し{'\n'}
                            アイコンをタップしてカスタマイズ
                        </Text>
                    </View>
                    <View style={styles.alertButtons}>
                        <TouchableOpacity
                            style={styles.alertCancelButton}
                            onPress={onClose}
                        >
                            <Text style={styles.alertCancelText}>キャンセル</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.alertConfirmButton, { backgroundColor: primaryColor }]}
                            onPress={onConfirm}
                        >
                            <Text style={styles.alertConfirmText}>編集開始</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Pressable>
        </Modal>
    );
};

export const EditModeExitModal: React.FC<EditModeModalProps> = ({
    visible,
    onClose,
    onConfirm,
    primaryColor = '#2196F3',
}) => {
    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            <Pressable style={styles.modalOverlay} onPress={onClose}>
                <View style={styles.editModeAlert}>
                    <View style={styles.alertHeader}>
                        <Text style={styles.alertTitle}>✅ 編集完了</Text>
                        <Text style={styles.alertSubtitle}>
                            レイアウトが保存されました！{'\n'}
                            編集を終了しますか？
                        </Text>
                    </View>
                    <View style={styles.alertButtons}>
                        <TouchableOpacity
                            style={styles.alertCancelButton}
                            onPress={onClose}
                        >
                            <Text style={styles.alertCancelText}>続ける</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.alertConfirmButton, { backgroundColor: primaryColor }]}
                            onPress={onConfirm}
                        >
                            <Text style={styles.alertConfirmText}>完了</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Pressable>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    editModeAlert: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        width: '100%',
        maxWidth: 320,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.25,
        shadowRadius: 20,
        elevation: 10,
    },
    alertHeader: {
        alignItems: 'center',
        marginBottom: 24,
    },
    alertTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    alertSubtitle: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        lineHeight: 22,
    },
    alertButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    alertCancelButton: {
        flex: 1,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 12,
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
    },
    alertCancelText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#666',
    },
    alertConfirmButton: {
        flex: 1,
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 12,
        alignItems: 'center',
    },
    alertConfirmText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
    },
});

