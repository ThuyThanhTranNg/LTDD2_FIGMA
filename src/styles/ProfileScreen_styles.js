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
    headerButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '600',
        color: '#120D26',
    },
    scrollContent: {
        paddingBottom: 40,
    },
    profileSection: {
        alignItems: 'center',
        paddingHorizontal: 24,
        marginTop: 10,
    },
    avatarWrapper: {
        width: 106,
        height: 106,
        borderRadius: 53,
        borderWidth: 2.5,
        borderColor: '#EEF0FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatar: {
        width: 96,
        height: 96,
        borderRadius: 48,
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
        marginBottom: 20,
    },
    statItem: {
        alignItems: 'center',
        paddingHorizontal: 24,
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
    editProfileButton: {
        width: 160,
        height: 46,
        borderWidth: 1.5,
        borderColor: '#5669FF',
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 28,
    },
    editProfileText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#5669FF',
    },
    sectionContainer: {
        paddingHorizontal: 24,
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#120D26',
        marginBottom: 10,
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
    sectionHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 14,
    },
    changeButton: {
        backgroundColor: '#EEF0FF',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 14,
    },
    changeButtonText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#5669FF',
        letterSpacing: 0.5,
    },
    tagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    tagChip: {
        paddingHorizontal: 16,
        paddingVertical: 9,
        borderRadius: 20,
    },
    tagText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    organizerDemoBox: {
        marginHorizontal: 24,
        marginTop: 10,
        backgroundColor: '#F8F9FE',
        borderWidth: 1,
        borderColor: '#E6E8EE',
        borderRadius: 16,
        padding: 18,
    },
    demoTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#120D26',
        marginBottom: 4,
    },
    demoSubtitle: {
        fontSize: 13,
        color: '#747688',
        lineHeight: 18,
        marginBottom: 14,
    },
    demoButton: {
        backgroundColor: '#5669FF',
        paddingVertical: 10,
        borderRadius: 10,
        alignItems: 'center',
    },
    demoButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },
});

export default styles;
