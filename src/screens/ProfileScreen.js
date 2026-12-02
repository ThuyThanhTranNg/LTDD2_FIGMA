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
import { useNavigation } from '@react-navigation/native';
import { DrawerActions } from '@react-navigation/native';
import styles from '../styles/ProfileScreen_styles';

const DEFAULT_INTERESTS = [
    { id: '1', label: 'Games Online', color: '#5669FF' },
    { id: '2', label: 'Concert', color: '#F0635A' },
    { id: '3', label: 'Music', color: '#F59762' },
    { id: '4', label: 'Art', color: '#7D79E7' },
    { id: '5', label: 'Movie', color: '#29D697' },
    { id: '6', label: 'Others', color: '#02C8E0' },
];

export default function ProfileScreen() {
    const navigation = useNavigation();
    const [isAboutExpanded, setIsAboutExpanded] = useState(false);
    const [interests, setInterests] = useState(DEFAULT_INTERESTS);

    const handleEditProfile = () => {
        Alert.alert('Edit Profile', 'Open profile editor dialog or settings.');
    };

    const handleChangeInterests = () => {
        Alert.alert('Change Interest', 'Select your favorite event categories to personalize recommendations.');
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.headerButton}
                    onPress={() => {
                        if (navigation.canGoBack()) {
                            navigation.goBack();
                        } else {
                            navigation.dispatch(DrawerActions.openDrawer());
                        }
                    }}
                    activeOpacity={0.7}
                >
                    <Ionicons name="arrow-back" size={24} color="#120D26" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Profile</Text>
                <View style={{ width: 40 }} />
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

                    <Text style={styles.name}>Ashfak Sayem</Text>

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

                    {/* Edit Profile Button */}
                    <TouchableOpacity
                        style={styles.editProfileButton}
                        onPress={handleEditProfile}
                        activeOpacity={0.8}
                    >
                        <Ionicons name="create-outline" size={19} color="#5669FF" style={{ marginRight: 8 }} />
                        <Text style={styles.editProfileText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* About Me Section */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>About Me</Text>
                    <Text style={styles.aboutText}>
                        Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.{' '}
                        {isAboutExpanded &&
                            'Passionate about electronic music, design conferences, food festivals, and community building across the globe.'}
                        <Text
                            style={styles.readMoreText}
                            onPress={() => setIsAboutExpanded(!isAboutExpanded)}
                        >
                            {isAboutExpanded ? ' Read Less ⌃' : ' Read More ⌄'}
                        </Text>
                    </Text>
                </View>

                {/* Interests Section */}
                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeaderRow}>
                        <Text style={styles.sectionTitle}>Interest</Text>
                        <TouchableOpacity
                            style={styles.changeButton}
                            onPress={handleChangeInterests}
                            activeOpacity={0.8}
                        >
                            <Ionicons name="create-outline" size={14} color="#5669FF" style={{ marginRight: 4 }} />
                            <Text style={styles.changeButtonText}>CHANGE</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.tagsContainer}>
                        {interests.map((tag) => (
                            <View
                                key={tag.id}
                                style={[styles.tagChip, { backgroundColor: tag.color }]}
                            >
                                <Text style={styles.tagText}>{tag.label}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Demo Navigation to Organizer Profile */}
                <View style={styles.organizerDemoBox}>
                    <Text style={styles.demoTitle}>Organizer View in Figma</Text>
                    <Text style={styles.demoSubtitle}>
                        Switch to see Organizer Profile (David Silbia) with About, Events & Reviews tabs.
                    </Text>
                    <TouchableOpacity
                        style={styles.demoButton}
                        onPress={() => navigation.navigate('OrganizerProfile', { name: 'David Silbia' })}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.demoButtonText}>Open Organizer Profile ›</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}