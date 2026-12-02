import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/Onboarding2Screen_styles';

const CALENDAR_WEEKS = [
    [
        { day: '31', muted: true },
        { day: '1' },
        { day: '2' },
        { day: '3' },
        { day: '4' },
        { day: '5' },
        { day: '6' },
    ],
    [
        { day: '7' },
        { day: '8' },
        { day: '9' },
        { day: '10', color: '#F0635A' },
        { day: '11' },
        { day: '12' },
        { day: '13' },
    ],
    [
        { day: '14' },
        { day: '15', color: '#F59762' },
        { day: '16' },
        { day: '17' },
        { day: '18' },
        { day: '19' },
        { day: '20' },
    ],
    [
        { day: '21' },
        { day: '22' },
        { day: '23', color: '#29D697' },
        { day: '24' },
        { day: '25', color: '#7B61FF' },
        { day: '26' },
        { day: '27' },
    ],
    [
        { day: '28' },
        { day: '29' },
        { day: '30' },
        { day: '31' },
        { day: '1', muted: true },
        { day: '2', muted: true },
        { day: '3', muted: true },
    ],
];

export default function Onboarding2Screen({ navigation }) {
    return (
        <View style={styles.container}>
            <SafeAreaView edges={['top']} style={styles.previewWrapper}>
                <View style={styles.phoneFrame}>
                    <View style={styles.phoneStatusBar}>
                        <Text style={styles.phoneTime}>9:41</Text>
                        <View style={styles.phoneStatusIcons}>
                            <Ionicons name="cellular" size={11} color="#120D26" />
                            <Ionicons name="wifi" size={11} color="#120D26" />
                            <Ionicons name="battery-full" size={12} color="#120D26" />
                        </View>
                    </View>

                    <View style={styles.phoneHeader}>
                        <View style={styles.phoneHeaderLeft}>
                            <Ionicons name="arrow-back" size={14} color="#120D26" />
                            <Text style={styles.phoneHeaderTitle}>Calendar</Text>
                            <Ionicons name="caret-up" size={9} color="#120D26" />
                        </View>
                        <Ionicons name="ellipsis-vertical" size={13} color="#120D26" />
                    </View>

                    <View style={styles.monthRow}>
                        <Ionicons name="chevron-back" size={12} color="#747688" />
                        <Text style={styles.monthTitle}>March 2021</Text>
                        <Ionicons name="chevron-forward" size={12} color="#747688" />
                    </View>

                    <View style={styles.weekDaysRow}>
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                            <Text key={d} style={styles.weekDayText}>{d}</Text>
                        ))}
                    </View>

                    <View style={styles.calendarGrid}>
                        {CALENDAR_WEEKS.map((week, wIdx) => (
                            <View key={wIdx} style={styles.calendarRow}>
                                {week.map((item, dIdx) => (
                                    <View key={dIdx} style={styles.dayCell}>
                                        <View
                                            style={[
                                                styles.dayBadge,
                                                item.color && { backgroundColor: item.color },
                                            ]}
                                        >
                                            <Text
                                                style={[
                                                    styles.dayText,
                                                    item.muted && styles.dayMuted,
                                                    item.color && styles.dayActiveText,
                                                ]}
                                            >
                                                {item.day}
                                            </Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        ))}
                    </View>

                    <View style={styles.agendaSection}>
                        <View style={styles.agendaHeader}>
                            <View style={styles.agendaDatePill}>
                                <Text style={styles.agendaDateMonth}>Mar</Text>
                                <Text style={styles.agendaDateNum}>15</Text>
                            </View>
                            <Text style={styles.agendaDateTitle}>MON, 15TH MARCH, 2021</Text>
                        </View>

                        <View style={[styles.agendaCard, { backgroundColor: '#F69A65' }]}>
                            <Image
                                source={require('../../assets/event-concert-header.jpg')}
                                style={styles.agendaAvatar}
                            />
                            <View style={styles.agendaCardInfo}>
                                <Text style={styles.agendaTime}>10:00 am - 12:30 pm</Text>
                                <Text style={styles.agendaTitle} numberOfLines={1}>Gala Music Festival.</Text>
                            </View>
                        </View>

                        <View style={[styles.agendaCard, { backgroundColor: '#B8B4F8' }]}>
                            <Image
                                source={require('../../assets/event-women-conf.jpg')}
                                style={styles.agendaAvatar}
                            />
                            <View style={styles.agendaCardInfo}>
                                <Text style={styles.agendaTime}>10:00 am - 12:30 pm</Text>
                                <Text style={styles.agendaTitle} numberOfLines={1}>Women's Leadership.</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </SafeAreaView>

            <View style={styles.card}>
                <SafeAreaView edges={['bottom']}>
                    <Text style={styles.title}>Web Have Modern Events{'\n'}Calendar Feature</Text>
                    <Text style={styles.subtitle}>
                        In publishing and graphic design, Lorem is{'\n'}a placeholder text commonly
                    </Text>

                    <View style={styles.bottomRow}>
                        <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
                            <Text style={styles.skipText}>Skip</Text>
                        </TouchableOpacity>

                        <View style={styles.dotsContainer}>
                            <View style={styles.dot} />
                            <View style={[styles.dot, styles.dotActive]} />
                            <View style={styles.dot} />
                        </View>

                        <TouchableOpacity onPress={() => navigation.navigate('Onboarding3')}>
                            <Text style={styles.nextText}>Next</Text>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </View>
        </View>
    );
}
