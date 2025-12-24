
import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Text, Platform } from 'react-native';
import { useTheme, Colors } from '../../theme/colors';
import { Radius } from '../../theme/radius';
import { Spacing } from '../../theme/spacing';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';

interface ChatInputProps {
    onSend: (text: string, audio?: { uri: string, type: string, name: string }) => void;
    loading?: boolean;
    placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, loading, placeholder }) => {
    const theme = useTheme();
    const [text, setText] = useState('');
    const {
        startRecording,
        stopRecording,
        cancelRecording,
        recordingState,
        formattedDuration
    } = useAudioRecorder();

    const handleSendText = () => {
        if (text.trim()) {
            onSend(text.trim());
            setText('');
        }
    };

    const handleStartRecording = async () => {
        await startRecording();
    };

    const handleStopAndSend = async () => {
        const uri = await stopRecording();
        if (uri) {
            const audioFile = {
                uri: Platform.OS === 'ios' ? uri.replace('file://', '') : uri,
                type: 'audio/m4a',
                name: 'audio.m4a'
            };
            onSend('', audioFile);
        }
    };

    const handleCancel = async () => {
        await cancelRecording();
    };

    const styles = StyleSheet.create({
        container: {
            flexDirection: 'row',
            alignItems: 'center',
            padding: Spacing['spacing-element-m'],
            backgroundColor: theme.background,
            borderTopWidth: 1,
            borderTopColor: theme.border,
        },
        inputContainer: {
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.surfaceAlt,
            borderRadius: Radius.pill,
            paddingHorizontal: Spacing['spacing-group-s'],
            minHeight: 48,
        },
        input: {
            flex: 1,
            fontSize: 16,
            fontFamily: 'Inter_400Regular',
            color: theme.textPrimary,
            maxHeight: 100,
            paddingVertical: 12,
        },
        actionButton: {
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: theme.brand.normal,
            justifyContent: 'center',
            alignItems: 'center',
            marginLeft: Spacing['spacing-element-s'],
        },
        recordingContainer: {
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: theme.surfaceAlt,
            borderRadius: Radius.pill,
            paddingHorizontal: Spacing['spacing-group-s'],
            height: 48,
        },
        recordingDuration: {
            flex: 1,
            textAlign: 'center',
            color: theme.textPrimary,
            fontFamily: 'Inter_600SemiBold',
        },
        cancelButton: {
             padding: 8,
        }
    });

    if (recordingState !== 'idle') {
         return (
            <View style={styles.container}>
                <View style={styles.recordingContainer}>
                    <TouchableOpacity onPress={handleCancel} style={styles.cancelButton}>
                         <Ionicons name="trash-outline" size={24} color={Colors.semantic.error.normal} />
                    </TouchableOpacity>

                    <View style={{flex: 1, alignItems: 'center', flexDirection: 'row', justifyContent: 'center'}}>
                         <View style={{
                             width: 8,
                             height: 8,
                             borderRadius: 4,
                             backgroundColor: Colors.semantic.error.normal,
                             marginRight: 8
                         }} />
                         <Text style={styles.recordingDuration}>{formattedDuration}</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={handleStopAndSend}
                >
                    <Ionicons name="arrow-up" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>
         );
    }

    return (
        <View style={styles.container}>
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    value={text}
                    onChangeText={setText}
                    placeholder={placeholder || "Ask something..."}
                    placeholderTextColor={theme.placeholder}
                    multiline
                />
            </View>

            {text.trim() ? (
                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={handleSendText}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator size="small" color="#FFF" />
                    ) : (
                        <Ionicons name="arrow-up" size={24} color="#FFF" />
                    )}
                </TouchableOpacity>
            ) : (
                <TouchableOpacity
                    style={[styles.actionButton, { backgroundColor: 'transparent' }]}
                    onPress={handleStartRecording}
                    disabled={loading}
                >
                     <Ionicons name="mic" size={24} color={theme.textSecondary} />
                </TouchableOpacity>
            )}
        </View>
    );
};
