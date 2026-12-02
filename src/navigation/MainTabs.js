import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import EventsScreen from '../screens/EventsScreen';
import MapScreen from '../screens/MapScreen';
import ProfileScreen from '../screens/ProfileScreen';
import styles from '../styles/MainTabs_styles';

const Tab = createBottomTabNavigator();

function EmptyScreen() {
    return null;
}

function CenterAddButton({ onPress }) {
    return (
        <TouchableOpacity style={styles.fabContainer} activeOpacity={0.85} onPress={onPress}>
            <View style={styles.fabCircle}>
                <MaterialIcons name="add-box" size={22} color="#fff" />
            </View>
        </TouchableOpacity>
    );
}

export default function MainTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: '#5669FF',
                tabBarInactiveTintColor: '#9CA3AF',
                tabBarStyle: styles.tabBar,
                tabBarLabelStyle: styles.tabLabel,
                tabBarIcon: ({ color, focused }) => {
                    const icons = {
                        Explore: focused ? 'compass' : 'compass-outline',
                        Events: focused ? 'calendar' : 'calendar-outline',
                        Map: focused ? 'location' : 'location-outline',
                        Profile: focused ? 'person' : 'person-outline',
                    };
                    return <Ionicons name={icons[route.name]} size={22} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Explore" component={HomeScreen} />
            <Tab.Screen name="Events" component={EventsScreen} />
            <Tab.Screen
                name="Add"
                component={EmptyScreen}
                options={{
                    tabBarLabel: () => null,
                    tabBarButton: (props) => <CenterAddButton {...props} />,
                }}
                listeners={{
                    tabPress: (e) => {
                        e.preventDefault();
                    },
                }}
            />
            <Tab.Screen name="Map" component={MapScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}