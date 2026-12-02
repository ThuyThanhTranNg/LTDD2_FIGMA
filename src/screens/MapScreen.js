import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    ScrollView,
    StatusBar,
    Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/MapScreen_styles';

const { width } = Dimensions.get('window');

const CATEGORIES = [
    { id: 'sports', label: 'Sports', icon: 'basketball', iconLib: 'Ionicons', color: '#F0635A' },
    { id: 'music', label: 'Music', icon: 'musical-notes', iconLib: 'Ionicons', color: '#7D79E7' },
    { id: 'food', label: 'Food', icon: 'silverware-fork-knife', iconLib: 'MaterialCommunityIcons', color: '#29D697' },
    { id: 'art', label: 'Art', icon: 'palette', iconLib: 'Ionicons', color: '#02C8E0' },
];

const MAP_EVENTS = [
    {
        id: '1',
        title: "Jo Malone London's Mother's Day Presents",
        date: 'Wed, Apr 28 • 5:30 PM',
        location: 'Radius Gallery - Santa Cruz, CA',
        category: 'food',
        pinColor: '#29D697',
        icon: 'silverware-fork-knife',
        iconLib: 'MaterialCommunityIcons',
        coords: { top: '30%', left: '78%' },
        image: require('../../assets/event-jomalone.png'),
        price: '$120',
    },
    {
        id: '2',
        title: 'International Band Music Concert',
        date: 'Tue, Dec 14 • 4:00 PM',
        location: 'Gala Convention Center - London',
        category: 'music',
        pinColor: '#5669FF',
        icon: 'musical-notes',
        iconLib: 'Ionicons',
        coords: { top: '38%', left: '26%' },
        image: require('../../assets/event-concert-header.jpg'),
        price: '$120',
    },
    {
        id: '3',
        title: 'Annual City Basketball Championship',
        date: 'Sat, Jun 12 • 2:00 PM',
        location: 'Bellevue Sports Arena',
        category: 'sports',
        pinColor: '#F0635A',
        icon: 'basketball',
        iconLib: 'Ionicons',
        coords: { top: '54%', left: '38%' },
        image: require('../../assets/event-hands.png'),
        price: '$45',
    },
    {
        id: '4',
        title: 'Creative Art & Modern Design Expo',
        date: 'Fri, May 21 • 10:00 AM',
        location: 'Bellevue Arts Museum',
        category: 'art',
        pinColor: '#02C8E0',
        icon: 'palette',
        iconLib: 'Ionicons',
        coords: { top: '45%', left: '82%' },
        image: require('../../assets/event-women-conf.jpg'),
        price: '$60',
    },
];

export default function MapScreen() {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    const [selectedCategory, setSelectedCategory] = useState('food');
    const [selectedEventId, setSelectedEventId] = useState('1');
    const [searchQuery, setSearchQuery] = useState('');
    const [isBookmarked, setIsBookmarked] = useState(true);

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredEvents = MAP_EVENTS.filter((item) => {
        if (!normalizedQuery) return true;
        return (
            item.title.toLowerCase().includes(normalizedQuery) ||
            item.location.toLowerCase().includes(normalizedQuery) ||
            item.category.toLowerCase().includes(normalizedQuery)
        );
    });

    const activeEvent =
        filteredEvents.find((e) => e.id === selectedEventId) ||
        filteredEvents[0] ||
        MAP_EVENTS[0];

    const renderCategoryIcon = (cat) => {
        if (cat.iconLib === 'MaterialCommunityIcons') {
            return <MaterialCommunityIcons name={cat.icon} size={18} color={cat.color} />;
        }
        return <Ionicons name={cat.icon} size={18} color={cat.color} />;
    };

    const renderPinIcon = (ev) => {
        if (ev.iconLib === 'MaterialCommunityIcons') {
            return <MaterialCommunityIcons name={ev.icon} size={18} color="#FFFFFF" />;
        }
        return <Ionicons name={ev.icon} size={18} color="#FFFFFF" />;
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

            {/* Map Canvas / Background Image */}
            <View style={styles.mapContainer}>
                <Image
                    source={require('../../assets/map-bg.jpg')}
                    style={styles.mapImage}
                    resizeMode="cover"
                />

                {/* Road / District Label Overlays matching Figma */}
                <Text style={[styles.mapLabel, { top: '23%', left: '60%' }]}>NORTHEAST{'\n'}BELLEVUE</Text>
                <Text style={[styles.streetLabel, { top: '27%', left: '28%', transform: [{ rotate: '45deg' }] }]}>
                    Northup Way
                </Text>
                <Text style={[styles.streetLabel, { top: '35%', left: '16%', transform: [{ rotate: '90deg' }] }]}>
                    164th Ave NE
                </Text>
                <Text style={[styles.streetLabel, { top: '62%', left: '42%' }]}>NE 8th St</Text>

                {/* Interactive Category Pins */}
                {filteredEvents.map((item) => {
                    const isSelected = item.id === selectedEventId;
                    return (
                        <TouchableOpacity
                            key={item.id}
                            style={[
                                styles.pinMarker,
                                {
                                    top: item.coords.top,
                                    left: item.coords.left,
                                    backgroundColor: item.pinColor,
                                    transform: [{ scale: isSelected ? 1.18 : 1 }],
                                },
                            ]}
                            activeOpacity={0.8}
                            onPress={() => setSelectedEventId(item.id)}
                        >
                            {renderPinIcon(item)}
                            {/* Pin pointer tail */}
                            <View
                                style={[
                                    styles.pinTail,
                                    { borderTopColor: item.pinColor },
                                ]}
                            />
                        </TouchableOpacity>
                    );
                })}
            </View>

            {/* Top Floating Controls */}
            <View style={[styles.topOverlay, { paddingTop: Math.max(insets.top, 24) }]}>
                {/* Search Bar + GPS Button */}
                <View style={styles.searchRow}>
                    <View style={styles.searchBox}>
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => navigation.goBack()}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="chevron-back" size={24} color="#120D26" />
                        </TouchableOpacity>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Find for food or restaurant..."
                            placeholderTextColor="#9CA3AF"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            returnKeyType="search"
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
                                <Ionicons name="close-circle" size={18} color="#9CA3AF" />
                            </TouchableOpacity>
                        )}
                    </View>

                    <TouchableOpacity
                        style={styles.gpsButton}
                        activeOpacity={0.8}
                        onPress={() => {
                            setSelectedEventId('1');
                        }}
                    >
                        <Ionicons name="locate" size={22} color="#5669FF" />
                    </TouchableOpacity>
                </View>

                {/* Categories Row */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoryScroll}
                >
                    {CATEGORIES.map((cat) => {
                        const isCatSelected = selectedCategory === cat.id;
                        return (
                            <TouchableOpacity
                                key={cat.id}
                                style={[
                                    styles.categoryChip,
                                    isCatSelected && styles.categoryChipActive,
                                ]}
                                onPress={() => {
                                    setSelectedCategory(cat.id);
                                    const matching = MAP_EVENTS.find((e) => e.category === cat.id);
                                    if (matching) setSelectedEventId(matching.id);
                                }}
                                activeOpacity={0.8}
                            >
                                {renderCategoryIcon(cat)}
                                <Text
                                    style={[
                                        styles.categoryText,
                                        isCatSelected && styles.categoryTextActive,
                                    ]}
                                >
                                    {cat.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            {/* Bottom Right Floating Action Button (Filter / Options) */}
            <TouchableOpacity
                style={[styles.filterFab, { bottom: 136 }]}
                activeOpacity={0.85}
                onPress={() => {
                    const nextId = (parseInt(selectedEventId) % MAP_EVENTS.length + 1).toString();
                    setSelectedEventId(nextId);
                }}
            >
                <Ionicons name="options-outline" size={22} color="#FFFFFF" />
            </TouchableOpacity>

            {/* Bottom Floating Event Card */}
            <View style={[styles.bottomCardContainer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
                <TouchableOpacity
                    style={styles.eventCard}
                    activeOpacity={0.9}
                    onPress={() =>
                        navigation.navigate('EventDetails', {
                            title: activeEvent.title,
                            dateText: activeEvent.date,
                            location: activeEvent.location,
                            price: activeEvent.price,
                            image: activeEvent.image,
                        })
                    }
                >
                    <Image source={activeEvent.image} style={styles.cardImage} />

                    <View style={styles.cardInfo}>
                        <View style={styles.cardTopRow}>
                            <Text style={styles.cardDate}>{activeEvent.date}</Text>
                            <TouchableOpacity
                                onPress={() => setIsBookmarked(!isBookmarked)}
                                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                            >
                                <Ionicons
                                    name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                                    size={18}
                                    color="#F0635A"
                                />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.cardTitle} numberOfLines={2}>
                            {activeEvent.title}
                        </Text>

                        <View style={styles.cardLocationRow}>
                            <Ionicons name="location-sharp" size={13} color="#9CA3AF" />
                            <Text style={styles.cardLocation} numberOfLines={1}>
                                {activeEvent.location}
                            </Text>
                        </View>
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
}