import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface DeleteButtonProps {
  onPress: () => void;
  isDarkMode: boolean;
}

const DeleteButton: React.FC<DeleteButtonProps> = ({ onPress, isDarkMode }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>메모 삭제</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  button: {
    backgroundColor: '#FF3B30',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DeleteButton;
