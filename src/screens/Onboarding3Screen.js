import React from 'react';
import { View, Text, Image, ImageBackground, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import styles from '../styles/Onboarding3Screen_styles';

const MAP_PINS = [
    {
        id: '1',
        title: 'Music concert',
        color: '#5669FF',
        icon: 'musical-notes',
        iconSet: 'ionicons',
        top: '28%',
        left: 16,
    },
    {
        id: '2',
        title: 'Food festival',
        color: '#29D697',
        icon: 'silverware-fork-knife',
        iconSet: 'mci',
        top: '46%',
        left: 14,
    },
    {
        id: '3',
        title: 'Football match',
        color: '#F0635A',
        icon: 'basketball-outline',
        iconSet: 'ionicons',
        top: '39%',
        right: 12,
    },
    {
        id: '4',
        title: 'Art show',
        color: '#46CDFB',
        icon: 'color-palette-outline',
        iconSet: 'ionicons',
        top: '60%',
        left: '34%',
    },
];

export default function Onboarding3Screen({ navigation }) {
    return (
        <View style={styles.container}>
            <SafeAreaView edges={['top']} style={styles.previewWrapper}>
                <View style={styles.phoneFrame}>
                    <ImageBackground
                        source={require('../../assets/map-bg.jpg')}
                        style={styles.mapBg}
                        imageStyle={styles.mapBgImage}
                    >
                        <View style={styles.searchBarRow}>
                            <View style={styles.backSquare}>
                                <Ionicons name="chevron-back" size={14} color="#120D26" />
                            </View>
                            <View style={styles.searchPill}>
                                <Ionicons name="search" size={12} color="#747688" />
                                <Text style={styles.searchPlaceholder} numberOfLines={1}>
                                    Search event, location ect.
                                </Text>
                                <View style={styles.filterBadge}>
                                    <Ionicons name="filter" size={10} color="#fff" />
                                </View>
                            </View>
                        </View>

                        <View style={styles.chipsRow}>
                            <View style={styles.chip}>
                                <Ionicons name="basketball-outline" size={11} color="#F0635A" />
                                <Text style={styles.chipText}>Sports</Text>
                            </View>
                            <View style={styles.chip}>
                                <Ionicons name="musical-notes" size={11} color="#5669FF" />
                                <Text style={styles.chipText}>Music</Text>
                            </View>
                            <View style={styles.chip}>
                                <MaterialCommunityIcons name="silverware-fork-knife" size={11} color="#29D697" />
                                <Text style={styles.chipText}>Food</Text>
                            </View>
                        </View>

                        {MAP_PINS.map((pin) => (
                            <View
                                key={pin.id}
                                style={[
                                    styles.pinCallout,
                                    { top: pin.top },
                                    pin.left !== undefined ? { left: pin.left } : { right: pin.right },
                                ]}
                            >
                                <View style={[styles.pinIconBox, { backgroundColor: pin.color }]}>
                                    {pin.iconSet === 'mci' ? (
                                        <MaterialCommunityIcons name={pin.icon} size={11} color="#fff" />
                                    ) : (
                                        <Ionicons name={pin.icon} size={11} color="#fff" />
                                    )}
                                </View>
                                <View>
                                    <Text style={styles.pinPrice}>Ticket: $30</Text>
                                    <Text style={styles.pinTitle}>{pin.title}</Text>
                                </View>
                            </View>
                        ))}

                        <View style={styles.locateButton}>
                            <Ionicons name="locate" size={14} color="#5669FF" />
                        </View>

                        <View style={styles.bottomPreviewCard}>
                            <Image
                                source={require('../../assets/event-women-conf.jpg')}
                                style={styles.bottomPreviewImage}
                            />
                            <View style={styles.bottomPreviewBookmark}>
                                <Ionicons name="bookmark" size={11} color="#EB5757" />
                            </View>
                        </View>
                    </ImageBackground>
                </View>
            </SafeAreaView>

            <View style={styles.card}>
                <SafeAreaView edges={['bottom']}>
                    <Text style={styles.title}>To Look Up More Events or{'\n'}Activities Nearby By Map</Text>
                    <Text style={styles.subtitle}>
                        In publishing and graphic design, Lorem is{'\n'}a placeholder text commonly
                    </Text>

                    <View style={styles.bottomRow}>
                        <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
                            <Text style={styles.skipText}>Skip</Text>
                        </TouchableOpacity>

                        <View style={styles.dotsContainer}>
                            <View style={styles.dot} />
                            <View style={styles.dot} />
                            <View style={[styles.dot, styles.dotActive]} />
                        </View>

                        <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
                            <Text style={styles.nextText}>Next</Text>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </View>
        </View>
    );
}
