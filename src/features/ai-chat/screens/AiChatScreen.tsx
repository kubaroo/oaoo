import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import { apiClient } from '../../../shared/services/api';
import { CustomSettings } from '../../../shared/types';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface AiChatScreenProps {
    userId: string;
    onClose: () => void;
    customSettings?: CustomSettings | null;
}

export const AiChatScreen: React.FC<AiChatScreenProps> = ({
    userId,
    onClose,
    customSettings,
}) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollViewRef = useRef<ScrollView>(null);

    const isDarkMode = customSettings?.isDarkMode || false;

    // 스와이프 제스처 설정
    const swipeGesture = Gesture.Pan()
        .onEnd((event) => {
            if (event.velocityX > 500 && event.translationX > 100) {
                onClose();
            }
        })
        .runOnJS(true);

    // 다크모드 색상
    const gradientColors: [string, string] = isDarkMode
        ? ['#1a1a2e', '#16213e']
        : ['#667eea', '#764ba2'];

    const backgroundColor = isDarkMode ? '#000000' : '#ffffff';
    const textColor = isDarkMode ? '#e2e8f0' : '#333333';
    const inputBgColor = isDarkMode ? '#2d3748' : '#f5f5f5';
    const userMessageBg = isDarkMode ? '#FFD700' : '#667eea';
    const userMessageText = isDarkMode ? '#000000' : '#ffffff';
    const aiMessageBg = isDarkMode ? '#2d3748' : '#e3f2fd';
    const aiMessageText = isDarkMode ? '#e2e8f0' : '#333333';

    useEffect(() => {
        // 초기 인사 메시지
        const initialMessage: Message = {
            id: 'initial',
            role: 'assistant',
            content: 'こんにちは！AIアシスタントです。何でもお聞きください。😊',
            timestamp: new Date(),
        };
        setMessages([initialMessage]);
    }, []);

    useEffect(() => {
        // 새 메시지가 추가되면 스크롤을 아래로
        scrollViewRef.current?.scrollToEnd({ animated: true });
    }, [messages]);

    const handleSendMessage = async () => {
        if (!inputText.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: inputText,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputText('');
        setIsLoading(true);

        try {
            const response = await apiClient.chatWithAI(userId, inputText, messages);

            if (response.success && response.message) {
                const aiMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    role: 'assistant',
                    content: response.message,
                    timestamp: new Date(),
                };
                setMessages((prev) => [...prev, aiMessage]);
            } else {
                throw new Error('AI応答がありません');
            }
        } catch (error) {
            console.error('AI 채팅 오류:', error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: '申し訳ございません。エラーが発生しました。もう一度お試しください。',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <GestureDetector gesture={swipeGesture}>
            <LinearGradient
                colors={gradientColors}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.container}
            >
                <SafeAreaView style={styles.safeArea}>
                    {/* 헤더 */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={onClose} style={styles.backButton}>
                            <MaterialIcons name="arrow-back" size={24} color="#fff" />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>🤖 AI チャット</Text>
                        <View style={styles.headerRight} />
                    </View>

                    {/* 채팅 영역 */}
                    <View style={[styles.chatContainer, { backgroundColor }]}>
                        <ScrollView
                            ref={scrollViewRef}
                            style={styles.messagesScrollView}
                            contentContainerStyle={styles.messagesContent}
                            showsVerticalScrollIndicator={false}
                        >
                            {messages.map((message) => (
                                <View
                                    key={message.id}
                                    style={[
                                        styles.messageContainer,
                                        message.role === 'user'
                                            ? styles.userMessageContainer
                                            : styles.aiMessageContainer,
                                    ]}
                                >
                                    <View
                                        style={[
                                            styles.messageBubble,
                                            message.role === 'user'
                                                ? { backgroundColor: userMessageBg }
                                                : { backgroundColor: aiMessageBg },
                                        ]}
                                    >
                                        {message.role === 'assistant' && (
                                            <Text style={styles.aiIcon}>🤖</Text>
                                        )}
                                        <Text
                                            style={[
                                                styles.messageText,
                                                message.role === 'user'
                                                    ? { color: userMessageText }
                                                    : { color: aiMessageText },
                                            ]}
                                        >
                                            {message.content}
                                        </Text>
                                    </View>
                                </View>
                            ))}

                            {isLoading && (
                                <View style={[styles.messageContainer, styles.aiMessageContainer]}>
                                    <View style={[styles.messageBubble, { backgroundColor: aiMessageBg }]}>
                                        <ActivityIndicator size="small" color={isDarkMode ? '#FFD700' : '#667eea'} />
                                        <Text style={[styles.loadingText, { color: aiMessageText }]}>
                                            考え中...
                                        </Text>
                                    </View>
                                </View>
                            )}
                        </ScrollView>

                        {/* 입력 영역 */}
                        <KeyboardAvoidingView
                            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
                        >
                            <View style={styles.inputContainer}>
                                <TextInput
                                    style={[
                                        styles.input,
                                        { backgroundColor: inputBgColor, color: textColor }
                                    ]}
                                    placeholder="メッセージを入力..."
                                    placeholderTextColor={isDarkMode ? '#718096' : '#999'}
                                    value={inputText}
                                    onChangeText={setInputText}
                                    multiline
                                    maxLength={500}
                                />
                                <TouchableOpacity
                                    style={[
                                        styles.sendButton,
                                        { backgroundColor: isDarkMode ? '#FFD700' : '#667eea' },
                                        (!inputText.trim() || isLoading) && styles.sendButtonDisabled,
                                    ]}
                                    onPress={handleSendMessage}
                                    disabled={!inputText.trim() || isLoading}
                                >
                                    <MaterialIcons
                                        name="send"
                                        size={24}
                                        color={isDarkMode ? '#000000' : '#ffffff'}
                                    />
                                </TouchableOpacity>
                            </View>
                        </KeyboardAvoidingView>
                    </View>
                </SafeAreaView>
            </LinearGradient>
        </GestureDetector>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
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
    chatContainer: {
        flex: 1,
        marginHorizontal: 16,
        marginTop: 8,
        marginBottom: 16,
        borderRadius: 12,
        overflow: 'hidden',
    },
    messagesScrollView: {
        flex: 1,
    },
    messagesContent: {
        padding: 16,
    },
    messageContainer: {
        marginBottom: 12,
    },
    userMessageContainer: {
        alignItems: 'flex-end',
    },
    aiMessageContainer: {
        alignItems: 'flex-start',
    },
    messageBubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 16,
    },
    aiIcon: {
        fontSize: 16,
        marginBottom: 4,
    },
    messageText: {
        fontSize: 15,
        lineHeight: 20,
    },
    loadingText: {
        fontSize: 13,
        marginTop: 8,
        fontStyle: 'italic',
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 12,
        gap: 8,
        borderTopWidth: 1,
        borderTopColor: '#e5e7eb',
    },
    input: {
        flex: 1,
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 15,
        maxHeight: 100,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
    },
    sendButtonDisabled: {
        opacity: 0.5,
    },
});

export default AiChatScreen;

