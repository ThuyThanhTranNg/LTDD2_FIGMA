import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/EventsScreen_styles';

const EVENTS_DATA = [
    {
        id: '1',
        title: 'International Band Music Concert',
        date: '14 DEC, 2021',
        time: 'Tuesday, 4:00PM - 9:00PM',
        location: 'Gala Convention Center, London',
        image: require('../../assets/event-concert-header.jpg'),
        price: '$120',
    },
    {
        id: '2',
        title: "Jo Malone London's Mother's Day Presents",
        date: '28 APR, 2021',
        time: 'Wednesday, 5:30PM - 8:30PM',
        location: 'Radius Gallery - Santa Cruz, CA',
        image: require('../../assets/event-jomalone.png'),
        price: '$120',
    },
    {
        id: '3',
        title: 'A virtual evening of smooth jazz',
        date: '01 MAY, 2021',
        time: 'Saturday, 2:00PM - 5:00PM',
        location: 'Online Jazz Session',
        image: require('../../assets/event-smooth-jazz.jpg'),
        price: '$80',
    },
    {
        id: '4',
        title: "Women's leadership conference 2024",
        date: '15 MAY, 2021',
        time: 'Thursday, 9:00AM - 4:00PM',
        location: 'Grand Ballroom Chicago, IL',
        image: require('../../assets/event-women-conf.jpg'),
        price: '$150',
    },
];

export default function EventsScreen() {
    const navigation = useNavigation();
    const [activeTab, setActiveTab] = useState('UPCOMING');

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Events</Text>
                <TouchableOpacity style={styles.searchIconBtn}>
                    <Ionicons name="search" size={22} color="#120D26" />
                </TouchableOpacity>
            </View>

            {/* Tab Filter */}
            <View style={styles.tabContainer}>
                <TouchableOpacity
                    style={[styles.tabButton, activeTab === 'UPCOMING' && styles.tabButtonActive]}
                    onPress={() => setActiveTab('UPCOMING')}
                >
                    <Text style={[styles.tabText, activeTab === 'UPCOMING' && styles.tabTextActive]}>
                        UPCOMING
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.tabButton, activeTab === 'PAST' && styles.tabButtonActive]}
                    onPress={() => setActiveTab('PAST')}
                >
                    <Text style={[styles.tabText, activeTab === 'PAST' && styles.tabTextActive]}>
                        PAST EVENTS
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Event List */}
            <FlatList
                data={EVENTS_DATA}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        activeOpacity={0.88}
                        onPress={() =>
                            navigation.navigate('EventDetails', {
                                title: item.title,
                                dateText: item.date,
                                timeText: item.time,
                                location: item.location,
                                image: item.image,
                                price: item.price,
                            })
                        }
                    >
                        <Image source={item.image} style={styles.cardImage} />
                        <View style={styles.cardBody}>
                            <Text style={styles.cardDate}>{item.date} • {item.time.split(',')[0]}</Text>
                            <Text style={styles.cardTitle} numberOfLines={2}>
                                {item.title}
                            </Text>
                            <View style={styles.locationRow}>
                                <Ionicons name="location-outline" size={14} color="#747688" />
                                <Text style={styles.cardLocation} numberOfLines={1}>
                                    {item.location}
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
}