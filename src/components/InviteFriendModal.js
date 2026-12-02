import React, { useState } from 'react';
import {
    View,
    Text,
    Modal,
    TextInput,
    FlatList,
    Image,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/InviteFriendModal_styles';

const FRIENDS_DATA = [
    { id: '1', name: 'Alex Lee', followers: '2k Followers', avatar: require('../../assets/event-women-conf.jpg'), selected: true },
    { id: '2', name: 'Micheal Ulasi', followers: '56 Followers', avatar: require('../../assets/profile-david.jpg'), selected: false },
    { id: '3', name: 'Cristofer', followers: '300 Followers', avatar: require('../../assets/event-smooth-jazz.jpg'), selected: true },
    { id: '4', name: 'David Silbia', followers: '5k Followers', avatar: require('../../assets/event-concert-header.jpg'), selected: false },
    { id: '5', name: 'Ashfak Sayem', followers: '402 Followers', avatar: require('../../assets/event-hands.png'), selected: true },
    { id: '6', name: 'Rocks Velkeinjen', followers: '893 Followers', avatar: require('../../assets/event-jomalone.png'), selected: false },
    { id: '7', name: 'Roman Kutepov', followers: '225 Followers', avatar: require('../../assets/profile-david.jpg'), selected: true },
    { id: '8', name: 'Cristofer Nolan', followers: '322 Followers', avatar: require('../../assets/event-women-conf.jpg'), selected: false },
    { id: '9', name: 'Jhon Wick', followers: '2k Followers', avatar: require('../../assets/event-smooth-jazz.jpg'), selected: true },
    { id: '10', name: 'Zenifero Bolex', followers: '2k Followers', avatar: require('../../assets/event-concert-header.jpg'), selected: false },
];

export default function InviteFriendModal({ visible, onClose }) {
    const [friends, setFriends] = useState(FRIENDS_DATA);
    const [searchQuery, setSearchQuery] = useState('');

    const toggleFriend = (id) => {
        setFriends((prev) =>
            prev.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item))
        );
    };

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredFriends = friends.filter((item) =>
        !normalizedQuery || item.name.toLowerCase().includes(normalizedQuery)
    );

    const handleInvitePress = () => {
        const selectedFriends = friends.filter((f) => f.selected);
        if (selectedFriends.length === 0) {
            Alert.alert('No Friends Selected', 'Please select at least one friend to invite.');
            return;
        }
        Alert.alert(
            'Invitation Sent!',
            `Invited ${selectedFriends.length} friend${selectedFriends.length > 1 ? 's' : ''}.`,
            [{ text: 'OK', onPress: onClose }]
        );
    };

    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
            <View style={styles.backdrop}>
                <TouchableOpacity style={styles.backdropDismiss} activeOpacity={1} onPress={onClose} />
                <View style={styles.sheet}>
                    <View style={styles.dragHandle} />
                    <Text style={styles.title}>Invite Friend</Text>

                    <View style={styles.searchBox}>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search"
                            placeholderTextColor="#747688"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            returnKeyType="search"
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity onPress={() => setSearchQuery('')}>
                                <Ionicons name="close-circle" size={18} color="#9CA3AF" />
                            </TouchableOpacity>
                        )}
                        <Ionicons name="search" size={20} color="#5669FF" />
                    </View>

                    <FlatList
                        data={filteredFriends}
                        keyExtractor={(item) => item.id}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.listContent}
                        ListEmptyComponent={
                            <View style={styles.emptyBox}>
                                <Text style={styles.emptyText}>No matching friends found</Text>
                            </View>
                        }
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={styles.friendRow}
                                activeOpacity={0.75}
                                onPress={() => toggleFriend(item.id)}
                            >
                                <View style={styles.friendLeft}>
                                    <Image source={item.avatar} style={styles.avatar} />
                                    <View>
                                        <Text style={styles.friendName}>{item.name}</Text>
                                        <Text style={styles.friendFollowers}>{item.followers}</Text>
                                    </View>
                                </View>
                                <View style={[styles.checkCircle, item.selected && styles.checkCircleSelected]}>
                                    <Ionicons name="checkmark" size={13} color="#FFFFFF" />
                                </View>
                            </TouchableOpacity>
                        )}
                    />

                    <View style={styles.inviteButtonWrap}>
                        <TouchableOpacity
                            style={styles.inviteButton}
                            activeOpacity={0.85}
                            onPress={handleInvitePress}
                        >
                            <Text style={styles.inviteButtonText}>INVITE</Text>
                            <View style={styles.inviteArrowCircle}>
                                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}
