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
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import styles from '../styles/OrganizerProfileScreen_styles';

const ORGANIZER_EVENTS = [
    {
        id: '1',
        title: 'A virtual evening of smooth jazz',
        date: '1ST MAY- SAT -2:00 PM',
        image: require('../../assets/event-smooth-jazz.jpg'),
        location: 'Jazz Lounge Online',
        price: '$80',
    },
    {
        id: '2',
        title: "Jo malone london's mother's day",
        date: '1ST MAY- SAT -2:00 PM',
        image: require('../../assets/event-jomalone.png'),
        location: 'Radius Gallery - Santa Cruz, CA',
        price: '$120',
    },
    {
        id: '3',
        title: "Women's leadership conference",
        date: '1ST MAY- SAT -2:00 PM',
        image: require('../../assets/event-women-conf.jpg'),
        location: 'Grand Ballroom Chicago, IL',
        price: '$150',
    },
];

const REVIEWS = [
    {
        id: '1',
        name: 'Rocks Velkeinjen',
        date: '10 Feb',
        rating: 4,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
        content:
            'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
    },
    {
        id: '2',
        name: 'Angelina Zolly',
        date: '10 Feb',
        rating: 5,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
        content:
            'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
    },
    {
        id: '3',
        name: 'Zenifero Bolex',
        date: '10 Feb',
        rating: 4,
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&q=80',
        content:
            'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
    },
];

export default function OrganizerProfileScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const [activeTab, setActiveTab] = useState('ABOUT'); // 'ABOUT' | 'EVENT' | 'REVIEWS'
    const [isFollowing, setIsFollowing] = useState(false);
    const [isAboutExpanded, setIsAboutExpanded] = useState(false);

    const organizerName = route.params?.name || 'David  Silbia';

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <Ionicons
                    key={i}
                    name={i <= rating ? 'star' : 'star-outline'}
                    size={15}
                    color="#FAC915"
                    style={{ marginRight: 2 }}
                />
            );
        }
        return <View style={styles.starsRow}>{stars}</View>;
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* Top Navigation Bar */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                >
                    <Ionicons name="arrow-back" size={24} color="#120D26" />
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.moreButton}
                    onPress={() => Alert.alert('Options', 'Share organizer profile, report or block.')}
                    activeOpacity={0.7}
                >
                    <Ionicons name="ellipsis-vertical" size={22} color="#120D26" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Profile Avatar & Info */}
                <View style={styles.profileSection}>
                    <View style={styles.avatarWrapper}>
                        <Image
                            source={require('../../assets/profile-david.jpg')}
                            style={styles.avatar}
                        />
                    </View>

                    <Text style={styles.name}>{organizerName}</Text>

                    {/* Stats */}
                    <View style={styles.statsContainer}>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>350</Text>
                            <Text style={styles.statLabel}>Following</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>346</Text>
                            <Text style={styles.statLabel}>Followers</Text>
                        </View>
                    </View>

                    {/* Action Buttons */}
                    <View style={styles.actionsRow}>
                        <TouchableOpacity
                            style={[styles.followButton, isFollowing && styles.followingButton]}
                            onPress={() => setIsFollowing(!isFollowing)}
                            activeOpacity={0.8}
                        >
                            <Ionicons
                                name={isFollowing ? 'checkmark' : 'person-add-outline'}
                                size={18}
                                color={isFollowing ? '#5669FF' : '#FFFFFF'}
                                style={{ marginRight: 6 }}
                            />
                            <Text style={[styles.followButtonText, isFollowing && styles.followingButtonText]}>
                                {isFollowing ? 'Following' : 'Follow'}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.messageButton}
                            onPress={() => Alert.alert('Messages', `Start a conversation with ${organizerName}`)}
                            activeOpacity={0.8}
                        >
                            <Ionicons
                                name="chatbubble-outline"
                                size={18}
                                color="#5669FF"
                                style={{ marginRight: 6 }}
                            />
                            <Text style={styles.messageButtonText}>Massages</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Tab Navigation */}
                <View style={styles.tabBar}>
                    {['ABOUT', 'EVENT', 'REVIEWS'].map((tab) => {
                        const isActive = activeTab === tab;
                        return (
                            <TouchableOpacity
                                key={tab}
                                style={[styles.tabItem, isActive && styles.tabItemActive]}
                                onPress={() => setActiveTab(tab)}
                                activeOpacity={0.7}
                            >
                                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                                    {tab}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Tab Content */}
                <View style={styles.tabContentArea}>
                    {/* Tab 1: ABOUT */}
                    {activeTab === 'ABOUT' && (
                        <View style={styles.aboutContainer}>
                            <Text style={styles.aboutText}>
                                Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.{' '}
                                {isAboutExpanded &&
                                    'David Silbia has been organizing top-tier musical, cultural, and community gatherings across London, San Francisco, and New York for over 8 years.'}
                                <Text
                                    style={styles.readMoreText}
                                    onPress={() => setIsAboutExpanded(!isAboutExpanded)}
                                >
                                    {isAboutExpanded ? ' Read Less' : ' Read More'}
                                </Text>
                            </Text>
                        </View>
                    )}

                    {/* Tab 2: EVENT */}
                    {activeTab === 'EVENT' && (
                        <View style={styles.eventsContainer}>
                            {ORGANIZER_EVENTS.map((item) => (
                                <TouchableOpacity
                                    key={item.id}
                                    style={styles.eventCard}
                                    activeOpacity={0.85}
                                    onPress={() =>
                                        navigation.navigate('EventDetails', {
                                            title: item.title,
                                            dateText: item.date,
                                            location: item.location,
                                            price: item.price,
                                            image: item.image,
                                        })
                                    }
                                >
                                    <Image source={item.image} style={styles.eventThumb} />
                                    <View style={styles.eventCardInfo}>
                                        <Text style={styles.eventCardDate}>{item.date}</Text>
                                        <Text style={styles.eventCardTitle} numberOfLines={2}>
                                            {item.title}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                    {/* Tab 3: REVIEWS */}
                    {activeTab === 'REVIEWS' && (
                        <View style={styles.reviewsContainer}>
                            {REVIEWS.map((review) => (
                                <View key={review.id} style={styles.reviewCard}>
                                    <View style={styles.reviewHeader}>
                                        <Image source={{ uri: review.avatar }} style={styles.reviewerAvatar} />
                                        <View style={styles.reviewerInfo}>
                                            <Text style={styles.reviewerName}>{review.name}</Text>
                                            {renderStars(review.rating)}
                                        </View>
                                        <Text style={styles.reviewDate}>{review.date}</Text>
                                    </View>
                                    <Text style={styles.reviewContent}>{review.content}</Text>
                                </View>
                            ))}
                        </View>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
