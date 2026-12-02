import React from 'react';
import { View, Text, Modal, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/ShareModal_styles';

const SHARE_OPTIONS = [
    { key: 'copy', label: 'Copy Link', icon: 'copy', bg: '#EAEAEA', iconColor: '#48465B' },
    { key: 'whatsapp', label: 'WhatsApp', icon: 'logo-whatsapp', bg: '#25D366', iconColor: '#FFFFFF' },
    { key: 'facebook', label: 'Facebook', icon: 'logo-facebook', bg: '#1877F2', iconColor: '#FFFFFF' },
    { key: 'messenger', label: 'Messenger', icon: 'chatbubble-ellipses', bg: '#7C4DFF', iconColor: '#FFFFFF' },
    { key: 'twitter', label: 'Twitter', icon: 'logo-twitter', bg: '#1DA1F2', iconColor: '#FFFFFF' },
    { key: 'instagram', label: 'Instagram', icon: 'logo-instagram', bg: '#E1306C', iconColor: '#FFFFFF' },
    { key: 'skype', label: 'Skype', icon: 'logo-skype', bg: '#00AFF0', iconColor: '#FFFFFF' },
    { key: 'message', label: 'Message', icon: 'chatbubble', bg: '#34C759', iconColor: '#FFFFFF' },
];

export default function ShareModal({ visible, onClose, eventTitle }) {
    const handleShareOption = (option) => {
        const message =
            option.key === 'copy'
                ? `Copied link for "${eventTitle || 'this event'}" to clipboard.`
                : `Shared "${eventTitle || 'this event'}" via ${option.label}.`;
        Alert.alert(option.key === 'copy' ? 'Link Copied' : 'Shared!', message, [
            { text: 'OK', onPress: onClose },
        ]);
    };

    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
            <View style={styles.backdrop}>
                <TouchableOpacity style={styles.backdropDismiss} activeOpacity={1} onPress={onClose} />
                <View style={styles.sheet}>
                    <View style={styles.dragHandle} />
                    <Text style={styles.title}>Share with friends</Text>

                    <View style={styles.grid}>
                        {SHARE_OPTIONS.map((item) => (
                            <TouchableOpacity
                                key={item.key}
                                style={styles.shareItem}
                                activeOpacity={0.75}
                                onPress={() => handleShareOption(item)}
                            >
                                <View style={[styles.iconTile, { backgroundColor: item.bg }]}>
                                    <Ionicons name={item.icon} size={24} color={item.iconColor} />
                                </View>
                                <Text style={styles.shareLabel} numberOfLines={1}>
                                    {item.label}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <TouchableOpacity
                        style={styles.cancelButton}
                        activeOpacity={0.8}
                        onPress={onClose}
                    >
                        <Text style={styles.cancelText}>CANCEL</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}
