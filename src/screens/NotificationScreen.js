import React, { useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/NotificationScreen_styles';

const INITIAL_NOTIFICATIONS = [
    {
        id: '1',
        name: 'David Silbia',
        message: "Invite Jo Malone London’s Mother’s",
        time: 'Just now',
        avatar: require('../../assets/profile-david.jpg'),
        hasActions: true,
        status: null,
    },
    {
        id: '2',
        name: 'Adnan Safi',
        message: 'Started following you',
        time: '5 min ago',
        avatar: require('../../assets/event-women-conf.jpg'),
        hasActions: false,
        status: null,
    },
    {
        id: '3',
        name: 'Joan Baker',
        message: 'Invite A virtual Evening of Smooth Jazz',
        time: '20 min ago',
        avatar: require('../../assets/event-smooth-jazz.jpg'),
        hasActions: true,
        status: null,
    },
    {
        id: '4',
        name: 'Ronald C. Kinch',
        message: 'Like you events',
        time: '1 hr ago',
        avatar: require('../../assets/event-concert-header.jpg'),
        hasActions: false,
        status: null,
    },
    {
        id: '5',
        name: 'Clara Tolson',
        message: 'Join your Event Gala Music Festival',
        time: '9 hr ago',
        avatar: require('../../assets/event-hands.png'),
        hasActions: false,
        status: null,
    },
    {
        id: '6',
        name: 'Jennifer Fritz',
        message: 'Invite you International Kids Safe',
        time: 'Tue , 5:10 pm',
        avatar: require('../../assets/event-jomalone.png'),
        hasActions: true,
        status: null,
    },
    {
        id: '7',
        name: 'Eric G. Prickett',
        message: 'Started following you',
        time: 'Wed, 3:30 pm',
        avatar: require('../../assets/profile-david.jpg'),
        hasActions: false,
        status: null,
    },
];

export default function NotificationScreen({ navigation }) {
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

    const handleAction = (id, status) => {
        setNotifications((prev) =>
            prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
    };

    const handleResetAll = () => {
        setNotifications(INITIAL_NOTIFICATIONS);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right', 'bottom']}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#120D26" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Notification</Text>
                </View>
                <TouchableOpacity style={styles.menuButton} onPress={handleResetAll}>
                    <Ionicons name="ellipsis-vertical" size={20} color="#120D26" />
                </TouchableOpacity>
            </View>

            <FlatList
                data={notifications}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <View style={styles.itemRow}>
                        <Image source={item.avatar} style={styles.avatar} />
                        <View style={styles.itemBody}>
                            <View style={styles.topLine}>
                                <Text style={styles.messageText}>
                                    <Text style={styles.senderName}>{item.name} </Text>
                                    {item.message}
                                </Text>
                                <Text style={styles.timeText}>{item.time}</Text>
                            </View>

                            {item.hasActions && item.status === null && (
                                <View style={styles.actionsRow}>
                                    <TouchableOpacity
                                        style={styles.rejectButton}
                                        activeOpacity={0.8}
                                        onPress={() => handleAction(item.id, 'rejected')}
                                    >
                                        <Text style={styles.rejectButtonText}>Reject</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity
                                        style={styles.acceptButton}
                                        activeOpacity={0.85}
                                        onPress={() => handleAction(item.id, 'accepted')}
                                    >
                                        <Text style={styles.acceptButtonText}>Accept</Text>
                                    </TouchableOpacity>
                                </View>
                            )}

                            {item.hasActions && item.status === 'accepted' && (
                                <View style={styles.statusBadgeAccepted}>
                                    <Text style={styles.statusTextAccepted}>Accepted</Text>
                                </View>
                            )}

                            {item.hasActions && item.status === 'rejected' && (
                                <View style={styles.statusBadgeRejected}>
                                    <Text style={styles.statusTextRejected}>Rejected</Text>
                                </View>
                            )}
                        </View>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}
