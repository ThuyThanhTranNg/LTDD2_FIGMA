import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, DrawerActions } from '@react-navigation/native';
import InviteFriendModal from '../components/InviteFriendModal';
import FilterModal from '../components/FilterModal';
import styles from '../styles/HomeScreen_styles';

const CATEGORIES = [
    { key: 'sports', label: 'Sports', color: '#F0635A', iconSet: 'ionicons', icon: 'basketball-outline' },
    { key: 'music', label: 'Music', color: '#F59762', iconSet: 'ionicons', icon: 'musical-notes' },
    { key: 'food', label: 'Food', color: '#29D697', iconSet: 'mci', icon: 'silverware-fork-knife' },
    { key: 'art', label: 'Art', color: '#46CDFB', iconSet: 'ionicons', icon: 'color-palette-outline' },
];

const UPCOMING_EVENTS = [
    {
        id: '1',
        date: '10',
        month: 'JUNE',
        title: 'International Band Mu...',
        fullTitle: 'International Band Music Concert',
        category: 'music',
        going: '+20 Going',
        location: '36 Guild Street London, UK',
        image: require('../../assets/event-hands.png'),
    },
    {
        id: '2',
        date: '10',
        month: 'JUNE',
        title: 'Jo Malone...',
        fullTitle: "Jo Malone London's Mother's Day Presents",
        category: 'art',
        going: '+20 Going',
        location: 'Radius Gallery...',
        image: require('../../assets/event-jomalone.png'),
    },
];

const ATTENDEE_AVATARS = [
    require('../../assets/profile-david.jpg'),
    require('../../assets/event-women-conf.jpg'),
    require('../../assets/event-concert-header.jpg'),
];

export default function HomeScreen() {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [inviteVisible, setInviteVisible] = useState(false);
    const [filterVisible, setFilterVisible] = useState(false);
    const [activeFilterCategories, setActiveFilterCategories] = useState([]);

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredEvents = UPCOMING_EVENTS.filter((item) => {
        const matchesCategory = !selectedCategory || item.category === selectedCategory;
        const matchesFilterCategories =
            activeFilterCategories.length === 0 || activeFilterCategories.includes(item.category);
        const matchesQuery =
            !normalizedQuery ||
            item.title.toLowerCase().includes(normalizedQuery) ||
            item.fullTitle.toLowerCase().includes(normalizedQuery) ||
            item.location.toLowerCase().includes(normalizedQuery);
        return matchesCategory && matchesFilterCategories && matchesQuery;
    });

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                    <View style={styles.headerTop}>
                        <TouchableOpacity
                            style={styles.menuButton}
                            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
                        >
                            <Ionicons name="menu" size={26} color="#fff" />
                        </TouchableOpacity>
                        <View style={styles.locationContainer}>
                            <View style={styles.locationLabelRow}>
                                <Text style={styles.locationLabel}>Current Location</Text>
                                <Ionicons name="caret-down" size={11} color="rgba(255,255,255,0.75)" />
                            </View>
                            <Text style={styles.locationValue}>New York, USA</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.notificationButton}
                            onPress={() => navigation.navigate('Notification')}
                        >
                            <Ionicons name="notifications-outline" size={20} color="#fff" />
                            <View style={styles.notificationDot} />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.searchRow}>
                        <View style={styles.searchBox}>
                            <Ionicons name="search" size={22} color="#fff" />
                            <View style={styles.searchDivider} />
                            <TextInput
                                placeholder="Search..."
                                placeholderTextColor="rgba(255,255,255,0.4)"
                                style={styles.searchInput}
                                value={searchQuery}
                                onChangeText={setSearchQuery}
                                returnKeyType="search"
                            />
                            {searchQuery.length > 0 && (
                                <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearSearchBtn}>
                                    <Ionicons name="close-circle" size={18} color="rgba(255,255,255,0.75)" />
                                </TouchableOpacity>
                            )}
                        </View>
                        <TouchableOpacity
                            style={styles.filterButton}
                            onPress={() => setFilterVisible(true)}
                        >
                            <View style={styles.filterIconCircle}>
                                <Ionicons name="filter" size={13} color="#4A43EC" />
                            </View>
                            <Text style={styles.filterText}>Filters</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoryRow}
                    style={styles.categoryScroll}
                >
                    {CATEGORIES.map((cat) => {
                        const isSelected = selectedCategory === cat.key;
                        return (
                            <TouchableOpacity
                                key={cat.key}
                                activeOpacity={0.85}
                                onPress={() => setSelectedCategory(isSelected ? null : cat.key)}
                                style={[
                                    styles.categoryChip,
                                    { backgroundColor: cat.color },
                                    isSelected && styles.categoryChipActive,
                                ]}
                            >
                                {cat.iconSet === 'mci' ? (
                                    <MaterialCommunityIcons name={cat.icon} size={18} color="#fff" />
                                ) : (
                                    <Ionicons name={cat.icon} size={18} color="#fff" />
                                )}
                                <Text style={styles.categoryText}>{cat.label}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Upcoming Events</Text>
                    <TouchableOpacity style={styles.seeAllRow}>
                        <Text style={styles.seeAll}>See All</Text>
                        <Ionicons name="caret-forward" size={12} color="#747688" />
                    </TouchableOpacity>
                </View>

                <FlatList
                    horizontal
                    data={filteredEvents}
                    keyExtractor={(item) => item.id}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.eventsListContent}
                    ListEmptyComponent={
                        <View style={styles.emptySearchBox}>
                            <Text style={styles.emptySearchText}>No matching events found</Text>
                        </View>
                    }
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.eventCard}
                            activeOpacity={0.85}
                            onPress={() =>
                                navigation.navigate('EventDetails', {
                                    title: item.title.startsWith('International')
                                        ? 'International Band Music Concert'
                                        : "Jo Malone London's Mother's Day Presents",
                                    dateText: '14 December, 2021',
                                    timeText: 'Tuesday, 4:00PM - 9:00PM',
                                    location: item.location,
                                    image: item.image,
                                    price: '$120',
                                })
                            }
                        >
                            <View style={styles.eventImageWrapper}>
                                <Image source={item.image} style={styles.eventImage} />
                                <View style={styles.dateBadge}>
                                    <Text style={styles.dateNumber}>{item.date}</Text>
                                    <Text style={styles.dateMonth}>{item.month}</Text>
                                </View>
                                <TouchableOpacity style={styles.bookmarkIcon}>
                                    <Ionicons name="bookmark" size={15} color="#EB5757" />
                                </TouchableOpacity>
                            </View>
                            <Text style={styles.eventTitle} numberOfLines={1}>{item.title}</Text>
                            <View style={styles.goingRow}>
                                <View style={styles.avatarStack}>
                                    {ATTENDEE_AVATARS.map((avatar, index) => (
                                        <Image
                                            key={index}
                                            source={avatar}
                                            style={[
                                                styles.avatarItem,
                                                index > 0 && { marginLeft: -8 },
                                                { zIndex: ATTENDEE_AVATARS.length - index },
                                            ]}
                                        />
                                    ))}
                                </View>
                                <Text style={styles.eventGoing}>{item.going}</Text>
                            </View>
                            <View style={styles.eventLocationRow}>
                                <Ionicons name="location-sharp" size={14} color="#747688" />
                                <Text style={styles.eventLocation} numberOfLines={1}>{item.location}</Text>
                            </View>
                        </TouchableOpacity>
                    )}
                />

                <TouchableOpacity
                    activeOpacity={0.9}
                    style={styles.inviteBanner}
                    onPress={() => setInviteVisible(true)}
                >
                    <View style={styles.inviteLeft}>
                        <Text style={styles.inviteTitle}>Invite your friends</Text>
                        <Text style={styles.inviteSubtitle}>Get $20 for ticket</Text>
                        <View style={styles.inviteButton}>
                            <Text style={styles.inviteButtonText}>INVITE</Text>
                        </View>
                    </View>
                    <View style={styles.inviteIllustration}>
                        <View style={[styles.confettiDot, { top: 8, left: 14, backgroundColor: '#F0635A' }]} />
                        <View style={[styles.confettiDot, { top: 22, right: 16, backgroundColor: '#5669FF' }]} />
                        <View style={[styles.confettiDot, { bottom: 14, left: 20, backgroundColor: '#29D697' }]} />
                        <View style={[styles.confettiDot, { bottom: 20, right: 10, backgroundColor: '#F59762' }]} />
                        <View style={styles.giftBoxWrap}>
                            <Ionicons name="gift" size={62} color="#5669FF" />
                        </View>
                    </View>
                </TouchableOpacity>

                <View style={[styles.sectionHeader, { marginTop: 24 }]}>
                    <Text style={styles.sectionTitle}>Nearby You</Text>
                    <TouchableOpacity style={styles.seeAllRow}>
                        <Text style={styles.seeAll}>See All</Text>
                        <Ionicons name="caret-forward" size={12} color="#747688" />
                    </TouchableOpacity>
                </View>
            </ScrollView>

            <InviteFriendModal
                visible={inviteVisible}
                onClose={() => setInviteVisible(false)}
            />
            <FilterModal
                visible={filterVisible}
                onClose={() => setFilterVisible(false)}
                onApply={({ categories }) => setActiveFilterCategories(categories)}
            />
        </View>
    );
}