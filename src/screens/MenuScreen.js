import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import styles from '../styles/MenuScreen_styles';

const MENU_ITEMS = [
    { icon: 'person-outline', label: 'My Profile' },
    { icon: 'chatbubble-outline', label: 'Massage', badge: 3 },
    { icon: 'calendar-outline', label: 'Calender' },
    { icon: 'bookmark-outline', label: 'Bookmark' },
    { icon: 'mail-outline', label: 'Contact Us' },
    { icon: 'settings-outline', label: 'Settings' },
    { icon: 'help-circle-outline', label: 'Helps & FAQs' },
];

export default function MenuScreen(props) {
    // props này do drawerContent truyền vào, có sẵn navigation của Drawer
    const { user, logout } = useAuth();

    const handleSignOut = async () => {
        await logout();
        props.navigation.getParent()?.reset({ index: 0, routes: [{ name: 'SignIn' }] });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.profileRow}>
                <Image
                    source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
                    style={styles.avatar}
                />
                <Text style={styles.name}>{user?.name || 'Guest'}</Text>
            </View>

            <View style={styles.menuList}>
                {MENU_ITEMS.map((item) => (
                    <TouchableOpacity
                        key={item.label}
                        style={styles.menuItem}
                        onPress={() => {
                            if (item.label === 'My Profile') {
                                props.navigation.navigate('MainTabs', { screen: 'Profile' });
                            } else if (item.label === 'Calender') {
                                props.navigation.navigate('MainTabs', { screen: 'Events' });
                            }
                        }}
                    >
                        <Ionicons name={item.icon} size={22} color="#374151" />
                        <Text style={styles.menuLabel}>{item.label}</Text>
                        {item.badge && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{item.badge}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                ))}

                <TouchableOpacity style={styles.menuItem} onPress={handleSignOut}>
                    <Feather name="log-out" size={22} color="#374151" />
                    <Text style={styles.menuLabel}>Sign Out</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.upgradeButton}>
                <Ionicons name="gift-outline" size={18} color="#0EA5A5" />
                <Text style={styles.upgradeText}>Upgrade Pro</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}