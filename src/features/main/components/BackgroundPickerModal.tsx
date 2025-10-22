import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    Pressable,
    ScrollView,
    Image,
    Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

interface BackgroundPickerModalProps {
    visible: boolean;
    currentBackground?: string;
    onClose: () => void;
    onSelectColor: (color: string) => void;
    onSelectImage: (imageUri: string) => void;
}

const PRESET_COLORS = [
    '#f5f5f5', '#ffffff', '#000000', '#2196F3', '#4CAF50',
    '#FF9800', '#E91E63', '#9C27B0', '#FF5722', '#607D8B',
    '#795548', '#FFC107', '#00BCD4', '#8BC34A', '#FF6B6B',
    '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD',
];

const GRADIENT_PRESETS = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
];

export const BackgroundPickerModal: React.FC<BackgroundPickerModalProps> = ({
    visible,
    currentBackground,
    onClose,
    onSelectColor,
    onSelectImage,
}) => {
    const [selectedTab, setSelectedTab] = useState<'colors' | 'gradients' | 'photos'>('colors');

    const pickImageFromGallery = async () => {
        try {
            // 권한 요청
            const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (permissionResult.granted === false) {
                Alert.alert('権限が必要', 'アルバムにアクセスするには権限が必要です。');
                return;
            }

            // 이미지 선택
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [9, 16], // 세로 화면 비율
                quality: 0.8,
            });

            if (!result.canceled && result.assets[0]) {
                onSelectImage(result.assets[0].uri);
                onClose();
            }
        } catch (error) {
            console.error('이미지 선택 오류:', error);
            Alert.alert('エラー', '画像を選択中にエラーが発生しました。');
        }
    };

    const takePhoto = async () => {
        try {
            // 카메라 권한 요청
            const permissionResult = await ImagePicker.requestCameraPermissionsAsync();

            if (permissionResult.granted === false) {
                Alert.alert('権限が必要', 'カメラにアクセスするには権限が必要です。');
                return;
            }

            // 사진 촬영
            const result = await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                aspect: [9, 16],
                quality: 0.8,
            });

            if (!result.canceled && result.assets[0]) {
                onSelectImage(result.assets[0].uri);
                onClose();
            }
        } catch (error) {
            console.error('사진 촬영 오류:', error);
            Alert.alert('エラー', '写真撮影中にエラーが発生しました。');
        }
    };

    if (!visible) return null;

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="slide"
            onRequestClose={onClose}
        >
            <Pressable style={styles.overlay} onPress={onClose}>
                <View style={styles.container}>
                    {/* 헤더 */}
                    <View style={styles.header}>
                        <Text style={styles.title}>背景画面選択</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Text style={styles.closeText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    {/* 탭 메뉴 */}
                    <View style={styles.tabContainer}>
                        <TouchableOpacity
                            style={[styles.tab, selectedTab === 'colors' && styles.activeTab]}
                            onPress={() => setSelectedTab('colors')}
                        >
                            <Text style={[styles.tabText, selectedTab === 'colors' && styles.activeTabText]}>
                                🎨 カラー
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, selectedTab === 'gradients' && styles.activeTab]}
                            onPress={() => setSelectedTab('gradients')}
                        >
                            <Text style={[styles.tabText, selectedTab === 'gradients' && styles.activeTabText]}>
                                🌈 グラデーション
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.tab, selectedTab === 'photos' && styles.activeTab]}
                            onPress={() => setSelectedTab('photos')}
                        >
                            <Text style={[styles.tabText, selectedTab === 'photos' && styles.activeTabText]}>
                                📷 写真
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* 컨텐츠 */}
                    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                        {selectedTab === 'colors' && (
                            <View style={styles.colorsGrid}>
                                {PRESET_COLORS.map((color, index) => (
                                    <TouchableOpacity
                                        key={`bg-color-${index}-${color}`}
                                        style={[
                                            styles.colorOption,
                                            { backgroundColor: color },
                                            currentBackground === color && styles.selectedOption,
                                        ]}
                                        onPress={() => {
                                            onSelectColor(color);
                                            onClose();
                                        }}
                                    >
                                        {currentBackground === color && (
                                            <Text style={styles.checkmark}>✓</Text>
                                        )}
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        {selectedTab === 'gradients' && (
                            <View style={styles.gradientsContainer}>
                                <Text style={styles.comingSoon}>グラデーション機能は近日公開予定です！🌈</Text>
                            </View>
                        )}

                        {selectedTab === 'photos' && (
                            <View style={styles.photosContainer}>
                                <TouchableOpacity
                                    style={styles.photoOption}
                                    onPress={pickImageFromGallery}
                                >
                                    <Text style={styles.photoOptionIcon}>📱</Text>
                                    <Text style={styles.photoOptionTitle}>アルバムから選択</Text>
                                    <Text style={styles.photoOptionDescription}>
                                        ギャラリーからお好みの写真を選択してください
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.photoOption}
                                    onPress={takePhoto}
                                >
                                    <Text style={styles.photoOptionIcon}>📸</Text>
                                    <Text style={styles.photoOptionTitle}>写真撮影</Text>
                                    <Text style={styles.photoOptionDescription}>
                                        カメラで新しい写真を撮影してください
                                    </Text>
                                </TouchableOpacity>

                                {currentBackground && currentBackground.startsWith('file://') && (
                                    <View style={styles.currentImageContainer}>
                                        <Text style={styles.currentImageTitle}>現在の背景画面</Text>
                                        <Image
                                            source={{ uri: currentBackground }}
                                            style={styles.currentImage}
                                            resizeMode="cover"
                                        />
                                    </View>
                                )}
                            </View>
                        )}
                    </ScrollView>
                </View>
            </Pressable>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    container: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '80%',
        minHeight: '60%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    closeButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#f5f5f5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeText: {
        fontSize: 16,
        color: '#666',
    },
    tabContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingTop: 16,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 12,
        marginHorizontal: 4,
        backgroundColor: '#f5f5f5',
        alignItems: 'center',
    },
    activeTab: {
        backgroundColor: '#2196F3',
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
    },
    activeTabText: {
        color: '#fff',
    },
    content: {
        flex: 1,
        padding: 20,
    },
    colorsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        justifyContent: 'center',
    },
    colorOption: {
        width: 60,
        height: 60,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#e0e0e0',
    },
    selectedOption: {
        borderColor: '#2196F3',
        borderWidth: 3,
    },
    checkmark: {
        fontSize: 24,
        color: '#fff',
        fontWeight: 'bold',
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    gradientsContainer: {
        alignItems: 'center',
        paddingVertical: 40,
    },
    comingSoon: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
    },
    photosContainer: {
        gap: 16,
    },
    photoOption: {
        backgroundColor: '#f8f9fa',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#e9ecef',
    },
    photoOptionIcon: {
        fontSize: 48,
        marginBottom: 12,
    },
    photoOptionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    photoOptionDescription: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
    },
    currentImageContainer: {
        marginTop: 20,
        alignItems: 'center',
    },
    currentImageTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 12,
    },
    currentImage: {
        width: 120,
        height: 200,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#2196F3',
    },
});
