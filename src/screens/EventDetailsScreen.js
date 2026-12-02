import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Alert,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import ShareModal from '../components/ShareModal';
import styles from '../styles/EventDetailsScreen_styles';

export default function EventDetailsScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const insets = useSafeAreaInsets();

    const [isBookmarked, setIsBookmarked] = useState(false);
    const [isFollowing, setIsFollowing] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const [shareVisible, setShareVisible] = useState(false);

    // Event data (allow override via route params if provided)
    const event = {
        title: route.params?.title || 'International Band Music Concert',
        date: route.params?.dateText || '14 December, 2021',
        time: route.params?.timeText || 'Tuesday, 4:00PM - 9:00PM',
        location: route.params?.location || 'Gala Convention Center',
        address: route.params?.address || '36 Guild Street London, UK',
        price: route.params?.price || '$120',
        organizer: {
            name: 'Ashfak Sayem',
            role: 'Organizer',
            avatar: require('../../assets/profile-david.jpg'),
        },
        image: route.params?.image || require('../../assets/event-concert-header.jpg'),
        about:
            'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.',
    };

    const handleBuyTicket = () => {
        Alert.alert(
            'Ticket Booked! 🎉',
            `You have successfully purchased a ticket for "${event.title}" for ${event.price}.`,
            [{ text: 'OK' }]
        );
    };

    const handleInvite = () => {
        setShareVisible(true);
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Header Image Area */}
                <View style={styles.headerImageContainer}>
                    <Image source={event.image} style={styles.headerImage} resizeMode="cover" />

                    {/* Top Action Bar */}
                    <View style={[styles.topBar, { paddingTop: insets.top > 0 ? insets.top : 20 }]}>
                        <TouchableOpacity
                            style={styles.iconButton}
                            onPress={() => navigation.goBack()}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
                        </TouchableOpacity>

                        <Text style={styles.headerTitle}>Event Details</Text>

                        <TouchableOpacity
                            style={styles.bookmarkButton}
                            onPress={() => setIsBookmarked(!isBookmarked)}
                            activeOpacity={0.8}
                        >
                            <Ionicons
                                name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                                size={20}
                                color="#FFFFFF"
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Floating Pill: Going + Invite */}
                    <View style={styles.floatingPill}>
                        <View style={styles.avatarGroup}>
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' }}
                                style={[styles.pillAvatar, { zIndex: 3 }]}
                            />
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' }}
                                style={[styles.pillAvatar, { marginLeft: -12, zIndex: 2 }]}
                            />
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80' }}
                                style={[styles.pillAvatar, { marginLeft: -12, zIndex: 1 }]}
                            />
                            <Text style={styles.goingText}>+20 Going</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.inviteButton}
                            onPress={handleInvite}
                            activeOpacity={0.8}
                        >
                            <Text style={styles.inviteText}>Invite</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Content Section */}
                <View style={styles.bodyContent}>
                    {/* Event Title */}
                    <Text style={styles.eventTitle}>{event.title}</Text>

                    {/* Date & Time Row */}
                    <View style={styles.metaRow}>
                        <View style={styles.metaIconContainer}>
                            <Ionicons name="calendar" size={24} color="#5669FF" />
                        </View>
                        <View style={styles.metaTextContainer}>
                            <Text style={styles.metaTitle}>{event.date}</Text>
                            <Text style={styles.metaSubtitle}>{event.time}</Text>
                        </View>
                    </View>

                    {/* Location Row */}
                    <View style={styles.metaRow}>
                        <View style={styles.metaIconContainer}>
                            <Ionicons name="location" size={24} color="#5669FF" />
                        </View>
                        <View style={styles.metaTextContainer}>
                            <Text style={styles.metaTitle}>{event.location}</Text>
                            <Text style={styles.metaSubtitle}>{event.address}</Text>
                        </View>
                    </View>

                    {/* Organizer Row */}
                    <TouchableOpacity
                        style={styles.organizerRow}
                        activeOpacity={0.7}
                        onPress={() => navigation.navigate('OrganizerProfile', { name: event.organizer.name })}
                    >
                        <Image source={event.organizer.avatar} style={styles.organizerAvatar} />
                        <View style={styles.organizerInfo}>
                            <Text style={styles.organizerName}>{event.organizer.name}</Text>
                            <Text style={styles.organizerRole}>{event.organizer.role}</Text>
                        </View>
                        <TouchableOpacity
                            style={[styles.followButton, isFollowing && styles.followingButton]}
                            onPress={() => setIsFollowing(!isFollowing)}
                            activeOpacity={0.8}
                        >
                            <Text style={[styles.followText, isFollowing && styles.followingText]}>
                                {isFollowing ? 'Following' : 'Follow'}
                            </Text>
                        </TouchableOpacity>
                    </TouchableOpacity>

                    {/* About Event */}
                    <View style={styles.aboutSection}>
                        <Text style={styles.sectionTitle}>About Event</Text>
                        <Text style={styles.aboutDescription}>
                            {event.about}{' '}
                            {isExpanded &&
                                'Special guest appearances will happen throughout the evening. VIP passes allow backstage meet and greet. Don’t miss this incredible night of music and memory making!'}
                            <Text
                                style={styles.readMoreText}
                                onPress={() => setIsExpanded(!isExpanded)}
                            >
                                {isExpanded ? ' Read Less' : ' Read More'}
                            </Text>
                        </Text>
                    </View>
                </View>
            </ScrollView>

            {/* Sticky Buy Ticket Button */}
            <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 20) }]}>
                <TouchableOpacity
                    style={styles.buyTicketButton}
                    onPress={handleBuyTicket}
                    activeOpacity={0.85}
                >
                    <Text style={styles.buyTicketText}>BUY TICKET {event.price}</Text>
                    <View style={styles.arrowCircle}>
                        <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
                    </View>
                </TouchableOpacity>
            </View>
            <ShareModal
                visible={shareVisible}
                onClose={() => setShareVisible(false)}
                eventTitle={event.title}
            />
        </View>
    );
}
