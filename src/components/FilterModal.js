import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    ScrollView,
    PanResponder,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import styles from '../styles/FilterModal_styles';

const FILTER_CATEGORIES = [
    { key: 'sports', label: 'Sports', iconSet: 'ionicons', icon: 'basketball-outline' },
    { key: 'music', label: 'Music', iconSet: 'ionicons', icon: 'musical-notes' },
    { key: 'art', label: 'Art', iconSet: 'ionicons', icon: 'color-palette-outline' },
    { key: 'food', label: 'Food', iconSet: 'mci', icon: 'silverware-fork-knife' },
    { key: 'other', label: 'Food', iconSet: 'mci', icon: 'silverware-fork-knife' },
];

const TIME_OPTIONS = [
    { key: 'today', label: 'Today' },
    { key: 'tomorrow', label: 'Tomorrow' },
    { key: 'this_week', label: 'This week' },
];

const DATE_PRESETS = ['Choose from calendar', '10 June, 2021', '14 December, 2021', '20 December, 2021'];
const LOCATION_PRESETS = ['New York, USA', 'London, UK', 'Radius Gallery', 'All Locations'];
const HISTOGRAM_HEIGHTS = [30, 18, 22, 14, 15, 19, 25, 18, 17, 22, 24, 15];

const MIN_PRICE = 0;
const MAX_PRICE = 200;

export default function FilterModal({ visible, onClose, onApply }) {
    const [selectedCategories, setSelectedCategories] = useState(['sports', 'art']);
    const [selectedTime, setSelectedTime] = useState('tomorrow');
    const [dateIndex, setDateIndex] = useState(0);
    const [locationIndex, setLocationIndex] = useState(0);
    const [minPrice, setMinPrice] = useState(20);
    const [maxPrice, setMaxPrice] = useState(120);
    const [trackWidth, setTrackWidth] = useState(280);

    const minStartRef = useRef(20);
    const maxStartRef = useRef(120);
    const minPriceRef = useRef(minPrice);
    const maxPriceRef = useRef(maxPrice);
    const trackWidthRef = useRef(trackWidth);

    minPriceRef.current = minPrice;
    maxPriceRef.current = maxPrice;
    trackWidthRef.current = trackWidth;

    const toggleCategory = (key) => {
        setSelectedCategories((prev) =>
            prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
        );
    };

    const minPanResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onPanResponderGrant: () => {
                minStartRef.current = minPriceRef.current;
            },
            onPanResponderMove: (_, gestureState) => {
                const delta = (gestureState.dx / trackWidthRef.current) * (MAX_PRICE - MIN_PRICE);
                const next = Math.round(
                    Math.max(MIN_PRICE, Math.min(maxPriceRef.current - 10, minStartRef.current + delta))
                );
                setMinPrice(next);
            },
        })
    ).current;

    const maxPanResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onPanResponderGrant: () => {
                maxStartRef.current = maxPriceRef.current;
            },
            onPanResponderMove: (_, gestureState) => {
                const delta = (gestureState.dx / trackWidthRef.current) * (MAX_PRICE - MIN_PRICE);
                const next = Math.round(
                    Math.min(MAX_PRICE, Math.max(minPriceRef.current + 10, maxStartRef.current + delta))
                );
                setMaxPrice(next);
            },
        })
    ).current;

    const handleReset = () => {
        setSelectedCategories([]);
        setSelectedTime('tomorrow');
        setDateIndex(0);
        setLocationIndex(0);
        setMinPrice(20);
        setMaxPrice(120);
        if (onApply) {
            onApply({
                categories: [],
                time: 'tomorrow',
                dateLabel: DATE_PRESETS[0],
                location: 'All Locations',
                minPrice: 0,
                maxPrice: 200,
            });
        }
    };

    const handleApply = () => {
        if (onApply) {
            onApply({
                categories: selectedCategories,
                time: selectedTime,
                dateLabel: DATE_PRESETS[dateIndex],
                location: LOCATION_PRESETS[locationIndex],
                minPrice,
                maxPrice,
            });
        }
        onClose();
    };

    const minLeftPct = ((minPrice - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;
    const maxLeftPct = ((maxPrice - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;

    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
            <View style={styles.backdrop}>
                <TouchableOpacity style={styles.backdropDismiss} activeOpacity={1} onPress={onClose} />
                <View style={styles.sheet}>
                    <View style={styles.dragHandle} />
                    <Text style={styles.title}>Filter</Text>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.categoryList}
                        >
                            {FILTER_CATEGORIES.map((cat) => {
                                const isActive = selectedCategories.includes(cat.key);
                                return (
                                    <TouchableOpacity
                                        key={cat.key}
                                        style={styles.categoryItem}
                                        activeOpacity={0.8}
                                        onPress={() => toggleCategory(cat.key)}
                                    >
                                        <View style={[styles.categoryCircle, isActive && styles.categoryCircleActive]}>
                                            {cat.iconSet === 'mci' ? (
                                                <MaterialCommunityIcons
                                                    name={cat.icon}
                                                    size={26}
                                                    color={isActive ? '#FFFFFF' : '#B6B6B6'}
                                                />
                                            ) : (
                                                <Ionicons
                                                    name={cat.icon}
                                                    size={26}
                                                    color={isActive ? '#FFFFFF' : '#B6B6B6'}
                                                />
                                            )}
                                        </View>
                                        <Text style={styles.categoryLabel}>{cat.label}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>

                        <Text style={styles.sectionLabel}>Time & Date</Text>
                        <View style={styles.timeRow}>
                            {TIME_OPTIONS.map((opt) => {
                                const isActive = selectedTime === opt.key;
                                return (
                                    <TouchableOpacity
                                        key={opt.key}
                                        style={[styles.timeChip, isActive && styles.timeChipActive]}
                                        activeOpacity={0.8}
                                        onPress={() => setSelectedTime(opt.key)}
                                    >
                                        <Text style={[styles.timeChipText, isActive && styles.timeChipTextActive]}>
                                            {opt.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>

                        <TouchableOpacity
                            style={styles.calendarButton}
                            activeOpacity={0.8}
                            onPress={() => setDateIndex((prev) => (prev + 1) % DATE_PRESETS.length)}
                        >
                            <View style={styles.calendarLeft}>
                                <Ionicons name="calendar" size={18} color="#5669FF" />
                                <Text style={styles.calendarText}>{DATE_PRESETS[dateIndex]}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={16} color="#5669FF" />
                        </TouchableOpacity>

                        <Text style={styles.sectionLabel}>Location</Text>
                        <TouchableOpacity
                            style={styles.locationCard}
                            activeOpacity={0.8}
                            onPress={() => setLocationIndex((prev) => (prev + 1) % LOCATION_PRESETS.length)}
                        >
                            <View style={styles.locationLeft}>
                                <View style={styles.locationIconBox}>
                                    <Ionicons name="location-outline" size={20} color="#5669FF" />
                                </View>
                                <Text style={styles.locationText}>{LOCATION_PRESETS[locationIndex]}</Text>
                            </View>
                            <Ionicons
                                name="chevron-forward"
                                size={18}
                                color="#5669FF"
                                style={styles.locationChevron}
                            />
                        </TouchableOpacity>

                        <View style={styles.priceHeader}>
                            <Text style={styles.sectionLabel}>Select price range</Text>
                            <Text style={styles.priceRangeValue}>
                                ${minPrice}-${maxPrice}
                            </Text>
                        </View>

                        <View style={styles.sliderSection}>
                            <View style={styles.histogramRow}>
                                {HISTOGRAM_HEIGHTS.map((h, idx) => (
                                    <View key={idx} style={[styles.histogramBar, { height: h }]} />
                                ))}
                            </View>

                            <View
                                style={styles.sliderTrackContainer}
                                onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width || 280)}
                            >
                                <View style={styles.sliderTrackBg} />
                                <View
                                    style={[
                                        styles.sliderTrackActive,
                                        {
                                            left: `${minLeftPct}%`,
                                            width: `${Math.max(0, maxLeftPct - minLeftPct)}%`,
                                        },
                                    ]}
                                />
                                <View
                                    {...minPanResponder.panHandlers}
                                    style={[styles.sliderThumb, { left: `${minLeftPct}%` }]}
                                >
                                    <Ionicons name="caret-back" size={10} color="#5669FF" />
                                    <Ionicons name="caret-forward" size={10} color="#5669FF" />
                                </View>
                                <View
                                    {...maxPanResponder.panHandlers}
                                    style={[styles.sliderThumb, { left: `${maxLeftPct}%` }]}
                                >
                                    <Ionicons name="caret-back" size={10} color="#5669FF" />
                                    <Ionicons name="caret-forward" size={10} color="#5669FF" />
                                </View>
                            </View>
                        </View>

                        <View style={styles.bottomButtons}>
                            <TouchableOpacity style={styles.resetButton} activeOpacity={0.8} onPress={handleReset}>
                                <Text style={styles.resetText}>RESET</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.applyButton} activeOpacity={0.85} onPress={handleApply}>
                                <Text style={styles.applyText}>APPLY</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}
