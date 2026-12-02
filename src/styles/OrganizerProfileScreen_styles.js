import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    moreButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    profileSection: {
        alignItems: 'center',
        paddingHorizontal: 24,
        marginTop: 6,
    },
    avatarWrapper: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 2,
        borderColor: '#EEF0FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatar: {
        width: 92,
        height: 92,
        borderRadius: 46,
    },
    name: {
        fontSize: 24,
        fontWeight: '700',
        color: '#120D26',
        letterSpacing: 0.3,
        marginBottom: 14,
    },
    statsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 22,
    },
    statItem: {
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    statNumber: {
        fontSize: 16,
        fontWeight: '700',
        color: '#120D26',
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 13,
        color: '#747688',
    },
    statDivider: {
        width: 1,
        height: 28,
        backgroundColor: '#E5E7EB',
    },
    actionsRow: {
        flexDirection: 'row',
        width: '100%',
        gap: 14,
        marginBottom: 24,
    },
    followButton: {
        flex: 1,
        height: 48,
        backgroundColor: '#5669FF',
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#5669FF',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 4,
    },
    followingButton: {
        backgroundColor: '#EEF0FF',
        shadowOpacity: 0,
        elevation: 0,
    },
    followButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '600',
    },
    followingButtonText: {
        color: '#5669FF',
    },
    messageButton: {
        flex: 1,
        height: 48,
        backgroundColor: '#FFFFFF',
        borderWidth: 1.5,
        borderColor: '#5669FF',
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    messageButtonText: {
        color: '#5669FF',
        fontSize: 15,
        fontWeight: '600',
    },
    tabBar: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
        paddingHorizontal: 20,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 14,
        borderBottomWidth: 2.5,
        borderBottomColor: 'transparent',
    },
    tabItemActive: {
        borderBottomColor: '#5669FF',
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#747688',
        letterSpacing: 0.6,
    },
    tabTextActive: {
        color: '#5669FF',
    },
    tabContentArea: {
        paddingHorizontal: 24,
        paddingTop: 20,
    },
    aboutContainer: {
        marginTop: 6,
    },
    aboutText: {
        fontSize: 15,
        lineHeight: 25,
        color: '#747688',
    },
    readMoreText: {
        color: '#5669FF',
        fontWeight: '600',
    },
    eventsContainer: {
        gap: 16,
    },
    eventCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 10,
        shadowColor: '#5669FF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    eventThumb: {
        width: 68,
        height: 68,
        borderRadius: 12,
        marginRight: 14,
    },
    eventCardInfo: {
        flex: 1,
    },
    eventCardDate: {
        fontSize: 12,
        fontWeight: '600',
        color: '#5669FF',
        marginBottom: 5,
        textTransform: 'uppercase',
    },
    eventCardTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#120D26',
        lineHeight: 21,
    },
    reviewsContainer: {
        gap: 18,
    },
    reviewCard: {
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    reviewHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    reviewerAvatar: {
        width: 38,
        height: 38,
        borderRadius: 19,
        marginRight: 12,
    },
    reviewerInfo: {
        flex: 1,
    },
    reviewerName: {
        fontSize: 15,
        fontWeight: '700',
        color: '#120D26',
        marginBottom: 3,
    },
    starsRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    reviewDate: {
        fontSize: 12,
        color: '#747688',
    },
    reviewContent: {
        fontSize: 14,
        lineHeight: 22,
        color: '#747688',
        paddingLeft: 50,
    },
});

export default styles;
