import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import MainTabs from './MainTabs';
import MenuScreen from '../screens/MenuScreen';

const Drawer = createDrawerNavigator();

export default function MainDrawer() {
    return (
        <Drawer.Navigator
            screenOptions={{
                headerShown: false,
                drawerType: 'front',
                drawerStyle: { width: '78%' },
            }}
            drawerContent={(props) => <MenuScreen {...props} />}
        >
            <Drawer.Screen name="MainTabs" component={MainTabs} />
        </Drawer.Navigator>
    );
}   